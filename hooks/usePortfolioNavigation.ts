"use client";

import { useCallback, useRef, useState } from "react";

export type NavTransitionKind =
  | "tab"
  | "case-open"
  | "case-close"
  | "case-switch";
export type NavTransitionPhase = "idle" | "exiting" | "entering";

interface PendingSwap {
  token: number;
  commit: () => void;
  afterCommit?: () => void;
}

/**
 * Interruptible Cross-Blur view choreography controller for Kurohi navigation:
 * Coordinates Great UI's CrossBlurPageTransition veil with tab switches,
 * case study open/switch/back flows, and exact scroll restoration at peak blur.
 */
export function useNavTransition() {
  const [navKind, setNavKind] = useState<NavTransitionKind>("tab");
  const [navPhase, setNavPhase] = useState<NavTransitionPhase>("idle");
  const [blurTrigger, setBlurTrigger] = useState(0);
  const [caseReplayKey, setCaseReplayKey] = useState(0);

  const tokenRef = useRef(0);
  const pendingRef = useRef<PendingSwap | null>(null);

  const bumpCaseReplay = useCallback(() => {
    setCaseReplayKey((k) => k + 1);
  }, []);

  const runTransition = useCallback(
    (
      kind: NavTransitionKind,
      commit: () => void,
      afterCommit?: () => void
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

      pendingRef.current = { token, commit, afterCommit };
      setNavKind(kind);
      setNavPhase("exiting");
      setBlurTrigger((t) => t + 1);
    },
    []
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
