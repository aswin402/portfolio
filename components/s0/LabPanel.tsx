"use client";

import React, { useEffect, useRef, useState } from "react";
import { LAB_CASE_STUDIES, VISUAL_LAB_ITEMS } from "@/data/portfolio";
import {
  CORE_STACK_DOMAINS,
  STACK_SPECIALTIES,
  StackIconShape,
} from "@/data/stack-icons";
import AsciiGlitchRipple from "@/components/ui/ascii-glitch-ripple";
import { SkeletonImage } from "@/components/ui/skeleton";
import StatsCounter from "@/components/ui/stats-counter";
import { LiveAsciiHudCanvas } from "./CaseVisuals";
import { StandaloneCaseStudyPage } from "./CaseStudyReader";

function StackBrandIcon({ shapes }: { shapes: StackIconShape[] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[18px] h-[18px] shrink-0"
      aria-hidden="true"
    >
      {shapes.map((shape, index) => {
        const key = `${shape.tag}-${index}`;
        const fillRule = shape.attrs.fillRule as
          | "nonzero"
          | "evenodd"
          | "inherit"
          | undefined;
        if (shape.tag === "path") {
          return (
            <path
              key={key}
              d={shape.attrs.d}
              fill={shape.attrs.fill}
              fillRule={fillRule}
              opacity={shape.attrs.opacity}
            />
          );
        }
        if (shape.tag === "circle") {
          return (
            <circle
              key={key}
              cx={shape.attrs.cx}
              cy={shape.attrs.cy}
              r={shape.attrs.r}
              fill={shape.attrs.fill}
              opacity={shape.attrs.opacity}
            />
          );
        }
        if (shape.tag === "ellipse") {
          return (
            <ellipse
              key={key}
              cx={shape.attrs.cx}
              cy={shape.attrs.cy}
              rx={shape.attrs.rx}
              ry={shape.attrs.ry}
              fill={shape.attrs.fill}
              opacity={shape.attrs.opacity}
            />
          );
        }
        return (
          <rect
            key={key}
            x={shape.attrs.x}
            y={shape.attrs.y}
            width={shape.attrs.width}
            height={shape.attrs.height}
            rx={shape.attrs.rx}
            ry={shape.attrs.ry}
            fill={shape.attrs.fill}
            opacity={shape.attrs.opacity}
          />
        );
      })}
    </svg>
  );
}

interface LabPanelProps {
  openLabSlug?: string | null;
  caseReplayKey?: number;
  onOpenLabCase?: (slug: string) => void;
  onSwitchLabCase?: (slug: string) => void;
}

