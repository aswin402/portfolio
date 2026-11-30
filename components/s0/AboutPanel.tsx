"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { EmailCopyButton } from "./SiteHeader";

export function AboutPanel() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Unable to dispatch transmission.");
      }
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Transmission failed. Please retry."
      );
    }
  };

  return (
    <div className="w-full bg-white text-black">
      {/* Primary s0animation About Panel: Giant Brand Emblem + Editorial Bio */}
      <section className="about-panel" aria-label="About Aswin Vishal A">
        <div
          className="about-panel__logo-wrap cursor-pointer group"
          data-click-burst=""
          title="ASWIN VISHAL A"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 27 22"
            fill="none"
            className="w-full h-full text-black transition-colors duration-300 group-hover:text-neutral-600"
          >
            <path d="M5 0H9.4L12.4 13.2H8.8L7.2 6.2L5.6 13.2H2L5 0Z" fill="currentColor" />
            <path
              d="M1.5 15.4H12.9L14.4 22H10.4L9.7 18.6H4.7L4 22H0L1.5 15.4Z"
              fill="currentColor"
            />
            <path d="M12.6 0H16.6L19.8 14.1L23 0H27L22 22H17.6L12.6 0Z" fill="currentColor" />
          </svg>
        </div>

        <div className="about-panel__text-col space-y-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 font-semibold">
            BIOGRAPHY // SOFTWARE DEVELOPER · WEB &amp; MOBILE
          </div>
          <p className="about-panel__text font-semibold">{PROFILE.bioLead}</p>
          <p className="about-panel__text text-neutral-700">{PROFILE.bioFull}</p>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <EmailCopyButton className="px-4 py-2 border border-[#d3d2d2] rounded-full hover:border-black transition-colors" />
            <a
              href={PROFILE.phoneHref}
              data-click-bounce=""
              className="px-4 py-2 border border-[#d3d2d2] rounded-full text-xs font-mono font-semibold tracking-wider hover:bg-black hover:text-white hover:border-black transition-colors"
            >
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              data-click-bounce=""
              className="px-4 py-2 border border-[#d3d2d2] rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-black hover:text-white hover:border-black transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              data-click-bounce=""
              className="px-4 py-2 border border-[#d3d2d2] rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-black hover:text-white hover:border-black transition-colors"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      {/* Hairline Key Metrics Bar */}
      <section className="w-full border-t border-b border-[#d3d2d2]">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {PROFILE.metrics.map((m, idx) => (
            <div
              key={m.label}
              data-click-burst=""
              className={`p-10 md:p-14 flex flex-col items-center justify-center text-center gap-2 cursor-default ${
                idx > 0 ? "border-l border-[#d3d2d2]" : ""
              } ${idx >= 2 ? "border-t lg:border-t-0 border-[#d3d2d2]" : ""}`}
            >
              <span
                className="font-[family-name:var(--font-anton)] text-5xl md:text-7xl leading-none uppercase"
                style={{ color: m.accent ? "var(--theme-reveal-accent)" : "#000000" }}
              >
                {m.value}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 font-semibold">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills Matrix (Resume Aligned) */}
      <section className="max-w-5xl mx-auto px-5 md:px-8 pt-16" aria-label="Technical skills">
        <div className="mb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 font-semibold">
            SKILL_MATRIX // WEB · MOBILE · BACKEND · TOOLS
          </div>
          <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl uppercase leading-none text-black mt-1.5">
            TECHNICAL SKILLS
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-t border-[#d3d2d2]">
          {PROFILE.skillGroups.map((group) => (
            <div
              key={group.label}
              className="p-6 border-r border-b border-[#d3d2d2] space-y-2 bg-white"
            >
              <div className="font-mono text-[11px] uppercase tracking-widest font-bold text-black">
                {group.label}
              </div>
              <p className="text-xs text-neutral-700 leading-relaxed font-medium">
                {group.items}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Dispatch Contact Form */}
      <section id="contact" className="max-w-4xl mx-auto px-5 md:px-8 py-20">
        <div className="border border-[#d3d2d2] p-7 md:p-12 relative">
          <span className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-3 bg-[#d3d2d2]" />
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-3 bg-[#d3d2d2]" />

          <div className="space-y-2 mb-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 font-semibold">
              COMM_CHANNEL // DIRECT DISPATCH
            </div>
            <h2 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl uppercase leading-none text-black">
              START A CONVERSATION
            </h2>
            <p className="text-sm text-neutral-600 max-w-lg">
              Looking for a Software Developer for web, mobile, or full-stack IT roles?
              Send a message below.
            </p>
          </div>

          {status === "sent" ? (
            <div className="p-8 border border-black bg-black text-white text-center space-y-4">
              <div className="font-mono text-xs uppercase tracking-widest text-neutral-400 font-bold">
                STATUS // 200 OK
              </div>
              <h3 className="font-[family-name:var(--font-anton)] text-3xl uppercase">
                TRANSMISSION RECEIVED
              </h3>
              <p className="text-sm text-white/75">
                Thank you for reaching out. I typically respond within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                data-click-bounce=""
                className="px-5 py-2.5 rounded-full border border-white text-white text-xs font-semibold uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 border border-[#d3d2d2] bg-white text-sm text-black focus:border-black focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full px-4 py-3 border border-[#d3d2d2] bg-white text-sm text-black focus:border-black focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                  Project Details // Scope
                </label>
                <textarea
                  required
                  minLength={5}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or opportunity..."
                  className="w-full px-4 py-3 border border-[#d3d2d2] bg-white text-sm text-black focus:border-black focus:outline-none transition-colors resize-none"
                />
              </div>

              {status === "error" && (
                <p className="font-mono text-xs text-black font-semibold uppercase">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                data-click-burst=""
                className="w-full py-4 rounded-full bg-black text-white font-semibold uppercase tracking-[0.14em] text-xs hover:bg-neutral-800 transition-colors disabled:opacity-50"
              >
                {status === "sending" ? "Transmitting..." : "Transmit Message →"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
