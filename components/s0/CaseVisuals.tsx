"use client";

import React, { useEffect, useRef, useState } from "react";
import { CaseStudy } from "@/data/portfolio";
import { SkeletonImage } from "@/components/ui/skeleton";

/* ==========================================================================
   1. LIVE PROCEDURAL KUROHI WAVE CANVAS (Clean, No Fake Terminal Bar or Dots)
   ========================================================================== */

export function LiveAsciiHudCanvas({ compact = false }: { compact?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let start = performance.now();
    let lastDraw = 0;
    let inView = false;
    const chars = " .:-=+*#%@";

    const render = (now: number) => {
      rafId = 0;
      if (!inView || document.hidden) return;
      // 28fps is silky smooth for an ASCII wave HUD while cutting 2D canvas fillText CPU by >50%
      if (now - lastDraw < 34) {
        rafId = requestAnimationFrame(render);
        return;
      }
      lastDraw = now;
      const t = (now - start) * 0.0014;
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#0c090a";
      ctx.fillRect(0, 0, w, h);

      const cols = compact ? 36 : 48;
      const rows = compact ? 15 : 19;
      const cellW = w / cols;
      const cellH = h / rows;

      ctx.font = `700 ${Math.floor(cellH * 0.72)}px ui-monospace, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = (c / cols - 0.5) * 2.4;
          const ny = (r / rows - 0.5) * 2.0;
          const dist = Math.sqrt(nx * nx + ny * ny);
          const wave =
            Math.sin(dist * 4.5 - t * 2.4) * 0.5 +
            Math.cos(nx * 3.1 + t * 1.4) * Math.sin(ny * 2.8 - t) * 0.5;
          const val = Math.max(
            0,
            Math.min(1, (wave + 1) * 0.5 * Math.exp(-dist * 0.35))
          );
          const ch =
            chars[Math.min(chars.length - 1, Math.floor(val * chars.length))];
          if (ch === " ") continue;

          if (val > 0.72) {
            ctx.fillStyle = "#ffd07b";
          } else if (val > 0.55) {
            ctx.fillStyle = "#ff8c42";
          } else if (val > 0.38) {
            ctx.fillStyle = "#ff4533";
          } else {
            ctx.fillStyle = "rgba(240, 233, 233, 0.24)";
          }
          ctx.fillText(ch, (c + 0.5) * cellW, (r + 0.5) * cellH);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    const wake = () => {
      if (inView && !document.hidden && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting);
      if (inView) {
        start = performance.now();
        wake();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        wake();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [compact]);

  return (
    <div className="w-full bg-[#0c090a] overflow-hidden">
      <canvas
        ref={canvasRef}
        width={640}
        height={compact ? 250 : 320}
        className="block w-full h-auto"
        aria-label="Interactive Kurohi procedural wave study"
      />
    </div>
  );
}

/* ==========================================================================
   2. CASE COVER VISUAL — PURE BORDERLESS JAPANESE NEO-TRADITIONAL ARTWORK
   (Zero SaaS card wrapper, zero status dots, zero nested stat boxes)
   ========================================================================== */

export function CaseCoverVisual({ study }: { study: CaseStudy }) {
  return (
    <div className="case-artwork">
      <SkeletonImage
        src={study.image}
        alt={`${study.title} Japanese Neo-Traditional illustration`}
        loading="lazy"
        decoding="async"
        skeletonVariant="emblem"
        wrapperClassName="w-full h-full"
        className="case-artwork__img"
      />
    </div>
  );
}

/* ==========================================================================
   3. KUROHI PALETTE & DIAGNOSTIC SPECIFICATION WALL (.ds-wall)
   ========================================================================== */

export function DesignSystemWall() {
  const swatchRow = (swatchColor: string, name: string, hex: string) => (
    <div className="ds-card">
      <i className="ds-tok__c" style={{ backgroundColor: swatchColor }} />
      <span className="ds-tok__n">{name}</span>
      <span className="ds-tok__x">{hex}</span>
    </div>
  );

  const specRow = (label: string, value: string) => (
    <div className="ds-card ds-card--pad">
      <span className="ds-card__l">{label}</span>
      <span className="text-sm font-semibold text-[var(--kurohi-text)]">
        {value}
      </span>
    </div>
  );

  const colA = (
    <>
      {swatchRow("#0c090a", "Kurohi Obsidian", "#0C090A")}
      {specRow("Audited Stacks", "React, Flutter, Python, Rust, Bun, Hono, Blood")}
      {swatchRow("#ff2414", "Kurohi Blood", "#FF2414")}
      {specRow("Built-in Rules", "58 string & comment-aware diagnostics")}
      {swatchRow("#ff8c42", "Kurohi Ember", "#FF8C42")}
      {specRow("Output Formats", "SARIF 2.1.0, JSON, HTML, MCP stdio")}
    </>
  );

  const colB = (
    <>
      {swatchRow("#f5efea", "Kurohi Washi", "#F5EFEA")}
      {specRow("Warm Cache", "6.83× speedup via stat fingerprinting")}
      {swatchRow("#ffd07b", "Kurohi Gold", "#FFD07B")}
      {specRow("Binary Footprint", "1.5 MB native Blood executable")}
      {swatchRow("#5ee6b0", "Kurohi Mint", "#5EE6B0")}
      {specRow("Execution Mode", "100% offline with hunk-level git scoping")}
    </>
  );

  return (
    <div
      className="ds-wall"
      role="img"
      aria-label="Kurohi palette swatches and zdoctor engineering specifications"
    >
      <div className="ds-wall__col ds-wall__col--up">
        <div className="ds-wall__track">
          {colA}
          {colA}
        </div>
      </div>
      <div className="ds-wall__col ds-wall__col--down">
        <div className="ds-wall__track">
          {colB}
          {colB}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. INTERACTIVE 3D PERSPECTIVE REEL (.case-reel) — ZERO DOTS OR BADGES
   ========================================================================== */

export function InteractiveReel3D({
  screens,
  accent,
}: {
  screens: { title: string; subtitle: string; metric: string; tone: string }[];
  accent: string;
}) {
  const [active, setActive] = useState(0);
  const count = screens.length;

  useEffect(() => {
    if (count < 2) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((prev) => (prev + 1) % count);
    }, 3600);
    return () => window.clearInterval(id);
  }, [count]);

  const getSlot = (pos: number) => {
    if (pos === 0) return "front";
    if (pos === 1) return "next";
    if (pos === count - 1) return "prev";
    return "back";
  };

  return (
    <div className="case-reel">
      <div className="case-reel__stage">
        {screens.map((scr, idx) => {
          const pos = (idx - active + count) % count;
          return (
            <div
              key={scr.title}
              className="case-reel__card"
              data-slot={getSlot(pos)}
              onClick={() => setActive((prev) => (prev + 1) % count)}
              title="Click to cycle module"
            >
              <div className="w-full h-full flex flex-col justify-between p-6 bg-[var(--kurohi-bg-elevated)] text-[var(--kurohi-text)]">
                <span
                  className="text-xs font-semibold tracking-wide"
                  style={{ color: accent }}
                >
                  {scr.metric}
                </span>

                <div className="space-y-2.5 my-auto">
                  <div className="text-xl font-bold tracking-tight text-[var(--kurohi-text)]">
                    {scr.title}
                  </div>
                  <div className="text-sm text-[var(--kurohi-text-muted)] leading-relaxed">
                    {scr.subtitle}
                  </div>
                </div>

                <div className="pt-3 text-xs text-[var(--kurohi-text-muted)]">
                  Click card to cycle
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-4">
        {screens.map((scr, idx) => (
          <button
            key={scr.title}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`View ${scr.title}`}
            className="text-xs font-semibold tabular-nums transition-opacity px-1 py-0.5"
            style={{
              color: idx === active ? accent : "var(--kurohi-text-muted)",
              opacity: idx === active ? 1 : 0.55,
              borderBottom:
                idx === active ? `2px solid ${accent}` : "2px solid transparent",
            }}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   5. SPATIAL STACKED ARCHITECTURE DECK (.case-screens--deck)
   ========================================================================== */

export function SpatialARDeck({
  screens,
  badge,
  accent,
}: {
  screens: { title: string; subtitle: string; metric: string; tone: string }[];
  badge?: string;
  accent: string;
}) {
  const [active, setActive] = useState(0);
  const count = screens.length;

  useEffect(() => {
    if (count < 2) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((prev) => (prev + 1) % count);
    }, 4800);
    return () => window.clearInterval(id);
  }, [count]);

  return (
    <div className="case-screens--deck">
      <div className="case-screens__stack">
        {screens.map((scr, idx) => {
          const pos = (idx - active + count) % count;
          return (
            <div
              key={scr.title}
              className="case-screens__shot"
              data-pos={pos}
              style={{ ["--pos" as string]: pos }}
            >
              <div className="w-full h-full p-5 sm:p-7 flex flex-col justify-between bg-[var(--kurohi-bg-elevated)] text-[var(--kurohi-text)]">
                <div
                  className="text-xs font-semibold tracking-wide"
                  style={{ color: accent }}
                >
                  {scr.metric}
                </div>
                <div className="my-auto text-left space-y-1.5 sm:space-y-2">
                  <div className="text-lg sm:text-2xl font-extrabold tracking-tight text-[var(--kurohi-text)]">
                    {scr.title}
                  </div>
                  <div className="text-xs sm:text-sm text-[var(--kurohi-text-muted)] leading-relaxed">
                    {scr.subtitle}
                  </div>
                </div>
                <div className="pt-2 sm:pt-3 text-[11px] sm:text-xs text-[var(--kurohi-text-muted)]">
                  Zero-dependency native module
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {badge && (
        <SkeletonImage
          src={badge}
          alt="System architecture emblem"
          loading="lazy"
          decoding="async"
          skeletonVariant="circle"
          wrapperClassName="case-screens__badge"
          className="w-full h-full object-contain block"
        />
      )}

      <button
        type="button"
        className="case-screens__next"
        onClick={() => setActive((prev) => (prev + 1) % count)}
        aria-label="Next architecture card"
        data-click-bounce=""
      >
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
          <path
            d="M5 12h13M12.5 5.5 19 12l-6.5 6.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

/* ==========================================================================
   6. STACKED PIPELINE STAGES (Clean Flat Tones, No Step-Number Slop)
   ========================================================================== */

export function ScreensStackVisual({
  screens,
  cue,
  cueRed,
}: {
  screens: { title: string; subtitle: string; metric: string; tone: string }[];
  cue?: string;
  cueRed?: boolean;
}) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-5 w-full">
      {/* Clean stacked cards on narrow mobile; fanned editorial deck on sm+ */}
      <div className="grid grid-cols-1 gap-3 w-full sm:flex sm:w-auto sm:items-center">
        {screens.map((scr, idx) => (
          <div
            key={scr.title}
            className="case-stage-card w-full sm:w-40 md:w-44 min-h-[112px] sm:h-56 border border-[var(--kurohi-border)] p-4 flex sm:flex-col justify-between items-center sm:items-stretch gap-3 transition-transform duration-500 bg-[var(--kurohi-bg-elevated)] text-[var(--kurohi-text)]"
            style={{
              ["--stage-overlap" as string]: idx > 0 ? "-52px" : "0px",
              ["--stage-scale" as string]: String(1 - idx * 0.05),
              zIndex: 10 - idx,
            }}
          >
            <div className="space-y-1 sm:my-auto min-w-0">
              <div className="text-sm font-bold text-[var(--kurohi-text)]">
                {scr.title}
              </div>
              <div className="text-xs text-[var(--kurohi-text-muted)] leading-relaxed">
                {scr.subtitle}
              </div>
            </div>
            <div
              className="sm:pt-2 text-xs font-bold tabular-nums shrink-0"
              style={{
                color: idx === 2 ? "var(--kurohi-mint)" : "var(--kurohi-blood)",
              }}
            >
              {scr.metric}
            </div>
          </div>
        ))}
      </div>

      {cue && (
        <div
          className={`flex items-center${cueRed ? " case-screens__cue--red" : ""}`}
        >
          <span className="case-screens__line hidden md:block" />
          <span className="case-screens__pill">{cue}</span>
        </div>
      )}
    </div>
  );
}
