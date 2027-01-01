"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { S0_THEMES, S0ThemeName } from "@/data/portfolio";

export function applyS0Theme(themeName: S0ThemeName) {
  if (typeof document === "undefined") return;
  const theme = S0_THEMES[themeName];
  const root = document.documentElement;
  root.dataset.theme = themeName.toLowerCase();
  root.classList.toggle("dark", themeName === "Dark");
  root.style.colorScheme = themeName === "Dark" ? "dark" : "light";

  root.style.setProperty("--kurohi-bg", theme.bg);
  root.style.setProperty("--kurohi-bg-elevated", theme.bgElevated);
  root.style.setProperty("--kurohi-bg-surface", theme.bgSurface);
  root.style.setProperty("--kurohi-text", theme.text);
  root.style.setProperty("--kurohi-text-muted", theme.textMuted);
  root.style.setProperty("--kurohi-comment", theme.comment);
  root.style.setProperty("--kurohi-border", theme.dividerColor);
  root.style.setProperty("--kurohi-selection", theme.selection);
  root.style.setProperty("--kurohi-blood", theme.accent);
  root.style.setProperty("--kurohi-crimson", theme.accentCrimson);
  root.style.setProperty("--kurohi-ember", theme.accentEmber);
  root.style.setProperty("--kurohi-gold", theme.accentGold);
  root.style.setProperty("--kurohi-mint", theme.accentMint);
  root.style.setProperty("--kurohi-cyan", theme.accentCyan);
  root.style.setProperty("--kurohi-violet", theme.accentViolet);

  root.style.setProperty("--background", theme.bg);
  root.style.setProperty("--foreground", theme.text);
  root.style.setProperty("--card", theme.bgElevated);
  root.style.setProperty("--card-foreground", theme.text);
  root.style.setProperty("--border", theme.dividerColor);
  root.style.setProperty("--input", theme.dividerColor);

  root.style.setProperty("--theme-accent", theme.accent);
  root.style.setProperty("--theme-reveal-accent", theme.accent);
  root.style.setProperty("--accent-hover-fill", theme.accentHoverFill);
  root.style.setProperty("--active-tab-bg", theme.activeTabBg);
  root.style.setProperty("--active-tab-border", theme.activeTabBorder);
  root.style.setProperty("--active-tab-ink", theme.activeTabInk);
  root.style.setProperty("--case-divider-line", theme.caseDividerLine);
  root.style.setProperty("--case-frame-line", theme.caseFrameLine);
  root.style.setProperty("--divider-color", theme.dividerColor);
  root.style.setProperty("--footer-active-tab-bg", theme.footerActiveTabBg);
  root.style.setProperty(
    "--footer-active-tab-border",
    theme.footerActiveTabBorder
  );
  root.style.setProperty("--footer-active-tab-ink", theme.footerActiveTabInk);
  root.style.setProperty("--footer-bg", theme.footerBg);
  root.style.setProperty("--footer-header-bg", theme.footerHeaderBg);
  root.style.setProperty("--footer-header-hover", theme.footerHeaderHover);
  root.style.setProperty("--footer-header-ink", theme.footerHeaderInk);
  root.style.setProperty("--footer-hover", theme.footerHover);
  root.style.setProperty("--footer-ink", theme.footerInk);
  root.style.setProperty("--header-hover-ink", theme.headerHover);
  root.style.setProperty("--header-ink", theme.headerInk);
  root.style.setProperty("--hero-text-color", theme.heroText);
}

/**
 * Exact s0animation global click-bounce + 8-ray directional spark burst engine.
 */
