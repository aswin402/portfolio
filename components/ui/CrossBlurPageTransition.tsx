"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface CrossBlurPageTransitionProps {
  trigger: number;
  onViewSwap?: () => void;
  onComplete?: () => void;
  className?: string;
  enterDuration?: number;
  holdDuration?: number;
  exitDuration?: number;
}

type BlurPhase = "idle" | "entering" | "holding" | "exiting";

export default function CrossBlurPageTransition({
  trigger,
  onViewSwap,
  onComplete,
  className,
  enterDuration = 0.36,
  holdDuration = 0.04,
  exitDuration = 0.56,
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

  return (
    <div
      key={runKey}
      aria-hidden="true"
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
