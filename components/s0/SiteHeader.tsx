"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import { PROFILE, S0ThemeName } from "@/data/portfolio";
import { Classic } from "@/components/ui/classic";
import { useCircularTheme } from "@/components/ui/CircularThemeProvider";

export type NavTabId = "work" | "lab" | "about";

interface EmailCopyButtonProps {
  className?: string;
}

async function copyEmailAndNotify() {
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

  toast.success("Email copied", {
    description: PROFILE.email,
    duration: 4200,
    action: {
      label: "Open Gmail",
      onClick: () =>
        window.open(
          `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            PROFILE.email
          )}`,
          "_blank",
          "noopener,noreferrer"
        ),
    },
  });
}

export function EmailCopyButton({ className = "" }: EmailCopyButtonProps) {
  const [copyCount, setCopyCount] = useState(0);

  const handleCopy = async () => {
    await copyEmailAndNotify();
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

export function GmailCopyIconButton({ className = "" }: EmailCopyButtonProps) {
  return (
    <button
      type="button"
      onClick={() => void copyEmailAndNotify()}
      className={`social-link social-link--gmail ${className}`.trim()}
      aria-label={`Copy Gmail address (${PROFILE.email})`}
      title={PROFILE.email}
      data-click-bounce=""
    />
  );
}

interface SiteHeaderProps {
  activeTab: NavTabId;
  onTabChange: (tab: NavTabId) => void;
  caseOpen: boolean;
  theme: S0ThemeName;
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
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const tabsRef = useRef<HTMLElement>(null);
  const btnRefs = useRef<Partial<Record<NavTabId, HTMLButtonElement | null>>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });
  const { triggerTransition } = useCircularTheme();
  const isDark = theme === "Dark";

  useLayoutEffect(() => {
    const syncIndicator = () => {
      const activeBtn = btnRefs.current[activeTab];
      const nav = tabsRef.current;
      if (!activeBtn || !nav) return;
      const btnRect = activeBtn.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      if (btnRect.width === 0) return;
      setIndicator({
        left: btnRect.left - navRect.left,
        width: btnRect.width,
      });
    };

    syncIndicator();
    const ro = new ResizeObserver(syncIndicator);
    if (tabsRef.current) ro.observe(tabsRef.current);
    window.addEventListener("resize", syncIndicator);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncIndicator);
    };
  }, [activeTab]);

  const handleSelectTab = (tab: NavTabId) => {
    setMenuOpen(false);
    onTabChange(tab);
  };

  return (
    <>
      <header
        className={`site-header${menuOpen ? " site-header--info-open" : ""}`}
        aria-hidden={caseOpen}
      >
        {/* Left: Custom Japanese Neo-Traditional AV Brand Logo + Location */}
        <div className="brand-area">
          <button
            className="logo-link"
            type="button"
            aria-label={`${PROFILE.brand} — back to Work`}
            onClick={() => handleSelectTab("work")}
            data-click-burst=""
          >
            <span className="logo-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/kurohi/aswin-logo-dark.webp"
                alt="Aswin Vishal A Japanese Neo-Traditional AV Logo"
                className="logo-mark__img logo-mark__img--dark"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/kurohi/aswin-logo-light.webp"
                alt="Aswin Vishal A Japanese Neo-Traditional AV Logo"
                className="logo-mark__img logo-mark__img--light"
              />
            </span>
          </button>
          <span className="header-location" aria-label={`Based in ${PROFILE.location}`}>
            {PROFILE.location}
          </span>
        </div>

        {/* Center: Desktop Animated Sliding-Pill Navigation */}
        <nav className="tabs" aria-label="Primary navigation" ref={tabsRef}>
          <span
            className="tabs-indicator"
            aria-hidden="true"
            style={{
              width: indicator.width ? `${indicator.width}px` : undefined,
              transform: `translateX(${indicator.left}px)`,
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
                onClick={() => handleSelectTab(tab.id)}
                data-click-bounce=""
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Right (Desktop): Gmail + GitHub + LinkedIn Icons + Classic Circular Blur Theme Toggle */}
        <div className="header-contact">
          <GmailCopyIconButton />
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
          <Classic
            toggled={isDark}
            duration={500}
            className="theme-toggle"
            onClick={(e) => triggerTransition(e.currentTarget)}
            aria-label={
              isDark
                ? "Switch to Kurohi Washi light theme"
                : "Switch to Kurohi Obsidian dark theme"
            }
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            data-click-bounce=""
          />
        </div>

        {/* Right (Mobile <= 760px): Gmail + GitHub + LinkedIn + Theme Toggle outside + 3-Bar Menu Button */}
        <div className="header-mobile-actions">
          <GmailCopyIconButton />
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
          <Classic
            toggled={isDark}
            duration={500}
            className="theme-toggle"
            onClick={(e) => triggerTransition(e.currentTarget)}
            aria-label={
              isDark
                ? "Switch to Kurohi Washi light theme"
                : "Switch to Kurohi Obsidian dark theme"
            }
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            data-click-bounce=""
          />
          <button
            className="header-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            data-click-bounce=""
          >
            <span className="header-menu-toggle__bar header-menu-toggle__bar--1" aria-hidden="true" />
            <span className="header-menu-toggle__bar header-menu-toggle__bar--2" aria-hidden="true" />
            <span className="header-menu-toggle__bar header-menu-toggle__bar--3" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Slide-Down Navigation Drawer (Work / Lab / About + Email) */}
        <div className="header-info-panel" aria-hidden={!menuOpen}>
          <div className="header-info-panel__inner">
            <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={`mobile-${tab.id}`}
                    type="button"
                    className={`mobile-drawer-nav__btn${
                      isActive ? " mobile-drawer-nav__btn--active" : ""
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => handleSelectTab(tab.id)}
                    data-click-bounce=""
                  >
                    <span>{tab.label}</span>
                    <span className="mobile-drawer-nav__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                );
              })}
            </nav>
            <div className="mobile-drawer-meta">
              <EmailCopyButton />
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--kurohi-text-muted)]">
                {PROFILE.location}
              </span>
            </div>
          </div>
        </div>
      </header>

      <button
        className={`header-info-scrim${menuOpen ? " header-info-scrim--on" : ""}`}
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />
    </>
  );
}
