"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import Lanyard from "@/components/ui/Lanyard";
import StatsCounter from "@/components/ui/stats-counter";
import { GithubCalendar } from "@/components/ui/github-calendar";
import { EmailCopyButton } from "./SiteHeader";

function parseMetric(raw: string) {
  const m = raw.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(\D*)$/);
  if (!m) return null;
  const [, prefix, numStr, suffix] = m;
  const clean = numStr.replace(/,/g, "");
  const dot = clean.indexOf(".");
  return {
    prefix,
    suffix,
    value: parseFloat(clean),
    decimals: dot < 0 ? 0 : clean.length - dot - 1,
  };
}

export function AboutPanel() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [lanyardDropped, setLanyardDropped] = useState(false);
  const [desktopAnchorX, setDesktopAnchorX] = useState(0.73);
  const [isDesktop, setIsDesktop] = useState(true);

  const contactRef = useRef<HTMLElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const syncDesktop = () => setIsDesktop(mq.matches);
    syncDesktop();
    mq.addEventListener("change", syncDesktop);
    return () => mq.removeEventListener("change", syncDesktop);
  }, []);

  // Measure exact horizontal center of right column so navbar-anchored lanyard aligns cleanly at any screen width
  useEffect(() => {
    const measureAnchor = () => {
      const lane = laneRef.current;
      if (!lane || window.innerWidth < 1024) return;
      const rect = lane.getBoundingClientRect();
      if (rect.width > 0) {
        const frac = (rect.left + rect.width / 2) / Math.max(window.innerWidth, 1);
        setDesktopAnchorX(Math.min(0.86, Math.max(0.55, frac)));
      }
    };
    measureAnchor();
    const ro = new ResizeObserver(measureAnchor);
    if (laneRef.current) ro.observe(laneRef.current);
    window.addEventListener("resize", measureAnchor);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureAnchor);
    };
  }, []);

  // Scroll-driven lanyard fall from navbar when entering Get in Touch, and smooth retract when scrolling back up
  useEffect(() => {
    const section = contactRef.current;
    if (!section) return;

    const evaluate = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const visiblePx = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      const ratio = visiblePx / Math.max(1, Math.min(rect.height, vh));
      setLanyardDropped((prev) => {
        if (!prev && ratio >= 0.28) return true;
        if (prev && ratio < 0.14) return false;
        return prev;
      });
    };

    let rafId = 0;
    const scheduleEvaluate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        evaluate();
      });
    };

    const io = new IntersectionObserver(scheduleEvaluate, {
      threshold: [0, 0.14, 0.28, 0.5],
    });
    io.observe(section);
    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });
    evaluate();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
    };
  }, []);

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
        throw new Error(json.error || "Could not send message. Please try again.");
      }
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not send message. Please try again."
      );
    }
  };

  return (
    <div className="w-full bg-[var(--kurohi-bg)] text-[var(--kurohi-text)]">
      {/* Primary About Section: Borderless Japanese Neo-Traditional AV Logo + Bio */}
      <section className="about-panel" aria-label="About Aswin Vishal A">
        <div
          className="about-panel__logo-wrap about-panel__crest"
          title="Aswin Vishal A"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/kurohi/aswin-logo-dark.webp"
            alt="Aswin Vishal A Japanese Neo-Traditional AV Logo"
            className="about-crest__img about-crest__img--dark"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/kurohi/aswin-logo-light.webp"
            alt="Aswin Vishal A Japanese Neo-Traditional AV Logo"
            className="about-crest__img about-crest__img--light"
          />
        </div>

        <div className="about-panel__text-col space-y-6">
          <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl uppercase leading-[0.94] text-[var(--kurohi-text)]">
            Aswin Vishal A
          </h1>
          <p className="about-panel__text font-medium text-[var(--kurohi-text)]">
            {PROFILE.bioLead}
          </p>
          <p className="about-panel__text text-[var(--kurohi-text-muted)]">
            {PROFILE.bioFull}
          </p>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-2 text-sm font-semibold">
            <EmailCopyButton className="about-link" />
            <a
              href={PROFILE.phoneHref}
              className="about-link"
            >
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.github}
              target="_blank" rel="noopener noreferrer"
              className="about-link"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank" rel="noopener noreferrer"
              className="about-link"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Clean Tonal Metrics Band with StatsCounter Animation */}
      <section className="w-full bg-[var(--kurohi-bg-elevated)]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {PROFILE.metrics.map((m) => {
            const parsed = parseMetric(m.value);
            return (
              <div
                key={m.label}
                className="flex flex-col items-start gap-1.5"
              >
                <span
                  className="font-[family-name:var(--font-anton)] text-5xl md:text-6xl leading-none tabular-nums"
                  style={{
                    color: m.accent
                      ? "var(--kurohi-blood)"
                      : "var(--kurohi-text)",
                  }}
                >
                  {parsed ? (
                    <StatsCounter
                      value={parsed.value}
                      prefix={parsed.prefix}
                      suffix={parsed.suffix}
                      decimals={parsed.decimals}
                      duration={1.6}
                      formatCommas={true}
                    />
                  ) : (
                    m.value
                  )}
                </span>
                <span className="text-sm text-[var(--kurohi-text-muted)] font-medium">
                  {m.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Experience & Education */}
      <section
        className="max-w-5xl mx-auto px-6 md:px-10 pt-20"
        aria-label="Experience and education"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl uppercase leading-none text-[var(--kurohi-text)] mb-8">
          Experience
        </h2>

        <div className="bg-[var(--kurohi-bg-elevated)] p-7 md:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-2">
            <div>
              <h3 className="text-xl font-bold text-[var(--kurohi-text)]">
                {PROFILE.experience.role}
              </h3>
              <p className="text-sm text-[var(--kurohi-text-muted)] mt-1">
                {PROFILE.experience.org}
              </p>
            </div>
            <span className="text-sm font-semibold tabular-nums text-[var(--kurohi-ember)]">
              {PROFILE.experience.period}
            </span>
          </div>

          <ul className="space-y-4 text-base text-[var(--kurohi-text-muted)] leading-relaxed list-none p-0 m-0 max-w-[68ch]">
            {PROFILE.experience.highlights.map((item) => (
              <li key={item.slice(0, 32)}>{item}</li>
            ))}
          </ul>

          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
            <span className="font-semibold text-[var(--kurohi-text)]">
              {PROFILE.education.degree}
            </span>
            <span className="text-[var(--kurohi-text-muted)]">
              {PROFILE.location}
            </span>
          </div>
        </div>
      </section>

      {/* Live GitHub Contributions Calendar (@aswin402) */}
      <section
        className="max-w-5xl mx-auto px-6 md:px-10 pt-20"
        aria-label="Live GitHub contribution activity"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl uppercase leading-none text-[var(--kurohi-text)] mb-8">
          GitHub Activity
        </h2>
        <div className="bg-[var(--kurohi-bg-elevated)] p-7 md:p-10">
          <GithubCalendar
            username="aswin402"
            colorSchema="kurohi"
            shape="rounded"
            showTotal={true}
          />
        </div>
      </section>

      {/* Technical Skills */}
      <section
        className="max-w-5xl mx-auto px-6 md:px-10 pt-20"
        aria-label="Technical skills"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl uppercase leading-none text-[var(--kurohi-text)] mb-8">
          Technical Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROFILE.skillGroups.map((group) => (
            <div
              key={group.label}
              className="p-6 bg-[var(--kurohi-bg-elevated)] space-y-2.5"
            >
              <h3 className="text-sm font-bold text-[var(--kurohi-blood)]">
                {group.label}
              </h3>
              <p className="text-sm text-[var(--kurohi-text-muted)] leading-relaxed">
                {group.items}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Contact Form (Left) + Full-Viewport Navbar-Anchored 3D Lanyard (Right) */}
      <section
        ref={contactRef}
        id="contact"
        className="max-w-6xl mx-auto px-6 md:px-10 py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Get in Touch Form */}
          <div className="lg:col-span-7 bg-[var(--kurohi-bg-elevated)] p-8 md:p-11 flex flex-col justify-center">
            <div className="space-y-3 mb-8">
              <h2 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl uppercase leading-none text-[var(--kurohi-text)]">
                Get in touch
              </h2>
              <p className="text-base text-[var(--kurohi-text-muted)] max-w-lg leading-relaxed">
                Hiring for Systems, Full-Stack, AI Agent, or Mobile Engineering
                roles — or collaborating on open-source tooling? Write directly
                below.
              </p>
            </div>

            {status === "sent" ? (
              <div className="p-8 bg-[#0d090a] text-[#f0e9e9] space-y-4">
                <h3 className="font-[family-name:var(--font-anton)] text-3xl uppercase">
                  Message sent
                </h3>
                <p className="text-base text-[#a39598]">
                  Thank you for reaching out. I usually reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  data-click-bounce=""
                  className="px-6 py-2.5 bg-[var(--kurohi-blood)] text-[#faf5f5] text-sm font-semibold hover:bg-[var(--accent-hover-fill)] transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[var(--kurohi-text)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 border border-[var(--kurohi-border)] bg-[var(--kurohi-bg)] text-base text-[var(--kurohi-text)] placeholder:text-[var(--kurohi-comment)] focus:border-[var(--kurohi-blood)] focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[var(--kurohi-text)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 border border-[var(--kurohi-border)] bg-[var(--kurohi-bg)] text-base text-[var(--kurohi-text)] placeholder:text-[var(--kurohi-comment)] focus:border-[var(--kurohi-blood)] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[var(--kurohi-text)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    minLength={5}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="w-full px-4 py-3 border border-[var(--kurohi-border)] bg-[var(--kurohi-bg)] text-base text-[var(--kurohi-text)] placeholder:text-[var(--kurohi-comment)] focus:border-[var(--kurohi-blood)] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {status === "error" && (
                  <p className="text-sm text-[var(--kurohi-blood)] font-semibold">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  data-click-bounce=""
                  className="px-8 py-3.5 bg-[var(--kurohi-blood)] text-[#faf5f5] font-semibold text-sm tracking-wide hover:bg-[var(--accent-hover-fill)] transition-colors disabled:opacity-50"
                >
                  {status === "sending" ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </div>

          {/* Right: Spatial lane aligned with fixed full-viewport Lanyard on desktop; inline Lanyard on mobile */}
          <div
            ref={laneRef}
            className="lg:col-span-5 relative bg-transparent min-h-[520px] lg:min-h-[600px] flex flex-col"
          >
            {!isDesktop && (
              <div className="relative flex-1 w-full min-h-[520px]">
                <Lanyard
                  frontImage="/kurohi/lanyard-front.webp"
                  backImage="/kurohi/lanyard-back.webp"
                  strapImage="/kurohi/lanyard-strap.png"
                  cardColor="#000000"
                  strapColor="#0a0809"
                  orientation="portrait"
                  finish="satin"
                  metal="silver"
                  cornerRadius={0.26}
                  size={0.62}
                  strapLength={0.30}
                  strapWidth={0.7}
                  gravity={1}
                  damping={0.5}
                  elasticity={0.5}
                  breeze={0.45}
                  interactive={true}
                  intro={true}
                  dropped={lanyardDropped}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Desktop Full-Viewport Lanyard Overlay anchored flush beneath navbar — zero clip on drag */}
      {isDesktop && (
        <div
          aria-hidden="true"
          className="fixed left-0 right-0 bottom-0 pointer-events-none"
          style={{
            top: "calc(var(--header-height, 56px) - 2px)",
            zIndex: 15,
            opacity: lanyardDropped ? 1 : 0,
            transition: lanyardDropped
              ? "opacity 280ms ease-out"
              : "opacity 340ms ease-in 500ms",
          }}
        >
          <Lanyard
            frontImage="/kurohi/lanyard-front.webp"
            backImage="/kurohi/lanyard-back.webp"
            strapImage="/kurohi/lanyard-strap.png"
            cardColor="#000000"
            strapColor="#0a0809"
            orientation="portrait"
            finish="satin"
            metal="silver"
            cornerRadius={0.26}
            anchorX={desktopAnchorX}
            size={0.56}
            strapLength={0.26}
            strapWidth={0.68}
            gravity={0.95}
            damping={0.54}
            elasticity={0.48}
            breeze={0.42}
            interactive={true}
            intro={true}
            dropped={lanyardDropped}
            passthrough={true}
          />
        </div>
      )}
    </div>
  );
}
