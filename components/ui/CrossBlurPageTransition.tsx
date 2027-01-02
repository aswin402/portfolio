"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, Transition } from "motion/react";
import { cn } from "@/lib/utils";

export interface CrossBlurPageTransitionProps {
  trigger: number;
  onViewSwap?: () => void;
  onComplete?: () => void;
  className?: string;
  duration?: number;
  maxBlur?: number;
  ease?: Transition["ease"];
}

export default function CrossBlurPageTransition({
  trigger,
  onViewSwap,
  onComplete,
  className,
  duration = 0.56,
  maxBlur = 22,
  ease = "easeInOut",
}: CrossBlurPageTransitionProps) {
  const [transitionState, setTransitionState] = useState<
    "idle" | "entering" | "exiting"
  >("idle");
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

    const startId = window.requestAnimationFrame(() => {
      setTransitionState("entering");
    });

    const halfTime = (duration / 2) * 1000;

    const swapTimeout = window.setTimeout(() => {
      onViewSwapRef.current?.();
      setTransitionState("exiting");
    }, halfTime);

    const doneTimeout = window.setTimeout(() => {
      setTransitionState("idle");
      onCompleteRef.current?.();
    }, duration * 1000);

    return () => {
      window.cancelAnimationFrame(startId);
      window.clearTimeout(swapTimeout);
      window.clearTimeout(doneTimeout);
    };
  }, [trigger, duration]);

  if (transitionState === "idle") return null;

  const targetBlur =
    transitionState === "entering" ? `blur(${maxBlur}px)` : "blur(0px)";

  return (
    <motion.div
      aria-hidden="true"
      initial={{
        opacity: 0,
        backdropFilter: "blur(0px)",
      }}
      animate={{
        opacity: transitionState === "entering" ? 1 : 0,
        backdropFilter: targetBlur,
      }}
      transition={{
        duration: duration / 2,
        ease,
      }}
      style={{
        WebkitBackdropFilter: targetBlur,
      }}
      className={cn(
        "fixed inset-0 z-[95] bg-[#f5efea]/18 dark:bg-[#0c090a]/28",
        transitionState === "exiting"
          ? "pointer-events-none"
          : "pointer-events-auto",
        className
      )}
    />
  );
}

/**
 * Adapted from Great UI — CrossBlurPageTransition
 * https://www.great-ui.com/r/cross-blur-page-transition.json
 */