export function useClickBurst() {
  useEffect(() => {
    const RAY_COUNT = 8;
    const REF_RADIUS = 128;
    const clamp = (min: number, v: number, max: number) =>
      Math.min(max, Math.max(min, v));

    const onPointerDown = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-click-burst], [data-click-bounce]"
      );
      if (!target) return;

      const hasBurst = target.hasAttribute("data-click-burst");
      target.classList.remove("is-clicked");

      const rect = target.getBoundingClientRect();
      const maxDim = Math.max(rect.width, rect.height, 1);
      const scale = clamp(0.9, 1 - 8 / maxDim, 0.97).toFixed(3);
      target.style.setProperty("--bounce-scale", scale);
      target.closest<HTMLElement>(".tabs")?.style.setProperty("--bounce-scale", scale);

      // Force reflow so rapid re-clicks replay bounce cleanly
      void target.offsetWidth;
      target.classList.add("is-clicked");

      const onEnd = (ev: AnimationEvent) => {
        if (
          ev.animationName === "click-bounce" ||
          ev.animationName === "click-bounce-scale"
        ) {
          target.removeEventListener("animationend", onEnd);
          target.classList.remove("is-clicked");
        }
      };
      target.addEventListener("animationend", onEnd);

      if (!hasBurst) return;

      const factor = clamp(
        0.55,
        Math.hypot(rect.width, rect.height) / 2 / REF_RADIUS,
        1
      );
      const travel = 14 * factor;
      const rayLen = 7 * factor;
      const rayWidth = Math.max(1.5, 2 * factor);

      const container = document.createElement("span");
      container.className = "click-burst";
      container.style.left = `${rect.left + rect.width / 2}px`;
      container.style.top = `${rect.top + rect.height / 2}px`;

      const halfW = rect.width / 2;
      const halfH = rect.height / 2;
      const pad = 6 * factor + rayLen / 2;

      for (let i = 0; i < RAY_COUNT; i++) {
        const angleDeg = (360 / RAY_COUNT) * i;
        const rad = (angleDeg * Math.PI) / 180;
        const sinA = Math.sin(rad);
        const cosA = -Math.cos(rad);
        const dx = Math.abs(sinA) > 1e-6 ? halfW / Math.abs(sinA) : Infinity;
        const dy = Math.abs(cosA) > 1e-6 ? halfH / Math.abs(cosA) : Infinity;
        const dist = Math.min(dx, dy) + pad;

        const ray = document.createElement("i");
        ray.style.width = `${rayWidth.toFixed(2)}px`;
        ray.style.height = `${rayLen.toFixed(2)}px`;
        ray.style.margin = `${(-rayLen / 2).toFixed(2)}px ${(-rayWidth / 2).toFixed(2)}px`;
        ray.style.setProperty("--a", `${angleDeg}deg`);
        ray.style.setProperty("--x0", `${(sinA * dist).toFixed(1)}px`);
        ray.style.setProperty("--y0", `${(cosA * dist).toFixed(1)}px`);
        ray.style.setProperty("--x1", `${(sinA * (dist + travel)).toFixed(1)}px`);
        ray.style.setProperty("--y1", `${(cosA * (dist + travel)).toFixed(1)}px`);
        container.appendChild(ray);
      }

      document.body.appendChild(container);
      container.addEventListener("animationend", () => container.remove(), {
        once: true,
      });
      window.setTimeout(() => container.remove(), 900);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);
}

/**
 * Desktop Lenis smooth scroll with automatic coarse-pointer / reduced-motion bypass.
 */
export function useLenisScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(max-width: 760px)").matches ||
      window.matchMedia("(hover: none) and (pointer: coarse)").matches
    ) {
      return;
    }

    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      anchors: true,
      naiveDimensions: true,
      touchMultiplier: 1.35,
      wheelMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    let activeUntil = performance.now() + 450;

    const raf = (time: number) => {
      rafId = 0;
      if (document.hidden) return;
      lenis.raf(time);
      if (lenis.isScrolling || time < activeUntil) {
        rafId = requestAnimationFrame(raf);
      }
    };

    const wakeLenis = () => {
      if (document.hidden) return;
      activeUntil = performance.now() + 500;
      if (!rafId) {
        rafId = requestAnimationFrame(raf);
      }
    };

    // Ensure programmatic lenis.scrollTo(...) calls also wake the demand-driven loop
    const origScrollTo = lenis.scrollTo.bind(lenis);
    lenis.scrollTo = ((...args: Parameters<Lenis["scrollTo"]>) => {
      wakeLenis();
      return origScrollTo(...args);
    }) as Lenis["scrollTo"];

    const bodyResizeObserver = new ResizeObserver(() => {
      lenis.resize();
      wakeLenis();
    });
    bodyResizeObserver.observe(document.body);

    const onVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener("wheel", wakeLenis, { passive: true });
    window.addEventListener("scroll", wakeLenis, { passive: true });
    window.addEventListener("keydown", wakeLenis, { passive: true });
    window.addEventListener("pointerdown", wakeLenis, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      bodyResizeObserver.disconnect();
      window.removeEventListener("wheel", wakeLenis);
      window.removeEventListener("scroll", wakeLenis);
      window.removeEventListener("keydown", wakeLenis);
      window.removeEventListener("pointerdown", wakeLenis);
      document.removeEventListener("visibilitychange", onVisibility);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}

