"use client";

import React, { useEffect, useRef } from "react";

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

/**
 * Bibata Modern Ice rounded pointer silhouette — sleek rounded apex, curved
 * tail notch, crisp outline stroke, zero glow, GPU-composited serpent trail.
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

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let lx = 0;
    let ly = 0;
    let has = false;
    let idle: number | undefined;

    const set = (prop: string, val: string) => box.style.setProperty(prop, val);
    const root = document.documentElement;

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
      if (!box.classList.contains("is-active")) {
        box.classList.add("is-active");
        root.classList.add("has-snake-cursor");
      }
      lx = x;
      ly = y;
      has = true;
      window.clearTimeout(idle);
      idle = window.setTimeout(() => set("--speed", "0"), 120);
    };

    const onLeave = () => {
      box.classList.remove("is-active");
      root.classList.remove("has-snake-cursor");
      set("--speed", "0");
      has = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      window.clearTimeout(idle);
      root.classList.remove("has-snake-cursor");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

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
