"use client";

import React, {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { S0ThemeName } from "@/data/portfolio";
import { applyS0Theme } from "@/hooks/useS0Engine";
import { Classic } from "@/components/ui/classic";
import CircularThemeProvider, {
  useCircularTheme,
} from "@/components/ui/CircularThemeProvider";
import { SerpentCursor } from "@/components/ui/SerpentCursor";
import { SkeletonImage } from "@/components/ui/skeleton";
import { getOfflineAssetUrl } from "@/lib/offlineAssets";

const FlappyCraneGame = dynamic(
  () =>
    import("@/components/ui/FlappyCraneGame").then((m) => m.FlappyCraneGame),
  { ssr: false }
);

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

export type StatusPageVariant = "404" | "402" | "offline";

interface StatusPageShellProps {
  variant: StatusPageVariant;
  onRetry?: () => void;
  onDismiss?: () => void;
}

const COPY: Record<
  StatusPageVariant,
  {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
    gameTag: string;
  }
> = {
  "404": {
    eyebrow: "PAGE NOT FOUND",
    title: "Lost Beyond the Torii Gate",
    description:
      "The route you followed drifted into the ink mist. Return to the portfolio — or guide the Tancho crane through the Torii pillars while you are here.",
    image: "/kurohi/error-404.webp",
    imageAlt:
      "Japanese Neo-Traditional vermilion Torii gate and calligraphic 404 illustration",
    primaryLabel: "Return Home",
    primaryHref: "/",
    secondaryLabel: "Explore Lab",
    secondaryHref: "/lab",
    gameTag: "404 · TANCHO FLIGHT",
  },
  "402": {
    eyebrow: "HTTP 402 · @ASWIN402",
    title: "Craft Reserved — Signature 402",
    description:
      "A bespoke HTTP 402 tribute minted for @aswin402. Every system here is open-source — reach out for engineering roles or launch Tancho Flight full-screen.",
    image: "/kurohi/error-402.webp",
    imageAlt:
      "Japanese Neo-Traditional antique gold Koban coin, Hanko seal, and calligraphic 402 emblem",
    primaryLabel: "Get in Touch",
    primaryHref: "/about#contact",
    secondaryLabel: "Back to Portfolio",
    secondaryHref: "/",
    gameTag: "402 · TANCHO FLIGHT",
  },
  offline: {
    eyebrow: "NETWORK DISCONNECTED",
    title: "Signal Lost in the Ink Mist",
    description:
      "Your connection dropped. While your network reconnects, take flight with the Red-Crowned Crane — it runs 100% locally offline in full screen.",
    image: "/kurohi/error-404.webp",
    imageAlt: "Japanese Neo-Traditional Torii gate in Sumi-e clouds",
    primaryLabel: "Retry Connection",
    primaryHref: "/",
    secondaryLabel: "Return Home",
    secondaryHref: "/",
    gameTag: "OFFLINE · TANCHO FLIGHT",
  },
};

function StatusThemeToggle({ isDark }: { isDark: boolean }) {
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

export function StatusPageShell({
  variant,
  onRetry,
  onDismiss,
}: StatusPageShellProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const [gameOpen, setGameOpen] = useState(false);
  const spec = COPY[variant];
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
        {/* Compact Kurohi Top Utility Bar */}
        <header className="w-full border-b border-[var(--kurohi-border)] px-4 sm:px-6 md:px-10 h-14 flex items-center justify-between shrink-0">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 group"
            aria-label="Aswin Vishal A — Return Home"
          >
            <span className="logo-mark !w-8 !h-8 sm:!w-9 sm:!h-9">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getOfflineAssetUrl("/kurohi/aswin-logo-dark.webp")}
                alt="AV Logo"
                className="logo-mark__img logo-mark__img--dark"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getOfflineAssetUrl("/kurohi/aswin-logo-light.webp")}
                alt="AV Logo"
                className="logo-mark__img logo-mark__img--light"
              />
            </span>
            <span className="hidden xs:inline sm:inline font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[var(--kurohi-text-muted)] group-hover:text-[var(--kurohi-blood)] transition-colors">
              @aswin402
            </span>
          </Link>

          <nav
            aria-label="Status page navigation"
            className="flex items-center gap-3.5 sm:gap-5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider"
          >
            <Link
              href="/"
              className="text-[var(--kurohi-text-muted)] hover:text-[var(--kurohi-blood)] transition-colors"
            >
              Work
            </Link>
            <Link
              href="/lab"
              className="text-[var(--kurohi-text-muted)] hover:text-[var(--kurohi-blood)] transition-colors"
            >
              Lab
            </Link>
            <Link
              href="/about"
              className="text-[var(--kurohi-text-muted)] hover:text-[var(--kurohi-blood)] transition-colors"
            >
              About
            </Link>
            <StatusThemeToggle isDark={isDark} />
          </nav>
        </header>

        {/* Centered Single-Column Japanese Neo-Traditional Composition — Viewport-Fit on All Screens */}
        <main className="kurohi-doc-main flex-1 w-full max-w-xl mx-auto px-5 sm:px-6 py-5 sm:py-8 flex flex-col items-center justify-center text-center">
          <div
            className="flex items-center justify-center mb-4 sm:mb-5 shrink-0"
            style={{
              width: "clamp(132px, 24dvh, 210px)",
              height: "clamp(132px, 24dvh, 210px)",
            }}
          >
            <SkeletonImage
              src={getOfflineAssetUrl(spec.image)}
              alt={spec.imageAlt}
              decoding="async"
              skeletonVariant="emblem"
              wrapperClassName="w-full h-full"
              className="w-full h-full object-contain block"
            />
          </div>

          <span className="inline-block font-[family-name:var(--font-mono)] text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[var(--kurohi-blood)] mb-2">
            {spec.eyebrow}
          </span>

          <h1
            className="font-[family-name:var(--font-anton)] uppercase leading-[0.94] text-[var(--kurohi-text)] mb-3"
            style={{ fontSize: "clamp(1.85rem, 4.6vw, 3.25rem)" }}
          >
            {spec.title}
          </h1>

          <p className="text-xs sm:text-sm md:text-[15px] text-[var(--kurohi-text-muted)] leading-relaxed max-w-md mb-6">
            {spec.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {variant === "offline" && onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                data-click-bounce=""
                className="px-5 py-2.5 bg-[var(--kurohi-blood)] text-[#faf5f5] text-xs font-semibold uppercase tracking-wider hover:bg-[var(--accent-hover-fill)] transition-colors"
              >
                {spec.primaryLabel}
              </button>
            ) : (
              <Link
                href={spec.primaryHref}
                data-click-bounce=""
                className="px-5 py-2.5 bg-[var(--kurohi-blood)] text-[#faf5f5] text-xs font-semibold uppercase tracking-wider hover:bg-[var(--accent-hover-fill)] transition-colors"
              >
                {spec.primaryLabel}
              </Link>
            )}

            {variant === "offline" && onDismiss ? (
              <button
                type="button"
                onClick={onDismiss}
                data-click-bounce=""
                className="px-4 py-2.5 border border-[var(--kurohi-border)] text-[var(--kurohi-text)] text-xs font-semibold uppercase tracking-wider hover:border-[var(--kurohi-blood)] hover:text-[var(--kurohi-blood)] transition-colors"
              >
                Dismiss
              </button>
            ) : (
              <Link
                href={spec.secondaryHref}
                data-click-bounce=""
                className="px-4 py-2.5 border border-[var(--kurohi-border)] text-[var(--kurohi-text)] text-xs font-semibold uppercase tracking-wider hover:border-[var(--kurohi-blood)] hover:text-[var(--kurohi-blood)] transition-colors"
              >
                {spec.secondaryLabel}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setGameOpen(true)}
              data-click-bounce=""
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--kurohi-blood)] text-[var(--kurohi-blood)] hover:bg-[var(--kurohi-blood)] hover:text-[#faf5f5] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Wanna Play a Game?</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </main>

        {/* Full-Screen Offline-Ready Tancho Flight Overlay */}
        {gameOpen && (
          <FlappyCraneGame
            fullScreen={true}
            statusTag={spec.gameTag}
            onExit={() => setGameOpen(false)}
          />
        )}

        <SerpentCursor />
      </div>
    </CircularThemeProvider>
  );
}
