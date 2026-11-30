"use client";

import React from "react";

export type IntroPhase = "loading" | "media" | "text" | "header" | "explore";

interface IntroLoaderProps {
  entered: boolean;
  phase: IntroPhase;
  fading: boolean;
}

export function BrandLogoParts({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 27 22"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="intro-loader-logo__part intro-loader-logo__part--top"
        d="M5 0H9.4L12.4 13.2H8.8L7.2 6.2L5.6 13.2H2L5 0Z"
        fill="currentColor"
      />
      <path
        className="intro-loader-logo__part intro-loader-logo__part--bottom"
        d="M1.5 15.4H12.9L14.4 22H10.4L9.7 18.6H4.7L4 22H0L1.5 15.4Z"
        fill="currentColor"
      />
      <path
        className="intro-loader-logo__part intro-loader-logo__part--zero"
        d="M12.6 0H16.6L19.8 14.1L23 0H27L22 22H17.6L12.6 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IntroLoader({ entered, phase, fading }: IntroLoaderProps) {
  const isVisible = phase === "loading" || phase === "media";

  return (
    <div
      className={`intro-loader${entered ? " intro-loader--enter" : ""}${
        phase === "media" ? " intro-loader--transition" : ""
      }${fading ? " intro-loader--fade" : ""}${
        isVisible ? "" : " intro-loader--done"
      }`}
      aria-hidden={!isVisible}
    >
      <BrandLogoParts className="intro-loader-logo" />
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
