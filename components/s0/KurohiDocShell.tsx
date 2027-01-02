"use client";

import React, { useCallback, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { S0ThemeName } from "@/data/portfolio";
import { applyS0Theme } from "@/hooks/useS0Engine";
import { Classic } from "@/components/ui/classic";
import CircularThemeProvider, {
  useCircularTheme,
} from "@/components/ui/CircularThemeProvider";
import { SerpentCursor } from "@/components/ui/SerpentCursor";

const THEME_STORAGE_KEY = "kurohi-portfolio-theme";
const THEME_CHANGE_EVENT = "kurohi-theme-change";

function subscribeTheme(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

function getThemeSnapshot(): S0ThemeName {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "Light"
      ? "Light"
      : "Dark";
  } catch {
    return "Dark";
  }
}

function getServerThemeSnapshot(): S0ThemeName {
  return "Dark";
}

function DocThemeToggle({ isDark }: { isDark: boolean }) {
  const { triggerTransition } = useCircularTheme();
  return (
    <Classic
      toggled={isDark}
      duration={500}
      className="theme-toggle"
      onClick={(e) => triggerTransition(e.currentTarget)}
      aria-label={
        isDark
          ? "Switch to Kurohi Washi Light theme"
          : "Switch to Kurohi Obsidian Dark theme"
      }
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      data-click-bounce=""
    />
  );
}

interface KurohiDocShellProps {
  activePath: "contact" | "privacy";
  children: React.ReactNode;
}

export function KurohiDocShell({ activePath, children }: KurohiDocShellProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const isDark = theme === "Dark";

  useEffect(() => {
    applyS0Theme(theme);
  }, [theme]);

  const handleThemeChange = useCallback((nextMode: "light" | "dark") => {
    const next: S0ThemeName = nextMode === "dark" ? "Dark" : "Light";
    applyS0Theme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  return (
    <CircularThemeProvider
      theme={isDark ? "dark" : "light"}
      duration={650}
      easing="cubic-bezier(0.22, 1, 0.36, 1)"
      blurPx={14}
      onThemeChange={handleThemeChange}
    >
      <div className="min-h-[100dvh] w-full bg-[var(--kurohi-bg)] text-[var(--kurohi-text)] flex flex-col">
        <header className="w-full border-b border-[var(--kurohi-border)] px-4 sm:px-6 md:px-10 h-14 flex items-center justify-between shrink-0">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 group"
            aria-label="Aswin Vishal A — Return Home"
          >
            <span className="logo-mark !w-8 !h-8 sm:!w-9 sm:!h-9">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/kurohi/aswin-logo-dark.webp"
                alt="Aswin Vishal A Logo"
                className="logo-mark__img logo-mark__img--dark"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/kurohi/aswin-logo-light.webp"
                alt="Aswin Vishal A Logo"
                className="logo-mark__img logo-mark__img--light"
              />
            </span>
            <span className="hidden sm:inline font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[var(--kurohi-text-muted)] group-hover:text-[var(--kurohi-blood)] transition-colors">
              @aswin402
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-3.5 sm:gap-5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider"
          >
            <Link
              href="/"
              className="text-[var(--kurohi-text-muted)] hover:text-[var(--kurohi-blood)] transition-colors"
            >
              Work
            </Link>
            <Link
              href="/lab/"
              className="text-[var(--kurohi-text-muted)] hover:text-[var(--kurohi-blood)] transition-colors"
            >
              Lab
            </Link>
            <Link
              href="/about/"
              className="text-[var(--kurohi-text-muted)] hover:text-[var(--kurohi-blood)] transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact/"
              aria-current={activePath === "contact" ? "page" : undefined}
              className={
                activePath === "contact"
                  ? "text-[var(--kurohi-blood)]"
                  : "text-[var(--kurohi-text-muted)] hover:text-[var(--kurohi-blood)] transition-colors"
              }
            >
              Contact
            </Link>
            <DocThemeToggle isDark={isDark} />
          </nav>
        </header>

        <main className="kurohi-doc-main flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 md:px-10 py-12 md:py-16">
          {children}
        </main>

        <footer className="w-full border-t border-[var(--kurohi-border)] px-5 sm:px-8 md:px-10 py-6 text-xs text-[var(--kurohi-text-muted)]">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <span>Aswin Vishal A (@aswin402) · India</span>
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
              <Link href="/" className="hover:text-[var(--kurohi-blood)] transition-colors">
                Portfolio
              </Link>
              <Link href="/about/" className="hover:text-[var(--kurohi-blood)] transition-colors">
                About
              </Link>
              <Link href="/contact/" className="hover:text-[var(--kurohi-blood)] transition-colors">
                Contact
              </Link>
              <Link href="/privacy/" className="hover:text-[var(--kurohi-blood)] transition-colors">
                Privacy Policy
              </Link>
            </nav>
          </div>
        </footer>

        <SerpentCursor />
      </div>
    </CircularThemeProvider>
  );
}
