"use client";

import React, { useEffect, useRef, useState } from "react";

const SEGMENTS = [
  { id: "bibata-seg-0", index: 0 },
  { id: "bibata-seg-1", index: 1 },
  { id: "bibata-seg-2", index: 2 },
  { id: "bibata-seg-3", index: 3 },
  { id: "bibata-seg-4", index: 4 },
  { id: "bibata-seg-5", index: 5 },
  { id: "bibata-seg-6", index: 6 },
  { id: "bibata-seg-7", index: 7 },
] as const;

const EDITABLE_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select, [contenteditable="true"]';

function isEditableElement(node: EventTarget | null): boolean {
  if (!(node instanceof Element)) return false;
  return Boolean(node.closest(EDITABLE_SELECTOR));
}

/**
 * Bibata Modern Ice rounded pointer silhouette — sleek rounded apex, curved
 * tail notch, same-color crisp outline stroke, zero glow, GPU-composited serpent trail.
 * Automatically hides cleanly whenever hovering or typing inside form inputs.
 */
function BibataIceSvg({ isHead }: { isHead: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="bibata-cursor-svg"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.2 2.4C2.45 2.02 1.65 2.68 1.85 3.5L5.7 19.35C5.92 20.24 7.12 20.42 7.58 19.62L10.9 13.95C11.12 13.57 11.5 13.3 11.94 13.21L18.42 11.86C19.32 11.67 19.55 10.48 18.78 9.96L3.2 2.4Z"
        fill="currentColor"
        stroke={isHead ? "currentColor" : "none"}
        strokeWidth={isHead ? 1.35 : 0}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SerpentCursor() {
  const boxRef = useRef<HTMLDivElement>(null);
  // Skip rendering 8 GPU-promoted SVG layers on touch/mobile or reduced-motion devices
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fineMq.matches && !reducedMq.matches);
    sync();
    fineMq.addEventListener("change", sync);
    reducedMq.addEventListener("change", sync);
    return () => {
      fineMq.removeEventListener("change", sync);
      reducedMq.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const box = boxRef.current;
    if (!box) return;

    let lx = 0;
    let ly = 0;
    let has = false;
    let idle: number | undefined;
    let typingHidden = false;
    let hoveringEditable = false;

    const set = (prop: string, val: string) => box.style.setProperty(prop, val);
    const root = document.documentElement;

    const syncInputVisibility = () => {
      const hidden = hoveringEditable || typingHidden;
      box.classList.toggle("is-hidden-input", hidden);
      if (hidden) {
        root.classList.remove("has-snake-cursor");
      } else if (box.classList.contains("is-active")) {
        root.classList.add("has-snake-cursor");
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const x = e.clientX;
      const y = e.clientY;
      if (has) {
        const dx = x - lx;
        const dy = y - ly;
        const d = Math.hypot(dx, dy);
        if (d > 0.5) set("--angle", `${Math.atan2(dy, dx).toFixed(3)}rad`);
        set("--speed", Math.min(1, d / 32).toFixed(3));
      }
      set("--x", `${x.toFixed(1)}px`);
      set("--y", `${y.toFixed(1)}px`);

      hoveringEditable = isEditableElement(e.target);
      if (!hoveringEditable && typingHidden) {
        // Moving pointer cleanly outside the input restores cursor while keeping caret in input
        typingHidden = false;
      }

      if (!box.classList.contains("is-active")) {
        box.classList.add("is-active");
      }
      syncInputVisibility();

      lx = x;
      ly = y;
      has = true;
      window.clearTimeout(idle);
      idle = window.setTimeout(() => set("--speed", "0"), 120);
    };

    const onFocusIn = (e: FocusEvent) => {
      if (isEditableElement(e.target)) {
        typingHidden = true;
        syncInputVisibility();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditableElement(e.target) || isEditableElement(document.activeElement)) {
        typingHidden = true;
        syncInputVisibility();
      }
    };

    const onFocusOut = () => {
      typingHidden = false;
      syncInputVisibility();
    };

    const onLeave = () => {
      box.classList.remove("is-active", "is-hidden-input");
      root.classList.remove("has-snake-cursor");
      set("--speed", "0");
      has = false;
      hoveringEditable = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("focusin", onFocusIn, true);
    document.addEventListener("focusout", onFocusOut, true);
    document.addEventListener("keydown", onKeyDown, true);
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      window.clearTimeout(idle);
      root.classList.remove("has-snake-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("focusin", onFocusIn, true);
      document.removeEventListener("focusout", onFocusOut, true);
      document.removeEventListener("keydown", onKeyDown, true);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={boxRef}
      className="cur cur-snake"
      data-cursor="snake"
      aria-hidden="true"
    >
      {SEGMENTS.map((seg) => (
        <i
          key={seg.id}
          className="cursor"
          style={{ ["--i" as string]: seg.index }}
        >
          <BibataIceSvg isHead={seg.index === 0} />
        </i>
      ))}
    </div>
  );
}
