"use client";

import React, { useEffect, useRef, useState } from "react";
import { CaseStudy } from "@/data/portfolio";

/* ==========================================================================
   1. LIVE PROCEDURAL ASCII + HUD CANVAS (Case 03 Cover & Pipeline)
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
    const chars = " .:-=+*#%@";

    const render = (now: number) => {
      const t = (now - start) * 0.0014;
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, w, h);

      // Subtle crosshair blueprint lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      const cols = compact ? 34 : 46;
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
          const val = Math.max(0, Math.min(1, (wave + 1) * 0.5 * Math.exp(-dist * 0.35)));
          const ch = chars[Math.min(chars.length - 1, Math.floor(val * chars.length))];
          if (ch === " ") continue;

          if (val > 0.62) {
            ctx.fillStyle = "#ffffff";
          } else if (val > 0.38) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
          } else {
            ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
          }
          ctx.fillText(ch, (c + 0.5) * cellW, (r + 0.5) * cellH);
        }
      }

      // Rotating HUD reticle ring
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(t * 0.35);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.33, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        start = performance.now();
        rafId = requestAnimationFrame(render);
      } else {
        cancelAnimationFrame(rafId);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [compact]);

  return (
    <div className="w-full rounded-2xl border border-[#d3d2d2] bg-[#0a0a0a] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.12)]">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 font-mono text-[10px] uppercase tracking-widest text-white/85">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          ASWIN_VISHAL // INTERACTIVE_LAB
        </span>
        <span className="text-white/50">WEB · FLUTTER · 60 FPS</span>
      </div>
      <canvas
        ref={canvasRef}
        width={640}
        height={compact ? 250 : 320}
        className="block w-full h-auto"
      />
    </div>
  );
}

/* ==========================================================================
   2. CASE COVER LIVE DEVICE STAGES (Replaces Static Videos with Crisp Live UI)
   ========================================================================== */

