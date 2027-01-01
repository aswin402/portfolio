"use client";

import React, { useEffect, useState } from "react";

export type IntroPhase = "loading" | "media" | "text" | "header" | "explore";

interface IntroLoaderProps {
  entered: boolean;
  phase: IntroPhase;
  fading: boolean;
}

export function IntroLoader({ entered, phase, fading }: IntroLoaderProps) {
  const isVisible = phase === "loading" || phase === "media";
  const [unmounted, setUnmounted] = useState(phase === "explore" && fading);

  // Completely unmount the finished full-viewport SVG mask & will-change layers
  // once the intro animation completes so they stop holding GPU compositor memory.
  useEffect(() => {
    if (phase !== "explore") return;
    const id = window.setTimeout(() => setUnmounted(true), 450);
    return () => window.clearTimeout(id);
  }, [phase]);

  if (unmounted) return null;

  return (
    <div
      className={`intro-loader${entered ? " intro-loader--enter" : ""}${
        phase === "media" ? " intro-loader--transition" : ""
      }${fading ? " intro-loader--fade" : ""}${
        isVisible ? "" : " intro-loader--done"
      }`}
      aria-hidden={!isVisible}
    >
      {/* New Japanese Neo-Traditional AV Brand Logo (Theme-Adaptive, Zero Border) */}
      <div className="intro-loader-logo" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/kurohi/aswin-logo-dark.webp"
          alt=""
          className="intro-loader-logo__img intro-loader-logo__img--dark"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/kurohi/aswin-logo-light.webp"
          alt=""
          className="intro-loader-logo__img intro-loader-logo__img--light"
        />
      </div>

      <span className="intro-transition-dot" aria-hidden="true" />
      <div className="intro-transition-character" aria-hidden="true">
        <div className="intro-transition-character-clip">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="intro-transition-character-image"
            src="/characters/aswin-front.svg"
            alt=""
          />
          <span className="intro-transition-ring" />
        </div>
      </div>
    </div>
  );
}