/**
 * Measures fixed header height into --header-height.
 */
export function useHeaderHeightMeasure() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!header) return;

    const measure = () => {
      if (getComputedStyle(header).display === "none") return;
      const h = Math.ceil(header.getBoundingClientRect().height);
      const effective = h - 2;
      if (effective > 0) {
        document.documentElement.style.setProperty(
          "--header-height",
          `${effective}px`
        );
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(header);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
}

/**
 * Smoothly lerps normalized mouse coordinates into --hero-cursor-x / --hero-cursor-y.
 * Demand-driven: only runs rAF while pointer is moving near the Hero and stops at
 * 0 rAF/sec as soon as the lerp settles or the user scrolls past the Hero.
 */
export function useHeroCursor(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const hero = document.querySelector<HTMLElement>(".work-hero");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hero || !fine || reduced) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const tick = () => {
      rafId = 0;
      if (document.hidden || window.scrollY > window.innerHeight * 1.15) {
        return;
      }
      curX += (targetX - curX) * 0.075;
      curY += (targetY - curY) * 0.075;
      hero.style.setProperty("--hero-cursor-x", curX.toFixed(4));
      hero.style.setProperty("--hero-cursor-y", curY.toFixed(4));

      if (Math.abs(targetX - curX) > 0.0008 || Math.abs(targetY - curY) > 0.0008) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      if (window.scrollY > window.innerHeight * 1.15) return;
      targetX = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      hero.style.removeProperty("--hero-cursor-x");
      hero.style.removeProperty("--hero-cursor-y");
    };
  }, [active]);
}

const CONTOUR_SELECTOR =
  ".logo, .header-location, .tabs-indicator, .tabs button, .email-copy, .social-link, .theme-toggle";

/**
 * Drives live scroll progress variables:
 * - Contour split line across fixed header as dark footer rises (--fill-local-y)
 * - Hero fade / Explore pill progress (--hero-case-progress)
 * - Case stack dock background (--first-case-dock-progress)
 * - 3D flip-in triggers (.case-section--seen)
 */
