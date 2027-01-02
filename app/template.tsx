"use client";

import React, { useEffect, useState } from "react";

/**
 * Tracks whether the app has already hydrated once in this browser session so
 * initial SSR/LCP paint has zero blur/opacity delay, while every subsequent
 * Next.js App Router cross-route transition (/about/ <-> /contact/ <-> /privacy/ <-> /)
 * blooms cleanly out of the same GPU optical Cross-Blur veil without remounting children.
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
    const id = window.setTimeout(() => setBlurEntering(false), 600);
    return () => window.clearTimeout(id);
  }, [blurEntering]);

  return (
    <div className={blurEntering ? "kurohi-route-enter" : undefined}>
      {children}
      {blurEntering && (
        <div
          aria-hidden="true"
          style={
            {
              ["--cb-max-blur" as string]: "24px",
              ["--cb-mid-exit-blur" as string]: "7px",
              ["--cb-exit-ms" as string]: "580ms",
            } as React.CSSProperties
          }
          className="kurohi-cross-blur-veil kurohi-cross-blur-veil--exiting"
        />
      )}
    </div>
  );
}
