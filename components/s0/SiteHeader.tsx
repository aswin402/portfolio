"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { PROFILE, S0ThemeName } from "@/data/portfolio";

export type NavTabId = "work" | "lab" | "about";

interface EmailCopyButtonProps {
  className?: string;
}

export function EmailCopyButton({ className = "" }: EmailCopyButtonProps) {
  const [copyCount, setCopyCount] = useState(0);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopyCount((c) => c + 1);
  };

  return (
    <button
      className={`email-copy ${className}`.trim()}
      onClick={handleCopy}
      type="button"
      data-click-burst=""
    >
      <span>{PROFILE.email}</span>
      {copyCount > 0 && (
        <span key={copyCount} className="copy-toast">
          Copied!
        </span>
      )}
    </button>
  );
}

function ThemeToggleIcon({ isDark }: { isDark: boolean }) {
  return isDark ? (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="theme-toggle__icon"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  ) : (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="theme-toggle__icon"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

interface SiteHeaderProps {
  activeTab: NavTabId;
  onTabChange: (tab: NavTabId) => void;
  caseOpen: boolean;
  theme: S0ThemeName;
  onToggleTheme: () => void;
}

const TABS: { id: NavTabId; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "about", label: "About" },
];

export function SiteHeader({
  activeTab,
  onTabChange,
  caseOpen,
  theme,
  onToggleTheme,
}: SiteHeaderProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLElement>(null);
  const btnRefs = useRef<Record<NavTabId, HTMLButtonElement | null>>({
    work: null,
    lab: null,
    about: null,
  });

  const isDark = theme === "Dark";

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const btn = btnRefs.current[activeTab];
      if (!btn || !navRef.current) return;
      if (btn.offsetWidth > 0) {
        setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    document.fonts?.ready.then(updateIndicator).catch(() => {});
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeTab, caseOpen]);

  const handleSelectTab = (tab: NavTabId) => {
    setInfoOpen(false);
    onTabChange(tab);
  };

  return (
    <>
      <header
        className={`site-header${infoOpen ? " site-header--info-open" : ""}`}
        aria-label="Main navigation"
      >
        {/* Left: Custom Borderless Japanese Neo-Traditional AV Logo + Location */}
        <div className="brand-area">
          <button
            type="button"
            className="logo-link"
            onClick={() => handleSelectTab("work")}
            aria-label="Aswin Vishal Home"
            data-click-burst=""
          >
            <span className="logo-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/kurohi/aswin-logo-dark.webp"
                alt="Aswin Vishal AV Logo"
                className="logo-mark__img logo-mark__img--dark"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/kurohi/aswin-logo-light.webp"
                alt="Aswin Vishal AV Logo"
                className="logo-mark__img logo-mark__img--light"
              />
            </span>
          </button>
          <span className="header-location" data-click-burst="">
            {PROFILE.location}
          </span>
        </div>

        {/* Center: Sliding Pill Indicator Tabs */}
        <nav className="tabs" aria-label="Portfolio sections" ref={navRef}>
          <span
            className="tabs-indicator"
            style={{
              translate: `${indicator.left}px -50%`,
              width: `${indicator.width}px`,
            }}
          />
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  btnRefs.current[tab.id] = el;
                }}
                type="button"
                aria-current={isActive ? "page" : undefined}
                {...(isActive
                  ? { "data-click-burst": "" }
                  : { "data-click-bounce": "" })}
                onClick={() => handleSelectTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Click-to-Copy Email + Socials + Kurohi Theme Switcher */}
        <div className="header-contact" aria-label="Contact links and theme">
          <EmailCopyButton />
          <a
            className="social-link social-link--github"
            href={PROFILE.github}
            target="_blank" rel="noopener noreferrer"
            aria-label="GitHub"
            data-click-bounce=""
          />
          <a
            className="social-link social-link--linkedin"
            href={PROFILE.linkedin}
            target="_blank" rel="noopener noreferrer"
            aria-label="LinkedIn"
            data-click-bounce=""
          />
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={
              isDark
                ? "Switch to Kurohi Washi light theme"
                : "Switch to Kurohi Obsidian dark theme"
            }
            title={isDark ? "Switch to Washi Light" : "Switch to Obsidian Dark"}
            data-click-bounce=""
          >
            <ThemeToggleIcon isDark={isDark} />
            <span className="theme-toggle__label">
              {isDark ? "Washi" : "Obsidian"}
            </span>
          </button>
        </div>

        {/* Mobile info drawer trigger */}
        <button
          className="header-info-toggle"
          type="button"
          aria-expanded={infoOpen}
          aria-label={infoOpen ? "Close contact info" : "Show contact info"}
          onClick={() => setInfoOpen((prev) => !prev)}
          data-click-bounce=""
        >
          <span className="header-info-toggle__i" aria-hidden="true">
            <span className="header-info-toggle__i-dot" />
            <span className="header-info-toggle__i-stem" />
          </span>
        </button>

        {/* Mobile info drawer */}
        <div className="header-info-panel" aria-hidden={!infoOpen}>
          <div className="header-info-panel__inner">
            <div className="flex items-center justify-between gap-4">
              <EmailCopyButton />
              <div className="flex items-center gap-3">
                <a
                  className="social-link social-link--github"
                  href={PROFILE.github}
                  target="_blank" rel="noopener noreferrer"
                  aria-label="GitHub"
                  tabIndex={infoOpen ? 0 : -1}
                  data-click-bounce=""
                />
                <a
                  className="social-link social-link--linkedin"
                  href={PROFILE.linkedin}
                  target="_blank" rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  tabIndex={infoOpen ? 0 : -1}
                  data-click-bounce=""
                />
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-[var(--kurohi-text-muted)]">
                {PROFILE.location}
              </span>
              <button
                type="button"
                className="theme-toggle"
                onClick={onToggleTheme}
                tabIndex={infoOpen ? 0 : -1}
                aria-label={
                  isDark
                    ? "Switch to Kurohi Washi light theme"
                    : "Switch to Kurohi Obsidian dark theme"
                }
                data-click-bounce=""
              >
                <ThemeToggleIcon isDark={isDark} />
                <span className="theme-toggle__label">
                  {isDark ? "Washi Light" : "Obsidian Dark"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <button
        className={`header-info-scrim${infoOpen ? " header-info-scrim--on" : ""}`}
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setInfoOpen(false)}
      />
    </>
  );
}
