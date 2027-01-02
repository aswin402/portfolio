"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

/**
 * Tracks whether the app has already hydrated once in this browser session so
 * initial SSR/LCP paint has zero blur/opacity delay, while every subsequent
 * Next.js App Router cross-route transition (/about/ <-> /contact/ <-> /privacy/ <-> /)
 * clears cleanly through a matching Great UI Cross-Blur veil without remounting children.
 */
let hasHydratedOnce = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [blurEntering, setBlurEntering] = useState(() => {
    if (!hasHydratedOnce) return false;
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    hasHydratedOnce = true;
    if (!blurEntering) return;
    const id = window.setTimeout(() => setBlurEntering(false), 360);
    return () => window.clearTimeout(id);
  }, [blurEntering]);

  return (
    <div className={blurEntering ? "kurohi-route-enter" : undefined}>
      {children}
      {blurEntering && (
        <motion.div
          aria-hidden="true"
          initial={{
            opacity: 1,
            backdropFilter: "blur(20px)",
          }}
          animate={{
            opacity: 0,
            backdropFilter: "blur(0px)",
          }}
          transition={{ duration: 0.34, ease: "easeInOut" }}
          className="fixed inset-0 z-[95] pointer-events-none bg-[#f5efea]/18 dark:bg-[#0c090a]/28"
        />
      )}
    </div>
  );
}
