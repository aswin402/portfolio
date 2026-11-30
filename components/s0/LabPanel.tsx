"use client";

import React, { useState } from "react";
import { TECH_STACK_ITEMS, VISUAL_LAB_ITEMS } from "@/data/portfolio";
import { LiveAsciiHudCanvas } from "./CaseVisuals";

export function LabPanel() {
  const [selectedExp, setSelectedExp] = useState(0);
  const current = VISUAL_LAB_ITEMS[selectedExp];

  return (
    <div className="w-full bg-white text-black">
      {/* Lab Section Header */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-12 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#d3d2d2]">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 font-semibold mb-2">
              UNIT_03 // ENGINEERING WORKSPACE
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-5xl md:text-7xl uppercase leading-[0.9] tracking-tight text-black">
              SKILLS &amp; BUILD LAB
            </h1>
          </div>
          <p className="max-w-sm text-xs font-mono uppercase tracking-wider text-neutral-500 leading-relaxed">
            Hands-on engineering across Flutter offline mobile apps, Hono + Bun REST APIs,
            Next.js + TypeScript UIs, and PostgreSQL / MongoDB systems.
          </p>
        </div>

        {/* Live Inspector Strip */}
        <div className="mt-8 border border-[#d3d2d2] p-5 md:p-7 relative">
          <span className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-3 bg-[#d3d2d2]" />
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-3 bg-[#d3d2d2]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                <span className="font-bold text-black">
                  ACTIVE_NODE // EXP_{current.number}
                </span>
                <span className="px-2.5 py-0.5 border border-[#d3d2d2] rounded-full text-[10px]">
                  {current.metric}
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl uppercase leading-[0.95] text-black">
                {current.title}
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {current.description}
              </p>
              <div className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
                {current.category} · {current.tag}
              </div>
            </div>

            <div className="lg:col-span-7">
              <LiveAsciiHudCanvas compact />
            </div>
          </div>
        </div>

        {/* 6 Tone-Coded Experiment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-[#d3d2d2] mt-10">
          {VISUAL_LAB_ITEMS.map((item, idx) => {
            const isSelected = idx === selectedExp;
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => setSelectedExp(idx)}
                data-click-burst=""
                className="text-left p-7 border-r border-b border-[#d3d2d2] flex flex-col justify-between min-h-[250px] transition-all duration-300 group relative overflow-hidden"
                style={{
                  backgroundColor: isSelected ? item.toneBg : "#ffffff",
                  color: isSelected ? item.toneText : "#000000",
                }}
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                  <span
                    className="font-bold"
                    style={{
                      color: isSelected ? item.accent : "#000000",
                    }}
                  >
                    EXP_{item.number}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full border border-current/25 text-[10px] font-semibold">
                    {item.category}
                  </span>
                </div>

                <div className="space-y-2 my-6">
                  <h3 className="font-[family-name:var(--font-anton)] text-2xl uppercase leading-tight tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs opacity-75 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-current/15 font-mono text-[11px] opacity-80">
                  <span>{item.tag}</span>
                  <span className="font-bold">{item.metric}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* System Architecture & Tech Stack Section */}
      <section className="w-full bg-black text-white py-20 px-5 md:px-8 border-t border-[#d3d2d2]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 font-semibold mb-2">
                UNIT_04 // TECHNICAL SKILLS
              </div>
              <h2 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl uppercase leading-[0.9] text-white">
                CORE STACK &amp; TOOLING
              </h2>
            </div>
            <p className="max-w-xs font-mono text-xs uppercase tracking-wider text-white/55 leading-relaxed">
              Full-stack web, Flutter mobile, relational &amp; NoSQL databases, and UI design workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-t border-white/15 mt-10">
            {TECH_STACK_ITEMS.map((tech) => (
              <div
                key={tech.code}
                data-click-bounce=""
                className="p-7 border-r border-b border-white/15 flex flex-col justify-between gap-6 hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase">
                  <span className="text-white font-bold">{tech.code}</span>
                  <span className="text-white/45">{tech.status}</span>
                </div>

                <div>
                  <h3 className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-tight text-white">
                    {tech.name}
                  </h3>
                  <p className="font-mono text-xs text-white/60 mt-1">
                    {tech.role}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-white/40">SPEC</span>
                  <span className="text-white font-semibold">{tech.metric}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
