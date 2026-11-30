"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";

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

interface SiteHeaderProps {
  activeTab: NavTabId;
  onTabChange: (tab: NavTabId) => void;
  caseOpen: boolean;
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
}: SiteHeaderProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLElement>(null);
  const btnRefs = useRef<Record<NavTabId, HTMLButtonElement | null>>({
    work: null,
    lab: null,
    about: null,
  });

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
        {/* Left: Brand Mark + Location */}
        <div className="brand-area">
          <button
            type="button"
            className="logo-link"
            onClick={() => handleSelectTab("work")}
            aria-label="Aswin Vishal Home"
            data-click-burst=""
          >
            <span className="logo" aria-hidden="true" />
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

        {/* Right: Click-to-Copy Email + Socials */}
        <div className="header-contact" aria-label="Contact links">
          <EmailCopyButton />
          <a
            className="social-link social-link--github"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            data-click-bounce=""
          />
          <a
            className="social-link social-link--linkedin"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            data-click-bounce=""
          />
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
              <div className="flex items-center gap-4">
                <a
                  className="social-link social-link--github"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  tabIndex={infoOpen ? 0 : -1}
                  data-click-bounce=""
                />
                <a
                  className="social-link social-link--linkedin"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  tabIndex={infoOpen ? 0 : -1}
                  data-click-bounce=""
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs uppercase font-semibold tracking-wider text-neutral-500">
              <span>{PROFILE.location}</span>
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
