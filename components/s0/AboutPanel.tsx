"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { toast } from "@/components/ui/toast";
import { PROFILE } from "@/data/portfolio";
import { Skeleton } from "@/components/ui/skeleton";
import StatsCounter from "@/components/ui/stats-counter";
import { GithubCalendar } from "@/components/ui/github-calendar";
import { EmailCopyButton } from "./SiteHeader";

const Lanyard = dynamic(() => import("@/components/ui/Lanyard"), {
  ssr: false,
});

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
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "gmail" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [gmailDraftUrl, setGmailDraftUrl] = useState("");
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [lanyardDropped, setLanyardDropped] = useState(false);
  const [lanyardNear, setLanyardNear] = useState(false);
  const [lanyardMounted, setLanyardMounted] = useState(false);
  const [lanyardReady, setLanyardReady] = useState(false);
  const [crestLoaded, setCrestLoaded] = useState(false);
  const [desktopAnchorX, setDesktopAnchorX] = useState(0.73);
  const [isDesktop, setIsDesktop] = useState(true);

  const contactRef = useRef<HTMLElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);
  const crestDarkRef = useRef<HTMLImageElement>(null);
  const crestLightRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (
      (crestDarkRef.current?.complete && crestDarkRef.current.naturalWidth > 0) ||
      (crestLightRef.current?.complete && crestLightRef.current.naturalWidth > 0)
    ) {
      const id = window.requestAnimationFrame(() => setCrestLoaded(true));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  // Lazy-mount the heavy 3D Three.js Lanyard ONLY when #contact approaches the viewport,
  // and unmount cleanly ~950ms after retracting back up behind the navbar to reclaim GPU RAM.
  useEffect(() => {
    if (lanyardNear || lanyardDropped) {
      const id = window.setTimeout(() => setLanyardMounted(true), 0);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      setLanyardMounted(false);
      setLanyardReady(false);
    }, 950);
    return () => window.clearTimeout(id);
  }, [lanyardNear, lanyardDropped]);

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

  // Scroll-driven lanyard fall + navbar dark-zone sync when entering dark obsidian Get in Touch
  useEffect(() => {
    const section = contactRef.current;
    if (!section) return;
    const root = document.documentElement;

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

      const header = document.querySelector<HTMLElement>(".site-header");
      const headerH = header ? header.getBoundingClientRect().height : 56;
      const enteredDarkZone = rect.top <= headerH + 2 && rect.bottom > headerH * 0.5;
      root.toggleAttribute("data-header-black", enteredDarkZone);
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

    const mountIo = new IntersectionObserver(
      ([entry]) => {
        setLanyardNear(Boolean(entry?.isIntersecting));
      },
      { rootMargin: "450px 0px" }
    );
    mountIo.observe(section);

    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });
    evaluate();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      mountIo.disconnect();
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
      root.removeAttribute("data-header-black");
    };
  }, []);

  const buildGmailComposeUrl = (
    senderName: string,
    senderEmail: string,
    senderMsg: string
  ) => {
    const subject = `[Portfolio Inquiry] ${senderName || "New message"}`;
    const body = [
      senderName ? `From: ${senderName}` : "",
      senderEmail ? `Reply-To: ${senderEmail}` : "",
      "",
      senderMsg,
    ]
      .filter((line, idx) => idx === 2 || Boolean(line))
      .join("\n");
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setCopiedDraft(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const draftUrl = buildGmailComposeUrl(
      trimmedName,
      trimmedEmail,
      trimmedMessage
    );
    setGmailDraftUrl(draftUrl);

    const web3FormsKey = (process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "").trim();
    const customEndpoint = (
      process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || ""
    ).trim();

    // If no static form backend key is configured yet, dispatch cleanly via Gmail Web Compose
    // (avoids DNS-blocked FormSubmit/Formspree hosts and broken desktop mailto clients).
    if (!web3FormsKey && !customEndpoint) {
      window.open(draftUrl, "_blank", "noopener,noreferrer");
      setStatus("gmail");
      toast.info("Gmail draft ready", {
        description: `Pre-filled email to ${PROFILE.email} opened in a new tab.`,
        duration: 5500,
        action: {
          label: "Open Gmail",
          onClick: () => window.open(draftUrl, "_blank", "noopener,noreferrer"),
        },
      });
      return;
    }

    setStatus("sending");
    const toastId = toast.loading("Sending message...", {
      description: `Delivering your note to ${PROFILE.email}`,
    });

    try {
      if (web3FormsKey) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            subject: `[ASWIN VISHAL PORTFOLIO] Inquiry from ${trimmedName}`,
            from_name: "Aswin Vishal Portfolio",
          }),
        });
        const contentType = res.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          const json = (await res.json().catch(() => ({}))) as {
            success?: boolean;
            message?: string;
          };
          if (!res.ok || !json.success) {
            throw new Error(
              json.message ||
                "Direct delivery failed. Send via Gmail compose instead."
            );
          }
        } else if (!res.ok) {
          throw new Error(
            "Direct delivery failed. Send via Gmail compose instead."
          );
        }
      } else {
        const res = await fetch(customEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });
        if (!res.ok) {
          throw new Error(
            "Direct delivery failed. Send via Gmail compose instead."
          );
        }
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
      toast.success("Message sent", {
        id: toastId,
        description: `Delivered to ${PROFILE.email} — usually replies within 24 hours.`,
        duration: 5500,
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Direct delivery failed. Send via Gmail compose instead.";
      setStatus("error");
      setErrorMsg(msg);
      toast.error("Delivery interrupted", {
        id: toastId,
        description: msg,
        duration: 7500,
        action: {
          label: "Send via Gmail",
          onClick: () => window.open(draftUrl, "_blank", "noopener,noreferrer"),
        },
      });
    }
  };

  return (
    <div className="about-view-root w-full bg-[var(--kurohi-bg)] text-[var(--kurohi-text)]">
      {/* Primary About Section: Borderless Japanese Neo-Traditional AV Logo + Bio */}
      <section className="about-panel" aria-label="About Aswin Vishal A">
        <div
          className="about-panel__logo-wrap about-panel__crest relative"
          title="Aswin Vishal A"
        >
          {!crestLoaded && (
            <Skeleton
              variant="circle"
              className="pointer-events-none absolute inset-[6%] z-[1]"
            />
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={crestDarkRef}
            src="/kurohi/aswin-logo-dark.webp"
            alt="Aswin Vishal A Japanese Neo-Traditional AV Logo"
            onLoad={() => setCrestLoaded(true)}
            onError={() => setCrestLoaded(true)}
            className={`about-crest__img about-crest__img--dark transition-opacity duration-300 ${
              crestLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={crestLightRef}
            src="/kurohi/aswin-logo-light.webp"
            alt="Aswin Vishal A Japanese Neo-Traditional AV Logo"
            onLoad={() => setCrestLoaded(true)}
            onError={() => setCrestLoaded(true)}
            className={`about-crest__img about-crest__img--light transition-opacity duration-300 ${
              crestLoaded ? "opacity-100" : "opacity-0"
            }`}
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
      <section
        data-scroll-reveal=""
        className="w-full bg-[var(--kurohi-bg-elevated)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-14 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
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
        data-scroll-reveal=""
        className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 pt-14 md:pt-20"
        aria-label="Experience and education"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl uppercase leading-none text-[var(--kurohi-text)] mb-6 md:mb-8">
          Experience
        </h2>

        <div className="bg-[var(--kurohi-bg-elevated)] p-5 sm:p-7 md:p-10 space-y-5 md:space-y-6">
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
        data-scroll-reveal=""
        className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 pt-14 md:pt-20"
        aria-label="Live GitHub contribution activity"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl uppercase leading-none text-[var(--kurohi-text)] mb-6 md:mb-8">
          GitHub Activity
        </h2>
        <div className="bg-[var(--kurohi-bg-elevated)] p-5 sm:p-7 md:p-10">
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
        className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 pt-14 md:pt-20"
        aria-label="Technical skills"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl uppercase leading-none text-[var(--kurohi-text)] mb-6 md:mb-8">
          Technical Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {PROFILE.skillGroups.map((group, gIdx) => (
            <div
              key={group.label}
              data-scroll-reveal=""
              style={{ ["--reveal-delay" as string]: `${(gIdx % 3) * 60}ms` }}
              className="p-5 sm:p-6 bg-[var(--kurohi-bg-elevated)] space-y-2.5"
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

      {/* Direct Contact Form (Left) + Full-Viewport Navbar-Anchored 3D Lanyard (Right) — Kurohi Obsidian Dark Band */}
      <section
        ref={contactRef}
        id="contact"
        aria-label="Get in touch"
        className="w-full bg-[#0d090a] text-[#f0e9e9] mt-14 md:mt-20 pt-14 pb-10 md:py-24 px-4 sm:px-6 md:px-10"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 items-stretch">
          {/* Left: Get in Touch Form */}
          <div
            data-scroll-reveal=""
            className="lg:col-span-7 bg-[#140f11] border border-[#24191c] p-6 sm:p-8 md:p-11 flex flex-col justify-center"
          >
            <div className="space-y-3 mb-8">
              <h2 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl uppercase leading-none text-[#f0e9e9]">
                Get in touch
              </h2>
              <p className="text-base text-[#a39598] max-w-lg leading-relaxed">
                Hiring for Systems, Full-Stack, AI Agent, or Mobile Engineering
                roles — or collaborating on open-source tooling? Write directly
                below.
              </p>
            </div>

            {status === "sent" ? (
              <div className="p-8 bg-[#0c090a] border border-[#2e2024] text-[#f0e9e9] space-y-4">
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
                  className="px-6 py-2.5 bg-[#ff2414] text-[#faf5f5] text-sm font-semibold hover:bg-[#ff4533] transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : status === "gmail" ? (
              <div className="p-8 bg-[#0c090a] border border-[#2e2024] text-[#f0e9e9] space-y-4">
                <h3 className="font-[family-name:var(--font-anton)] text-3xl uppercase">
                  Gmail draft ready
                </h3>
                <p className="text-base text-[#a39598]">
                  Your pre-filled message to{" "}
                  <span className="text-[#f0e9e9] font-semibold">
                    {PROFILE.email}
                  </span>{" "}
                  was opened in Gmail. If a popup blocker caught it, use the
                  button below.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={gmailDraftUrl}
                    target="_blank" rel="noopener noreferrer"
                    data-click-bounce=""
                    className="px-6 py-2.5 bg-[#ff2414] text-[#faf5f5] text-sm font-semibold hover:bg-[#ff4533] transition-colors"
                  >
                    Open Gmail compose
                  </a>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(
                          `To: ${PROFILE.email}\nFrom: ${name} <${email}>\n\n${message}`
                        );
                        setCopiedDraft(true);
                        toast.success("Message copied", {
                          description: `Email and message copied to clipboard.`,
                        });
                      } catch {
                        // ignore clipboard errors
                      }
                    }}
                    data-click-bounce=""
                    className="px-5 py-2.5 border border-[#2e2024] text-[#f0e9e9] text-sm font-semibold hover:border-[#ff4533] transition-colors"
                  >
                    {copiedDraft ? "Copied!" : "Copy message"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="px-4 py-2.5 text-sm font-medium text-[#a39598] hover:text-[#f0e9e9] transition-colors"
                  >
                    Write another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#f0e9e9]"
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
                      className="w-full px-4 py-3 border border-[#2e2024] bg-[#0c090a] text-base text-[#f0e9e9] placeholder:text-[#7f6e72] focus:border-[#ff2414] focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#f0e9e9]"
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
                      className="w-full px-4 py-3 border border-[#2e2024] bg-[#0c090a] text-base text-[#f0e9e9] placeholder:text-[#7f6e72] focus:border-[#ff2414] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#f0e9e9]"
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
                    className="w-full px-4 py-3 border border-[#2e2024] bg-[#0c090a] text-base text-[#f0e9e9] placeholder:text-[#7f6e72] focus:border-[#ff2414] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {status === "error" && (
                  <p className="text-sm text-[#ff4533] font-semibold">
                    {errorMsg}{" "}
                    <a
                      href={
                        gmailDraftUrl ||
                        buildGmailComposeUrl(name, email, message)
                      }
                      target="_blank" rel="noopener noreferrer"
                      className="underline text-[#f0e9e9] hover:text-[#ff8c42]"
                    >
                      Send via Gmail
                    </a>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  data-click-bounce=""
                  className="px-8 py-3.5 bg-[#ff2414] text-[#faf5f5] font-semibold text-sm tracking-wide hover:bg-[#ff4533] transition-colors disabled:opacity-50"
                >
                  {status === "sending" ? "Sending..." : "Send message"}
                </button>
              </form>
            )}

            <div className="mt-7 pt-5 border-t border-[#24191c] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#7f6e72]">
              <Link href="/contact/" className="hover:text-[#f0e9e9] transition-colors">
                Direct Contact Details
              </Link>
              <Link href="/privacy/" className="hover:text-[#f0e9e9] transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>

          {/* Right: Spatial lane aligned with fixed full-viewport Lanyard on desktop; inline flush Lanyard on mobile */}
          <div
            ref={laneRef}
            className="lg:col-span-5 relative bg-transparent -mt-px lg:mt-0 h-[470px] sm:h-[510px] lg:h-auto lg:min-h-[600px] flex flex-col"
          >
            {lanyardDropped && !lanyardReady && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-start pt-2"
              >
                <Skeleton className="w-7 h-20 rounded-none opacity-80" />
                <div className="w-[218px] h-[306px] mt-1 p-3.5 rounded-[14px] border border-[#24191c] bg-[#140f11]/85 flex flex-col items-center gap-3">
                  <Skeleton variant="pill" className="w-12 h-2.5" />
                  <Skeleton className="w-full flex-1 rounded-[8px]" />
                </div>
              </div>
            )}
            {!isDesktop && lanyardMounted && (
              <div className="relative flex-1 w-full h-full">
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
                  size={0.5}
                  strapLength={0.14}
                  strapWidth={0.62}
                  gravity={0.95}
                  damping={0.54}
                  elasticity={0.48}
                  breeze={0.42}
                  interactive={true}
                  intro={true}
                  dropped={lanyardDropped}
                  onReady={() => setLanyardReady(true)}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Desktop Full-Viewport Lanyard Overlay anchored flush beneath navbar — zero clip on drag */}
      {isDesktop && lanyardMounted && (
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
            onReady={() => setLanyardReady(true)}
          />
        </div>
      )}
    </div>
  );
}