export function CaseCoverVisual({ study }: { study: CaseStudy }) {
  if (study.slug === "secu-flutter") {
    return (
      <div className="w-full max-w-[330px] mx-auto rounded-[34px] border border-[#d3d2d2] bg-[#0a0a0a] text-white p-5 shadow-[0_28px_70px_rgba(0,0,0,0.14)]">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-white/55 mb-4">
          <span>SECU SECURITY</span>
          <span className="text-white font-semibold">● OFFLINE READY</span>
        </div>

        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 mb-3">
          <div className="flex items-baseline justify-between">
            <div className="text-left">
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                Registered Phone Lookup
              </div>
              <div className="text-2xl font-black tracking-tight mt-0.5 text-white">
                LOCATOR ACTIVE
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white/15 text-white font-mono text-[10px] font-semibold">
              NO DATA
            </span>
          </div>

          <svg viewBox="0 0 260 68" className="w-full h-16 mt-3 overflow-visible">
            <defs>
              <linearGradient id="secuGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 48 L36 48 L52 38 L68 52 L92 14 L112 56 L132 30 L158 48 L194 48 L214 22 L232 48 L260 48 L260 68 L0 68 Z"
              fill="url(#secuGrad)"
            />
            <path
              d="M0 48 L36 48 L52 38 L68 52 L92 14 L112 56 L132 30 L158 48 L194 48 L214 22 L232 48 L260 48"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="92" cy="14" r="4" fill="#ffffff" />
            <circle cx="214" cy="22" r="3.5" fill="#d4d4d4" />
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-left">
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
            <div className="font-mono text-[9px] text-white/45 uppercase">Recovery Flow</div>
            <div className="text-sm font-bold mt-1">Offline-First</div>
            <div className="text-[10px] font-mono text-white/65 mt-0.5">Phone Trigger</div>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
            <div className="font-mono text-[9px] text-white/45 uppercase">Mobile Stack</div>
            <div className="text-sm font-bold mt-1">Flutter &amp; Dart</div>
            <div className="text-[10px] font-mono text-white/65 mt-0.5">07/2025 – Now</div>
          </div>
        </div>
      </div>
    );
  }

  if (study.slug === "art-gallery-web") {
    return (
      <div className="w-full max-w-[335px] mx-auto rounded-[34px] border border-[#d3d2d2] bg-white text-black p-5 shadow-[0_28px_70px_rgba(0,0,0,0.09)]">
        <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
          <span className="font-semibold text-base tracking-tight text-black">
            Art Gallery
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-black text-white font-mono text-[10px] font-semibold">
            HONO + BUN API
          </span>
        </div>

        <div className="mt-3.5 rounded-2xl bg-neutral-100 p-3 text-left font-mono text-[11px] text-neutral-700 leading-relaxed">
          NEXT.JS_CRUD_with_HONO · Admin &amp; Public Gallery · PostgreSQL
        </div>

        <div className="mt-3 space-y-2">
          {[
            { name: "Create Artwork Entry", badge: "POST", route: "/api/artworks · Prisma ORM" },
            { name: "Update Collection Item", badge: "PUT", route: "/api/artworks/:id · TypeScript" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2.5 bg-white"
            >
              <div className="text-left">
                <div className="text-xs font-semibold text-neutral-900">{item.name}</div>
                <div className="font-mono text-[10px] text-neutral-500 mt-0.5">{item.route}</div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-black text-white font-mono text-[10px] font-semibold">
                {item.badge}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3.5 pt-3 border-t border-neutral-200 space-y-1.5">
          <div className="flex justify-between font-mono text-[10px] text-neutral-500">
            <span>CRUD ENDPOINTS</span>
            <span className="text-black font-semibold">GET · POST · PUT · DEL</span>
          </div>
          <div className="flex h-2 rounded-full overflow-hidden gap-0.5">
            <div className="bg-black w-[30%]" />
            <div className="bg-neutral-700 w-[25%]" />
            <div className="bg-neutral-500 w-[25%]" />
            <div className="bg-neutral-300 w-[20%]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[335px] mx-auto rounded-[34px] border border-[#d3d2d2] bg-[#0a0a0a] text-white p-5 shadow-[0_28px_70px_rgba(0,0,0,0.16)]">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-white/55 mb-4">
        <span>FLUTTER ART APP</span>
        <span className="text-white font-semibold">● ANDROID + WEB</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 mb-3">
        <div className="rounded-2xl p-3 bg-gradient-to-br from-white/15 to-neutral-950 border border-white/15 text-left h-28 flex flex-col justify-between">
          <span className="font-mono text-[9px] uppercase text-white/75">GALLERY #01</span>
          <div>
            <div className="text-xs font-bold text-white">Digital Study</div>
            <div className="font-mono text-[9px] text-white/60">Browse &amp; Filter</div>
          </div>
        </div>
        <div className="rounded-2xl p-3 bg-gradient-to-br from-white/10 to-neutral-950 border border-white/15 text-left h-28 flex flex-col justify-between">
          <span className="font-mono text-[9px] uppercase text-white/75">UPLOAD +</span>
          <div>
            <div className="text-xs font-bold text-white">New Artwork</div>
            <div className="font-mono text-[9px] text-white/60">API + DB Sync</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 text-left">
        <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3">
          <div className="font-mono text-[9px] text-white/45 uppercase">Codebase</div>
          <div className="text-sm font-bold mt-1">Dart &amp; Flutter</div>
          <div className="text-[10px] font-mono text-white/70 mt-0.5">Responsive UI</div>
        </div>
        <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3">
          <div className="font-mono text-[9px] text-white/45 uppercase">Full-Stack</div>
          <div className="text-sm font-bold mt-1">Live CRUD</div>
          <div className="text-[10px] font-mono text-white/70 mt-0.5">Mobile + Web</div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   3. DESIGN SYSTEM WALL (.ds-wall) — Exact 2-Column Infinite Vertical Scroll
   ========================================================================== */

export function DesignSystemWall() {
  const tokenCard = (swatchClass: string, name: string, hex: string) => (
    <div className="ds-card">
      <i className={`ds-tok__c ${swatchClass}`} />
      <span className="ds-tok__n">{name}</span>
      <span className="ds-tok__x">{hex}</span>
    </div>
  );

  const colA = (
    <>
      {tokenCard("bg-[#000000]", "Obsidian Ink", "#000000")}
      <div className="ds-card ds-card--pad">
        <span className="ds-card__l">REST Methods</span>
        <div className="flex gap-2.5 text-xs font-mono font-semibold text-black">
          <span>GET</span>
          <span>POST</span>
          <span>PUT</span>
          <span>DEL</span>
        </div>
      </div>
      <div className="ds-card ds-card--center">
        <span className="inline-flex items-center gap-1 p-1 rounded-full bg-black/8 text-[11px] font-medium text-neutral-600">
          <span className="px-2.5 py-1">Gallery</span>
          <span className="px-2.5 py-1 rounded-full bg-black text-white">
            Admin CRUD
          </span>
          <span className="px-2.5 py-1">API</span>
        </span>
      </div>
      {tokenCard("bg-[#262626]", "PostgreSQL", "#262626")}
      <div className="ds-card ds-card--pad">
        <span className="ds-card__l">Stack Layers</span>
        <div className="space-y-2">
          {[
            { label: "Next.js + Tailwind", pct: 100, color: "#000000" },
            { label: "Hono + Bun API", pct: 100, color: "#404040" },
            { label: "Prisma + Postgres", pct: 100, color: "#737373" },
          ].map((b) => (
            <div key={b.label} className="space-y-1">
              <div className="flex justify-between text-[11px] font-semibold">
                <span style={{ color: b.color }}>{b.label}</span>
                <span style={{ color: b.color }}>TS</span>
              </div>
              <div className="h-1.5 rounded-full bg-neutral-100 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${b.pct}%`, backgroundColor: b.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="ds-card ds-card--center gap-2.5">
        <span className="px-3 py-1 rounded-full bg-black text-white text-xs font-mono font-medium">
          200 OK
        </span>
        <span className="px-3 py-1 rounded-full bg-black/10 text-neutral-900 text-xs font-mono font-medium">
          Prisma ORM
        </span>
      </div>
    </>
  );

  const colB = (
    <>
      {tokenCard("bg-[#171717]", "Hono Runtime", "#171717")}
      <div className="ds-card ds-card--center">
        <div className="flex items-center gap-2 w-full">
          <span className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center text-neutral-900 text-sm font-bold">
            +
          </span>
          <span className="flex-1 px-3.5 py-2 rounded-full bg-black/6 text-xs text-neutral-500">
            Add artwork record...
          </span>
        </div>
      </div>
      {tokenCard("bg-[#111111]", "Next.js App", "#111111")}
      <div className="ds-card">
        <span className="w-9 h-9 rounded-xl bg-black/12 shrink-0" />
        <div className="flex-1 space-y-1.5">
          <div className="h-2 w-3/4 rounded-full bg-neutral-300" />
          <div className="flex gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-black text-[8px] font-mono text-white">
              UI
            </span>
            <span className="px-1.5 py-0.5 rounded bg-neutral-700 text-[8px] font-mono text-white">
              API
            </span>
            <span className="px-1.5 py-0.5 rounded bg-neutral-500 text-[8px] font-mono text-white">
              DB
            </span>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-black/10 text-[10px] font-mono font-semibold text-neutral-900">
          CRUD
        </span>
      </div>
      {tokenCard("bg-[#404040]", "Tailwind UI", "#404040")}
      <div className="ds-card ds-card--pad">
        <span className="ds-card__l">Schema Contract</span>
        <div className="flex justify-between text-xs">
          <span className="font-semibold text-neutral-600">Runtime</span>
          <span className="text-neutral-400 font-mono">Bun + Hono</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="font-semibold text-neutral-600">Database</span>
          <span className="text-neutral-400 font-mono">PostgreSQL</span>
        </div>
      </div>
      {tokenCard("bg-[#525252]", "shadcn/ui", "#525252")}
      {tokenCard("bg-[#000000]", "TypeScript", "#000000")}
    </>
  );

  return (
    <div className="ds-wall" role="img" aria-label="Full-stack Next.js, Hono, and Prisma architecture wall">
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
   4. INTERACTIVE 3D PERSPECTIVE REEL (.case-reel)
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
              title="Click to cycle screen"
            >
              <div
                className="w-full h-full flex flex-col justify-between p-5"
                style={{ backgroundColor: scr.tone }}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                  <span>0{idx + 1} / 0{count}</span>
                  <span style={{ color: accent }} className="font-bold">
                    ● LIVE
                  </span>
                </div>

                <div className="space-y-3 my-auto">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-mono text-sm font-bold shadow-sm"
                    style={{ backgroundColor: accent }}
                  >
                    0{idx + 1}
                  </div>
                  <div className="text-xl font-bold tracking-tight text-neutral-900">
                    {scr.title}
                  </div>
                  <div className="text-xs text-neutral-600 leading-relaxed">
                    {scr.subtitle}
                  </div>
                  <div className="pt-2 space-y-1.5">
                    <div className="h-2 rounded-full bg-black/10 w-full" />
                    <div className="h-2 rounded-full bg-black/10 w-4/5" />
                    <div
                      className="h-2 rounded-full w-3/5"
                      style={{ backgroundColor: accent }}
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-black/10 flex items-center justify-between font-mono text-[10px] uppercase">
                  <span className="text-neutral-500">BENCHMARK</span>
                  <span className="font-bold text-neutral-900">{scr.metric}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        {screens.map((scr, idx) => (
          <button
            key={scr.title}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`View ${scr.title}`}
            className="h-1.5 rounded-full transition-all"
            style={{
              width: idx === active ? "24px" : "8px",
              backgroundColor: idx === active ? accent : "#d3d2d2",
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   5. SPATIAL AR STACKED DECK WITH GLASSES BADGE (.case-screens--deck)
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
              <div
                className="w-full h-full p-6 flex flex-col justify-between"
                style={{ backgroundColor: scr.tone }}
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                  <span>FLUTTER_VIEW // 0{idx + 1}</span>
                  <span style={{ color: accent }} className="font-bold">
                    {scr.metric}
                  </span>
                </div>
                <div className="my-auto text-left space-y-2">
                  <div className="text-2xl font-extrabold tracking-tight text-neutral-900">
                    {scr.title}
                  </div>
                  <div className="text-sm text-neutral-600">{scr.subtitle}</div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-black/10 font-mono text-[10px] text-neutral-500 uppercase">
                  <span>ANDROID · WEB · REST API</span>
                  <span>DART SYNC</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {badge && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          className="case-screens__badge"
          src={badge}
          alt="Smart AR glasses spatial input reference"
        />
      )}

      <button
        type="button"
        className="case-screens__next"
        onClick={() => setActive((prev) => (prev + 1) % count)}
        aria-label="Next screen card"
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
   6. LEGACY STACKED SCREENS + CALLOUT PILL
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
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
      <div className="flex items-center">
        {screens.map((scr, idx) => (
          <div
            key={scr.title}
            className="w-40 sm:w-44 h-64 rounded-2xl border border-[#d3d2d2] p-4 flex flex-col justify-between transition-transform duration-500 bg-white shadow-sm"
            style={{
              marginLeft: idx > 0 ? "-72px" : "0px",
              transform: `scale(${1 - idx * 0.06})`,
              zIndex: 10 - idx,
              backgroundColor: idx === 0 ? scr.tone : "#fafafa",
              filter: idx > 0 ? "grayscale(1)" : "none",
              opacity: idx > 0 ? 0.85 : 1,
            }}
          >
            <span className="font-mono text-[10px] uppercase text-neutral-500">
              STEP 0{idx + 1}
            </span>
            <div className="space-y-1.5">
              <div className="text-sm font-bold text-neutral-900">{scr.title}</div>
              <div className="text-xs text-neutral-600">{scr.subtitle}</div>
            </div>
            <div className="pt-2 border-t border-black/10 font-mono text-[10px] font-bold text-black">
              {scr.metric}
            </div>
          </div>
        ))}
      </div>

      {cue && (
        <div
          className={`flex items-center${cueRed ? " case-screens__cue--red" : ""}`}
        >
          <span className="case-screens__line" />
          <span className="case-screens__pill">{cue}</span>
        </div>
      )}
    </div>
  );
}
