"use client";

import React, { useState } from "react";
import { TECH_STACK_ITEMS, VISUAL_LAB_ITEMS } from "@/data/portfolio";
import { LiveAsciiHudCanvas } from "./CaseVisuals";

export function LabPanel() {
  const [selectedExp, setSelectedExp] = useState(0);
  const current = VISUAL_LAB_ITEMS[selectedExp];

  return (
    <div className="w-full bg-[var(--kurohi-bg)] text-[var(--kurohi-text)]">
      {/* Editorial Lab Header */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-14 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <h1 className="font-[family-name:var(--font-anton)] text-5xl md:text-7xl uppercase leading-[0.92] tracking-tight text-[var(--kurohi-text)]">
            Open Systems &amp; Lab
          </h1>
          <p className="max-w-md text-base text-[var(--kurohi-text-muted)] leading-relaxed">
            Zero-dependency Blood and Rust engines, WASM tool-routing lattices,
            Kurohi themes, Flutter offline apps, and Model Context Protocol
            servers.
          </p>
        </div>

        {/* Active Project Spotlight (Tonal Surface Step — Zero Nested Boxes or Dots) */}
        <div className="bg-[var(--kurohi-bg-elevated)] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              {/* Borderless Transparent Project Artwork */}
              <div className="w-36 h-36 sm:w-40 sm:h-40 shrink-0 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.image}
                  alt={`${current.title} illustration`}
                  className="w-full h-full object-contain block"
                />
              </div>
              <div className="space-y-2">
                <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl uppercase leading-[0.95] text-[var(--kurohi-text)]">
                  {current.title}
                </h2>
                <span
                  className="block text-sm font-semibold tabular-nums"
                  style={{ color: current.accent }}
                >
                  {current.metric}
                </span>
              </div>
            </div>

            <p className="text-base text-[var(--kurohi-text-muted)] leading-relaxed max-w-xl">
              {current.description}
            </p>

            <div className="pt-1">
              <a
                href={current.github}
                target="_blank" rel="noopener noreferrer"
                data-click-bounce=""
                className="inline-flex items-center px-5 py-2.5 bg-[var(--kurohi-blood)] text-[#faf5f5] text-sm font-semibold tracking-wide hover:bg-[var(--accent-hover-fill)] transition-colors"
              >
                View on GitHub
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <LiveAsciiHudCanvas compact />
          </div>
        </div>

        {/* 6 Ecosystem Projects — Clean Editorial Index (Zero Rounded Icon Cards or Pill Badges) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
          {VISUAL_LAB_ITEMS.map((item, idx) => {
            const isSelected = idx === selectedExp;
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => setSelectedExp(idx)}
                data-click-bounce=""
                className="text-left p-6 flex items-start gap-5 transition-colors duration-200"
                style={{
                  backgroundColor: isSelected
                    ? "var(--kurohi-bg-surface)"
                    : "var(--kurohi-bg-elevated)",
                }}
              >
                {/* Borderless Miniature Cutout directly on Surface */}
                <div className="w-16 h-16 shrink-0 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`${item.title} illustration`}
                    className="w-full h-full object-contain block"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold tracking-tight text-[var(--kurohi-text)]">
                      {item.title}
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
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Core Stack & Tooling (Clean Kurohi Obsidian Field — Zero Fake HUD Codes) */}
      <section className="w-full bg-[#0d090a] text-[#f0e9e9] py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl uppercase leading-[0.92] text-[#f0e9e9]">
              Core Stack &amp; Tooling
            </h2>
            <p className="max-w-sm text-sm text-[#a39598] leading-relaxed">
              Native Rust and Blood systems, full-stack web and Flutter apps,
              cloud infrastructure, and deterministic AI tooling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECH_STACK_ITEMS.map((tech) => (
              <div
                key={tech.code}
                className="p-6 bg-[#140f11] flex flex-col justify-between gap-5"
              >
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold tracking-tight text-[#f0e9e9]">
                    {tech.name}
                  </h3>
                  <p className="text-sm text-[#a39598]">{tech.role}</p>
                </div>

                <div className="text-sm font-medium text-[#ffd07b] leading-relaxed">
                  {tech.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
