"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface CrossBlurPageTransitionProps {
  trigger: number;
  onViewSwap?: () => void;
  onComplete?: () => void;
  className?: string;
  /** Duration (seconds) to ramp the optical blur veil up over the outgoing view. */
  enterDuration?: number;
  /** Brief hold (seconds) at peak blur while React paints the incoming view & scroll position. */
  holdDuration?: number;
  /** Duration (seconds) to melt the optical blur veil smoothly into sharp focus. */
  exitDuration?: number;
  maxBlur?: number;
}

type BlurPhase = "idle" | "entering" | "holding" | "exiting";

export default function CrossBlurPageTransition({
  trigger,
  onViewSwap,
  onComplete,
  className,
  enterDuration = 0.38,
  holdDuration = 0.045,
  exitDuration = 0.58,
  maxBlur = 24,
}: CrossBlurPageTransitionProps) {
  const [phase, setPhase] = useState<BlurPhase>("idle");
  const [runKey, setRunKey] = useState(0);
  const onViewSwapRef = useRef(onViewSwap);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onViewSwapRef.current = onViewSwap;
    onCompleteRef.current = onComplete;
  }, [onViewSwap, onComplete]);

  useEffect(() => {
    if (trigger <= 0) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      onViewSwapRef.current?.();
      onCompleteRef.current?.();
      return;
    }

    const enterMs = Math.round(enterDuration * 1000);
    const holdMs = Math.round(holdDuration * 1000);
    const exitMs = Math.round(exitDuration * 1000);

    const startId = window.requestAnimationFrame(() => {
      setRunKey((k) => k + 1);
      setPhase("entering");
    });

    const swapTimeout = window.setTimeout(() => {
      setPhase("holding");
      onViewSwapRef.current?.();
    }, enterMs);

    const exitTimeout = window.setTimeout(() => {
      setPhase("exiting");
    }, enterMs + holdMs);

    const doneTimeout = window.setTimeout(() => {
      setPhase("idle");
      onCompleteRef.current?.();
    }, enterMs + holdMs + exitMs);

    return () => {
      window.cancelAnimationFrame(startId);
      window.clearTimeout(swapTimeout);
      window.clearTimeout(exitTimeout);
      window.clearTimeout(doneTimeout);
    };
  }, [trigger, enterDuration, holdDuration, exitDuration]);

  if (phase === "idle") return null;

  const midEnterBlur = Math.max(2, Math.round(maxBlur * 0.42));
  const midExitBlur = Math.max(2, Math.round(maxBlur * 0.28));

  return (
    <div
      key={runKey}
      aria-hidden="true"
      style={
        {
          ["--cb-max-blur" as string]: `${maxBlur}px`,
          ["--cb-mid-enter-blur" as string]: `${midEnterBlur}px`,
          ["--cb-mid-exit-blur" as string]: `${midExitBlur}px`,
          ["--cb-enter-ms" as string]: `${Math.round(enterDuration * 1000)}ms`,
          ["--cb-exit-ms" as string]: `${Math.round(exitDuration * 1000)}ms`,
        } as React.CSSProperties
      }
      className={cn(
        "kurohi-cross-blur-veil",
        phase === "entering" && "kurohi-cross-blur-veil--entering",
        phase === "holding" && "kurohi-cross-blur-veil--holding",
        phase === "exiting" && "kurohi-cross-blur-veil--exiting",
        className
      )}
    />
  );
}

/**
 * Adapted from Great UI — CrossBlurPageTransition
 * https://www.great-ui.com/r/cross-blur-page-transition.json
 */
