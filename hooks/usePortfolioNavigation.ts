"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

export type NavTransitionKind =
  | "tab"
  | "case-open"
  | "case-close"
  | "case-switch";
export type NavTransitionPhase = "idle" | "exiting" | "entering";

interface ViewTransitionHandle {
  ready?: Promise<void>;
  finished?: Promise<void>;
  skipTransition?: () => void;
}

interface DocumentWithViewTransition {
  startViewTransition?: (
    callback: () => void | Promise<void>
  ) => ViewTransitionHandle;
}

interface PendingSwap {
  token: number;
  commit: () => void;
  afterCommit?: () => void;
}

const NAV_VT_STYLE_ID = "kurohi-nav-blur-vt-style";
const SILK_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Generates dynamic View Transition keyframes matching CircularThemeProvider's
 * optical logarithmic blur curve (0% -> ~58% mid-blur -> 100% crystal sharp),
 * tuned slightly slower (720–760ms) so every page and case transition feels
 * liquid-smooth rather than rushed.
 */
function buildViewTransitionCss(kind: NavTransitionKind): string {
  const durationMs =
    kind === "case-open"
      ? 760
      : kind === "case-close"
      ? 740
      : 720;

  let oldKf = "";
  let newKf = "";

  if (kind === "tab") {
    oldKf = `
      0% { opacity: 1; filter: blur(0px); transform: scale(1) translate3d(0, 0, 0); }
      45% { opacity: 0.42; filter: blur(11px); }
      100% { opacity: 0; filter: blur(22px); transform: scale(0.986) translate3d(0, -10px, 0); }
    `;
    newKf = `
      0% { opacity: 0; filter: blur(22px); transform: scale(1.012) translate3d(0, 14px, 0); }
      58% { opacity: 0.92; filter: blur(5px); }
      100% { opacity: 1; filter: blur(0px); transform: scale(1) translate3d(0, 0, 0); }
    `;
  } else if (kind === "case-open") {
    oldKf = `
      0% { opacity: 1; filter: blur(0px); transform: scale(1) translate3d(0, 0, 0); }
      45% { opacity: 0.4; filter: blur(12px); }
      100% { opacity: 0; filter: blur(24px); transform: scale(0.97) translate3d(0, -14px, 0); }
    `;
    newKf = `
      0% { opacity: 0; filter: blur(24px); transform: scale(0.985) translate3d(0, 28px, 0); }
      58% { opacity: 0.92; filter: blur(6px); }
      100% { opacity: 1; filter: blur(0px); transform: scale(1) translate3d(0, 0, 0); }
    `;
  } else if (kind === "case-close") {
    oldKf = `
      0% { opacity: 1; filter: blur(0px); transform: scale(1) translate3d(0, 0, 0); }
      45% { opacity: 0.4; filter: blur(12px); }
      100% { opacity: 0; filter: blur(24px); transform: scale(0.982) translate3d(0, 26px, 0); }
    `;
    newKf = `
      0% { opacity: 0; filter: blur(22px); transform: scale(0.978) translate3d(0, -12px, 0); }
      58% { opacity: 0.92; filter: blur(5px); }
      100% { opacity: 1; filter: blur(0px); transform: scale(1) translate3d(0, 0, 0); }
    `;
  } else {
    // case-switch: smooth horizontal cross-blur page turn
    oldKf = `
      0% { opacity: 1; filter: blur(0px); transform: translate3d(0, 0, 0); }
      45% { opacity: 0.42; filter: blur(10px); }
      100% { opacity: 0; filter: blur(20px); transform: translate3d(-28px, 0, 0); }
    `;
    newKf = `
      0% { opacity: 0; filter: blur(20px); transform: translate3d(28px, 0, 0); }
      58% { opacity: 0.92; filter: blur(5px); }
      100% { opacity: 1; filter: blur(0px); transform: translate3d(0, 0, 0); }
    `;
  }

  return `
    @keyframes kurohi-vt-nav-old { ${oldKf} }
    @keyframes kurohi-vt-nav-new { ${newKf} }
    ::view-transition-old(root) {
      animation: kurohi-vt-nav-old ${durationMs}ms ${SILK_EASE} both !important;
      mix-blend-mode: normal !important;
      z-index: 1 !important;
    }
    ::view-transition-new(root) {
      animation: kurohi-vt-nav-new ${durationMs}ms ${SILK_EASE} both !important;
      mix-blend-mode: normal !important;
      z-index: 2 !important;
    }
    ::view-transition-group(kurohi-header) {
      z-index: 10000 !important;
    }
    ::view-transition-old(kurohi-header) {
      animation: kurohi-vt-header-out 260ms ease both !important;
      filter: none !important;
    }
    ::view-transition-new(kurohi-header) {
      animation: kurohi-vt-header-in 320ms ${SILK_EASE} both !important;
      filter: none !important;
    }
    @keyframes kurohi-vt-header-out {
      0% { opacity: 1; }
      100% { opacity: 0; }
    }
    @keyframes kurohi-vt-header-in {
      0% { opacity: 0; }
      100% { opacity: 1; }
    }
  `;
}