export function LabPanel({
  openLabSlug = null,
  caseReplayKey = 0,
  onOpenLabCase,
  onSwitchLabCase,
}: LabPanelProps) {
  const [selectedExp, setSelectedExp] = useState(0);
  const current = VISUAL_LAB_ITEMS[selectedExp];
  const coreStackRef = useRef<HTMLElement>(null);

  const openStudy = openLabSlug
    ? LAB_CASE_STUDIES.find((c) => c.slug === openLabSlug) ?? null
    : null;

  // Switch navbar to dark Kurohi Obsidian theme when scrolling into the dark Core Stack & Tooling section
  useEffect(() => {
    const root = document.documentElement;
    if (openStudy) {
      root.removeAttribute("data-header-black");
      return;
    }

    const section = coreStackRef.current;
    if (!section) return;
    let rafId = 0;

    const syncHeaderTheme = () => {
      const header = document.querySelector<HTMLElement>(".site-header");
      const headerH = header ? header.getBoundingClientRect().height : 56;
      const rect = section.getBoundingClientRect();
      const enteredDarkZone =
        rect.top <= headerH + 2 && rect.bottom > headerH * 0.5;
      root.toggleAttribute("data-header-black", enteredDarkZone);
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncHeaderTheme();
      });
    };

    syncHeaderTheme();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      root.removeAttribute("data-header-black");
    };
  }, [openStudy]);

  if (openStudy) {
    return (
      <StandaloneCaseStudyPage
        key={`${openStudy.slug}-${caseReplayKey}`}
        study={openStudy}
        moreStudies={LAB_CASE_STUDIES}
        onSwitchSlug={(slug) => onSwitchLabCase?.(slug)}
      />
    );
  }

  return (
    <div className="lab-view-root w-full bg-[var(--kurohi-bg)] text-[var(--kurohi-text)]">
      {/* Editorial Lab Header */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pt-8 pb-14 md:pt-14 md:pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 pb-8 md:pb-10">
          <h1 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl md:text-7xl uppercase leading-[0.92] tracking-tight text-[var(--kurohi-text)]">
            <AsciiGlitchRipple as="span" dur={950} spread={1.15}>
              Open Systems & Lab
            </AsciiGlitchRipple>
          </h1>
          <p className="max-w-md text-sm sm:text-base text-[var(--kurohi-text-muted)] leading-relaxed">
            Zero-dependency Blood and Rust engines, WASM tool-routing lattices,
            Kurohi themes, Flutter offline apps, and Model Context Protocol
            servers.
          </p>
        </div>

        {/* Active Project Spotlight (Tonal Surface Step — Zero Nested Boxes or Dots) */}
        <div
          data-scroll-reveal=""
          className="bg-[var(--kurohi-bg-elevated)] p-5 sm:p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
        >
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              {/* Borderless Transparent Project Artwork with Kurohi Skeleton */}
              <SkeletonImage
                src={current.image}
                alt={`${current.title} illustration`}
                decoding="async"
                skeletonVariant="emblem"
                wrapperClassName="w-36 h-36 sm:w-40 sm:h-40 shrink-0"
                className="w-full h-full object-contain block"
              />
              <div className="space-y-2">
                <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl uppercase leading-[0.95] text-[var(--kurohi-text)]">
                  <AsciiGlitchRipple as="span" dur={850} spread={1.15}>
                    {current.title}
                  </AsciiGlitchRipple>
                </h2>
                <span
                  className="block text-sm font-semibold tabular-nums"
                  style={{ color: current.accent }}
                >
                  <AsciiGlitchRipple as="span" dur={700} spread={1.0}>
                    {current.metric}
                  </AsciiGlitchRipple>
                </span>
              </div>
            </div>

            <p className="text-base text-[var(--kurohi-text-muted)] leading-relaxed max-w-xl">
              {current.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenLabCase?.(current.slug)}
                data-click-bounce=""
                className="inline-flex items-center px-5 py-2.5 bg-[var(--kurohi-blood)] text-[#faf5f5] text-sm font-semibold tracking-wide hover:bg-[var(--accent-hover-fill)] transition-colors"
              >
                Read case study
              </button>
              <a
                href={current.github}
                target="_blank" rel="noopener noreferrer"
                data-click-bounce=""
                className="inline-flex items-center px-5 py-2.5 border border-[var(--kurohi-border)] text-[var(--kurohi-text)] text-sm font-semibold tracking-wide hover:border-[var(--kurohi-blood)] hover:text-[var(--kurohi-blood)] transition-colors"
              >
                View on GitHub
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <LiveAsciiHudCanvas compact />
          </div>
        </div>

        {/* 6 Ecosystem Projects — Hover Previews Spotlight, Click Opens Full Case Study */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 mt-8 md:mt-10">
          {VISUAL_LAB_ITEMS.map((item, idx) => {
            const isSelected = idx === selectedExp;
            return (
              <button
                key={item.slug}
                type="button"
                data-scroll-reveal=""
                onMouseEnter={() => setSelectedExp(idx)}
                onFocus={() => setSelectedExp(idx)}
                onClick={() => {
                  setSelectedExp(idx);
                  onOpenLabCase?.(item.slug);
                }}
                data-click-bounce=""
                className="group text-left p-4 sm:p-6 flex items-start gap-4 sm:gap-5 transition-colors duration-200 border border-transparent hover:border-[var(--kurohi-blood)]/40"
                style={{
                  ["--reveal-delay" as string]: `${(idx % 2) * 70}ms`,
                  backgroundColor: isSelected
                    ? "var(--kurohi-bg-surface)"
                    : "var(--kurohi-bg-elevated)",
                }}
              >
                {/* Borderless Miniature Cutout directly on Surface with Kurohi Skeleton */}
                <SkeletonImage
                  src={item.image}
                  alt={`${item.title} illustration`}
                  loading="lazy"
                  decoding="async"
                  skeletonVariant="emblem"
                  wrapperClassName="w-16 h-16 shrink-0"
                  className="w-full h-full object-contain block"
                />

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold tracking-tight text-[var(--kurohi-text)]">
                      <AsciiGlitchRipple as="span" dur={780} spread={1.1}>
                        {item.title}
                      </AsciiGlitchRipple>
                    </h3>
                    <span
                      className="text-xs font-semibold tabular-nums shrink-0"
                      style={{
                        color: isSelected
                          ? "var(--kurohi-blood)"
                          : "var(--kurohi-text-muted)",
                      }}
                    >
                      {item.metric}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--kurohi-text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold uppercase tracking-wider text-[var(--kurohi-blood)] opacity-85 group-hover:opacity-100 transition-opacity">
                    Read case study
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Core Stack & Tooling — Expanded from Resume & GitHub Profile with Brand Icons */}
      <section
        ref={coreStackRef}
        id="core-stack"
        aria-label="Core stack and tooling"
        className="w-full bg-[#0d090a] text-[#f0e9e9] py-14 md:py-20 px-4 sm:px-6 md:px-10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 pb-8 md:pb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl sm:text-4xl md:text-6xl uppercase leading-[0.92] text-[#f0e9e9]">
              <AsciiGlitchRipple as="span" dur={950} spread={1.15}>
                Core Stack & Tooling
              </AsciiGlitchRipple>
            </h2>
            <p className="max-w-md text-sm text-[#a39598] leading-relaxed">
              67 production languages, cloud platforms, frameworks, native GPU
              toolchains, and autonomous AI agent runtimes shipped across 150+
              repositories.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {CORE_STACK_DOMAINS.map((domain, dIdx) => (
              <div
                key={domain.id}
                data-scroll-reveal=""
                className="bg-[#140f11] p-5 sm:p-6 md:p-7 flex flex-col gap-4 sm:gap-5"
                style={{
                  borderTop: `2px solid ${domain.accent}`,
                  ["--reveal-delay" as string]: `${(dIdx % 2) * 70}ms`,
                }}
              >
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#251a1d]">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold tracking-tight text-[#f0e9e9]">
                      {domain.title}
                    </h3>
                    <p className="text-xs text-[#928387] leading-relaxed">
                      {domain.subtitle}
                    </p>
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#7f6e72] shrink-0">
                    <StatsCounter value={domain.items.length} duration={1.1} />
                  </span>
                </div>

                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {domain.items.map((tool) => (
                    <li
                      key={`${domain.id}-${tool.name}`}
                      className="flex items-center gap-2.5 px-2.5 py-2 bg-[#1a1316]/70 hover:bg-[#23191d] transition-colors"
                    >
                      <StackBrandIcon shapes={tool.shapes} />
                      <span className="text-[13px] font-medium text-[#ede6e6] truncate">
                        {tool.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Cloud Platform & Zero-Trust Deep Capabilities Strip */}
          <div className="mt-6 bg-[#140f11] p-6 md:p-7 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STACK_SPECIALTIES.map((spec) => (
              <div key={spec.label} className="space-y-1.5">
                <div
                  className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider"
                  style={{ color: spec.accent }}
                >
                  {spec.label}
                </div>
                <p className="text-xs text-[#a39598] leading-relaxed">
                  {spec.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