export function useS0ScrollMetrics(enabled: boolean) {
  const dockScrollYRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.style.setProperty("--footer-header-progress", "0");
      root.style.setProperty("--footer-reveal-progress", "0");
      root.style.setProperty("--hero-case-progress", "1");
      root.style.setProperty("--first-case-dock-progress", "1");
      root.removeAttribute("data-footer-reveal");
      root.removeAttribute("data-header-black");
      root.removeAttribute("data-last-case-docked");
      document
        .querySelectorAll<HTMLElement>(CONTOUR_SELECTOR)
        .forEach((el) => el.style.removeProperty("--fill-local-y"));
      return;
    }

    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    let rafId = 0;
    let scheduled = false;
    let headerH = 68;

    const measureHeader = () => {
      const parsed = parseFloat(
        getComputedStyle(root).getPropertyValue("--header-height")
      );
      headerH = Number.isFinite(parsed) ? parsed : 68;
    };
    measureHeader();

    const update = () => {
      scheduled = false;
      const footerReveal = document.querySelector<HTMLElement>(".footer-reveal");
      const caseStack = document.querySelector<HTMLElement>(".case-stack");
      const allCases = document.querySelectorAll<HTMLElement>(".case-section");
      const firstCase = allCases[0] ?? null;
      const lastCase = allCases[allCases.length - 1] ?? null;

      const footerTop =
        footerReveal?.getBoundingClientRect().top ?? window.innerHeight;
      const stackTop =
        caseStack?.getBoundingClientRect().top ?? window.innerHeight;
      const lastTop =
        lastCase?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const firstFrameTop =
        firstCase?.querySelector(".case-frame")?.getBoundingClientRect().top ??
        Number.POSITIVE_INFINITY;

      const footerHeaderProgress =
        window.scrollY < headerH
          ? 0
          : Math.min(1, Math.max(0, 1 - footerTop / headerH));
      const footerRevealProgress = footerTop < window.innerHeight ? 1 : 0;
      const vh = window.innerHeight;
      const heroProgress = Math.min(
        1,
        Math.max(0, (vh - stackTop) / Math.max(1, vh - headerH))
      );

      const header = document.querySelector<HTMLElement>(".site-header");
      if (header) {
        const hRect = header.getBoundingClientRect();
        const splitY =
          hRect.top - 2 + (1 - footerHeaderProgress) * (hRect.height + 5);
        header.querySelectorAll<HTMLElement>(CONTOUR_SELECTOR).forEach((el) => {
          el.style.setProperty(
            "--fill-local-y",
            `${(splitY - el.getBoundingClientRect().top).toFixed(1)}px`
          );
        });
      }

      root.style.setProperty(
        "--footer-header-progress",
        footerHeaderProgress.toFixed(3)
      );
      root.style.setProperty(
        "--footer-reveal-progress",
        String(footerRevealProgress)
      );
      root.style.setProperty("--hero-case-progress", heroProgress.toFixed(3));
      root.toggleAttribute("data-footer-reveal", footerRevealProgress === 1);
      root.toggleAttribute("data-header-black", footerTop <= headerH * 0.55);
      root.toggleAttribute("data-scrolled", window.scrollY > 4);
      root.toggleAttribute("data-last-case-docked", lastTop <= headerH);

      const dockStart = headerH + 174;
      const dockEnd = headerH + 74;
      const rawDock = Math.min(
        1,
        Math.max(0, (dockStart - firstFrameTop) / (dockStart - dockEnd))
      );
      if (
        dockScrollYRef.current !== null &&
        window.scrollY < dockScrollYRef.current
      ) {
        dockScrollYRef.current = null;
      }
      if (rawDock >= 1 && dockScrollYRef.current === null) {
        dockScrollYRef.current = window.scrollY;
      }
      const dockProgress = dockScrollYRef.current !== null ? 1 : rawDock;
      root.style.setProperty(
        "--first-case-dock-progress",
        dockProgress.toFixed(3)
      );

      document.querySelectorAll<HTMLElement>(".case-section").forEach((sec) => {
        if (sec.classList.contains("case-section--open")) return;
        const rect = sec.getBoundingClientRect();
        const threshold = isMobile ? 0.94 : 0.62;
        if (rect.top < vh * threshold) {
          sec.classList.add("case-section--seen");
        } else if (!isMobile && footerRevealProgress !== 1) {
          sec.classList.remove("case-section--seen");
        }

        // Smooth sticky parallax depth + artwork drift for mobile & compact viewports
        const norm = Math.max(-1, Math.min(1, (rect.top - headerH) / Math.max(1, vh)));
        sec.style.setProperty("--card-parallax", `${(norm * 18).toFixed(1)}px`);
        const nextCard = sec.nextElementSibling as HTMLElement | null;
        if (
          isMobile &&
          nextCard &&
          nextCard.classList.contains("case-section")
        ) {
          const nextTop = nextCard.getBoundingClientRect().top;
          const overlap = Math.max(
            0,
            Math.min(1, 1 - (nextTop - headerH) / Math.max(1, vh * 0.65))
          );
          const scale = 1 - overlap * 0.045;
          sec.style.setProperty("--card-stack-scale", scale.toFixed(4));
          sec.style.setProperty(
            "--card-stack-dim",
            (overlap * 0.22).toFixed(3)
          );
        } else {
          sec.style.setProperty("--card-stack-scale", "1");
          sec.style.setProperty("--card-stack-dim", "0");
        }
      });
    };

    const schedule = () => {
      if (!scheduled) {
        scheduled = true;
        rafId = requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measureHeader();
      schedule();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, [enabled]);
}

/**
 * Lightweight IntersectionObserver that triggers smooth scroll-reveal entrances
 * on elements marked with `[data-scroll-reveal]` across mobile and desktop tabs.
 */
export function useScrollReveal(key: string) {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-reveal]")
    );
    if (!nodes.length) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      nodes.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-revealed");
      } else {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, [key]);
}