/**
 * Optical Cross-Blur Navigation Engine:
 * - Primary path (Chromium, Edge, Safari 18+): Uses the exact same GPU
 *   View Transitions API optical blur engine as CircularThemeProvider,
 *   simultaneously blurring the old view out while blooming the new view into
 *   sharp focus over 720–760ms cubic-bezier(0.22, 1, 0.36, 1).
 * - Fallback path (Firefox / legacy browsers): Uses CrossBlurPageTransition
 *   frosted veil + literal-px filter blur on the stage.
 */
export function useNavTransition() {
  const [navKind, setNavKind] = useState<NavTransitionKind>("tab");
  const [navPhase, setNavPhase] = useState<NavTransitionPhase>("idle");
  const [blurTrigger, setBlurTrigger] = useState(0);
  const [caseReplayKey, setCaseReplayKey] = useState(0);

  const tokenRef = useRef(0);
  const pendingRef = useRef<PendingSwap | null>(null);
  const activeVtRef = useRef<ViewTransitionHandle | null>(null);

  const cleanupVtStyle = useCallback(() => {
    const el = document.getElementById(NAV_VT_STYLE_ID);
    if (el) el.remove();
    document.documentElement.removeAttribute("data-vt-keep-header");
  }, []);

  useEffect(() => {
    return () => {
      activeVtRef.current?.skipTransition?.();
      cleanupVtStyle();
    };
  }, [cleanupVtStyle]);

  const bumpCaseReplay = useCallback(() => {
    setCaseReplayKey((k) => k + 1);
  }, []);

  const runTransition = useCallback(
    (
      kind: NavTransitionKind,
      commit: () => void,
      afterCommit?: () => void,
      preload?: () => Promise<unknown>
    ) => {
      const token = ++tokenRef.current;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced) {
        pendingRef.current = null;
        setNavKind(kind);
        setNavPhase("idle");
        commit();
        requestAnimationFrame(() => {
          if (tokenRef.current === token) afterCommit?.();
        });
        return;
      }

      const doc = document as unknown as DocumentWithViewTransition;

      // Primary path: GPU View Transition optical cross-blur (matches theme toggle!)
      if (typeof doc.startViewTransition === "function") {
        // Cancel any in-flight navigation transition cleanly so rapid clicks stay instant
        activeVtRef.current?.skipTransition?.();
        activeVtRef.current = null;
        pendingRef.current = null;

        setNavKind(kind);
        setNavPhase("idle");

        if (kind === "tab") {
          document.documentElement.setAttribute("data-vt-keep-header", "true");
        } else {
          document.documentElement.removeAttribute("data-vt-keep-header");
        }

        // Remove & re-append style tag so it always sits AFTER CircularThemeProvider's base rule
        const existing = document.getElementById(NAV_VT_STYLE_ID);
        if (existing) existing.remove();
        const styleEl = document.createElement("style");
        styleEl.id = NAV_VT_STYLE_ID;
        styleEl.textContent = buildViewTransitionCss(kind);
        document.head.appendChild(styleEl);

        const finishCleanup = () => {
          if (tokenRef.current !== token) return;
          activeVtRef.current = null;
          cleanupVtStyle();
        };

        try {
          const vt = doc.startViewTransition(async () => {
            if (preload) {
              try {
                await preload();
              } catch {
                // proceed even if chunk pre-warm fails
              }
            }
            if (tokenRef.current !== token) return;
            flushSync(() => {
              commit();
            });
            afterCommit?.();
          });

          activeVtRef.current = vt;
          if (vt?.finished) {
            vt.finished.then(finishCleanup).catch(finishCleanup);
          } else {
            window.setTimeout(finishCleanup, 800);
          }
          return;
        } catch {
          cleanupVtStyle();
        }
      }

      // Fallback path (Firefox / non-ViewTransition browsers):
      // CrossBlurPageTransition veil + literal-px stage blur
      pendingRef.current = { token, commit, afterCommit };
      setNavKind(kind);
      setNavPhase("exiting");
      if (preload) {
        void preload().catch(() => {});
      }
      setBlurTrigger((t) => t + 1);
    },
    [cleanupVtStyle]
  );

  const handleViewSwap = useCallback(() => {
    const pending = pendingRef.current;
    if (!pending || pending.token !== tokenRef.current) return;
    pendingRef.current = null;

    pending.commit();
    setNavPhase("entering");

    const { token, afterCommit } = pending;
    requestAnimationFrame(() => {
      if (tokenRef.current === token) afterCommit?.();
    });
  }, []);

  const handleTransitionComplete = useCallback(() => {
    setNavPhase("idle");
  }, []);

  return {
    navKind,
    navPhase,
    blurTrigger,
    caseReplayKey,
    bumpCaseReplay,
    runTransition,
    handleViewSwap,
    handleTransitionComplete,
  };
}
