"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

// Constants for wave animation behavior
const WAVE_THRESH = 3;
const CHAR_MULT = 3;
const ANIM_STEP = 40;
const WAVE_BUF = 5;

// Narrow, uniform-width ASCII glyph set so proportional display fonts never overflow or wrap onto a second line
const SAFE_ASCII_CHARS = "!#$%&*+/:;<=>?@^_|~0123456789";

export interface AsciiGlitchRippleProps extends React.HTMLAttributes<HTMLElement> {
  /** The text to display and animate. */
  children: string;
  /** The HTML element or component to render as. */
  as?: React.ElementType;
  /** Additional CSS classes. */
  className?: string;
  /** Duration of each ripple wave in milliseconds. */
  dur?: number;
  /** Character set to scramble through during the ripple wave. */
  chars?: string;
  /** Whether to preserve space characters or scramble them too. */
  preserveSpaces?: boolean;
  /** The spread of the ripple wave. Larger numbers mean wider waves. */
  spread?: number;
  href?: string;
  target?: string;
  rel?: string;
}

export function AsciiGlitchRipple({
  children,
  as = "span",
  className,
  dur = 900,
  chars = SAFE_ASCII_CHARS,
  preserveSpaces = true,
  spread = 1.0,
  ...props
}: AsciiGlitchRippleProps) {
  const Component = as;
  const hostRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);

  const stateRef = useRef({
    origTxt: children,
    origChars: children.split(""),
    isAnim: false,
    cursorPos: 0,
    waves: [] as Array<{ startPos: number; startTime: number; id: number }>,
    animId: null as number | null,
    isHover: false,
    dur,
    chars,
    preserveSpaces,
    spread,
  });

  useEffect(() => {
    const state = stateRef.current;
    state.origTxt = children;
    state.origChars = children.split("");
    state.dur = dur;
    state.chars = chars;
    state.preserveSpaces = preserveSpaces;
    state.spread = spread;

    if (!state.isAnim && textRef.current) {
      textRef.current.textContent = children;
    }
  }, [children, dur, chars, preserveSpaces, spread]);

  useEffect(() => {
    const host = hostRef.current;
    const textEl = textRef.current;
    if (!host || !textEl) return;
    const state = stateRef.current;

    textEl.textContent = children;

    const updateCursorPos = (e: MouseEvent) => {
      const rect = host.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const len = state.origTxt.length;
      const pos = Math.round((x / Math.max(rect.width, 1)) * len);
      state.cursorPos = Math.max(0, Math.min(pos, len - 1));
    };

    const stop = () => {
      textEl.textContent = state.origTxt;
      textEl.style.whiteSpace = "";
      host.classList.remove("as");
      state.isAnim = false;
      if (state.animId) {
        cancelAnimationFrame(state.animId);
        state.animId = null;
      }
    };

    const calcWaveEffect = (charIdx: number, t: number) => {
      let shouldAnim = false;
      let resultChar = state.origChars[charIdx];

      for (const w of state.waves) {
        const age = t - w.startTime;
        const prog = Math.min(age / state.dur, 1);
        const dist = Math.abs(charIdx - w.startPos);
        const maxDist = Math.max(
          w.startPos,
          state.origChars.length - w.startPos - 1
        );
        const rad = (prog * (maxDist + WAVE_BUF)) / state.spread;

        if (dist <= rad) {
          shouldAnim = true;
          const intens = Math.max(0, rad - dist);
          if (intens <= WAVE_THRESH && intens > 0) {
            const index =
              (dist * CHAR_MULT + Math.floor(age / ANIM_STEP)) %
              state.chars.length;
            resultChar = state.chars[index];
          }
        }
      }

      return { shouldAnim, char: resultChar };
    };

    const genScrambledTxt = (t: number) =>
      state.origChars
        .map((char, i) => {
          if (state.preserveSpaces && char === " ") return " ";
          const res = calcWaveEffect(i, t);
          return res.shouldAnim ? res.char : char;
        })
        .join("");

    const start = () => {
      if (state.isAnim) return;
      const computed = window.getComputedStyle(host);
      const lineH = parseFloat(computed.lineHeight) || parseFloat(computed.fontSize) * 1.2 || 24;
      const isSingleLine = host.getBoundingClientRect().height <= lineH * 1.45;
      textEl.style.whiteSpace = isSingleLine ? "nowrap" : "";
      state.isAnim = true;
      host.classList.add("as");

      const animate = () => {
        const t = Date.now();
        state.waves = state.waves.filter((w) => t - w.startTime < state.dur);

        if (state.waves.length === 0) {
          stop();
          return;
        }

        textEl.textContent = genScrambledTxt(t);
        state.animId = requestAnimationFrame(animate);
      };

      state.animId = requestAnimationFrame(animate);
    };

    const startWave = () => {
      state.waves.push({
        startPos: state.cursorPos,
        startTime: Date.now(),
        id: Math.random(),
      });
      if (!state.isAnim) start();
    };

    const handleEnter = (e: MouseEvent) => {
      state.isHover = true;
      updateCursorPos(e);
      startWave();
    };

    const handleMove = (e: MouseEvent) => {
      if (!state.isHover) return;
      const old = state.cursorPos;
      updateCursorPos(e);
      if (state.cursorPos !== old) startWave();
    };

    const handleLeave = () => {
      state.isHover = false;
    };

    host.addEventListener("mouseenter", handleEnter);
    host.addEventListener("mousemove", handleMove);
    host.addEventListener("mouseleave", handleLeave);

    return () => {
      host.removeEventListener("mouseenter", handleEnter);
      host.removeEventListener("mousemove", handleMove);
      host.removeEventListener("mouseleave", handleLeave);
      if (state.animId) {
        cancelAnimationFrame(state.animId);
      }
    };
  }, [children]);

  return (
    <Component
      ref={hostRef}
      aria-label={children}
      className={cn(
        "cursor-pointer select-none relative inline-block align-baseline transition-colors duration-200",
        className
      )}
      {...props}
    >
      {/* Invisible sizer locks exact intrinsic width & line count — zero layout shift or 2-line wrap during ripple */}
      <span className="invisible pointer-events-none block" aria-hidden="true">
        {children}
      </span>
      <span
        ref={textRef}
        aria-hidden="true"
        className="absolute inset-0 block overflow-hidden"
      >
        {children}
      </span>
    </Component>
  );
}

export default AsciiGlitchRipple;
