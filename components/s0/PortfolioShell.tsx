"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import {
  CASE_STUDIES,
  LAB_CASE_STUDIES,
  PROFILE,
  S0_THEMES,
  S0ThemeName,
} from "@/data/portfolio";
import {
  applyS0Theme,
  useClickBurst,
  useHeaderHeightMeasure,
  useHeroCursor,
  useLenisScroll,
  useS0ScrollMetrics,
  useScrollReveal,
} from "@/hooks/useS0Engine";
import {
  NavTransitionKind,
  useNavTransition,
} from "@/hooks/usePortfolioNavigation";
import { IntroLoader, IntroPhase } from "./IntroLoader";
import { NavTabId, SiteHeader } from "./SiteHeader";
import {
  CharacterSvgView,
  CharacterViewMode,
  HeroCharacterSVG,
} from "./HeroCharacterSVG";
import { CaseStack } from "./CaseStack";
import { SiteFooter } from "./SiteFooter";
import CircularThemeProvider from "@/components/ui/CircularThemeProvider";
import CrossBlurPageTransition from "@/components/ui/CrossBlurPageTransition";
import { SerpentCursor } from "@/components/ui/SerpentCursor";

const HeroCarousel3D = dynamic(
  () => import("./HeroCarousel3D").then((m) => m.HeroCarousel3D),
  { ssr: false }
);
const LabPanel = dynamic(() => import("./LabPanel").then((m) => m.LabPanel));
const AboutPanel = dynamic(() =>
  import("./AboutPanel").then((m) => m.AboutPanel)
);

interface PortfolioShellProps {
  initialTab?: NavTabId;
  initialCaseSlug?: string;
  initialLabSlug?: string;
}

const THEME_STORAGE_KEY = "kurohi-portfolio-theme";
const THEME_CHANGE_EVENT = "kurohi-theme-change";
const MARQUEE_TEXT = `${PROFILE.metaLeft} · ${PROFILE.metaRight} · `;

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

function findCaseIndexBySlug(slug?: string): number | null {
  if (!slug) return null;
  const idx = CASE_STUDIES.findIndex((c) => c.slug === slug);
  return idx === -1 ? null : idx;
}

function findLabSlug(slug?: string): string | null {
  if (!slug) return null;
  return LAB_CASE_STUDIES.some((c) => c.slug === slug) ? slug : null;
}

export function PortfolioShell({
  initialTab = "work",
  initialCaseSlug,
  initialLabSlug,
}: PortfolioShellProps) {
  const [activeTab, setActiveTab] = useState<NavTabId>(initialTab);
  const [visualTab, setVisualTab] = useState<NavTabId>(initialTab);
  const [openCaseIndex, setOpenCaseIndex] = useState<number | null>(() =>
    findCaseIndexBySlug(initialCaseSlug)
  );
  const [openLabSlug, setOpenLabSlug] = useState<string | null>(() =>
    findLabSlug(initialLabSlug)
  );
  const {
    navKind,
    navPhase,
    blurTrigger,
    caseReplayKey,
    bumpCaseReplay,
    runTransition,
    handleViewSwap,
    handleTransitionComplete,
  } = useNavTransition();
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  // Intro orchestration state (skip cinematic curtain if landing directly on a case/tab)
  const skipIntro =
    Boolean(initialCaseSlug) ||
    Boolean(initialLabSlug) ||
    initialTab !== "work";
  const introEntered = true;
  const [introPhase, setIntroPhase] = useState<IntroPhase>(
    skipIntro ? "explore" : "loading"
  );
  const [introFading, setIntroFading] = useState(skipIntro);
  const [spinStarted, setSpinStarted] = useState(skipIntro);
  const [charVisible, setCharVisible] = useState(skipIntro);
  const [sceneReady, setSceneReady] = useState(false);
  const [minDelayDone, setMinDelayDone] = useState(skipIntro);
  const [wordIndex, setWordIndex] = useState(0);
  const [introReplayKey, setIntroReplayKey] = useState(0);
  const [charViewMode, setCharViewMode] = useState<CharacterViewMode>("front");
  const [heroOccluded, setHeroOccluded] = useState(false);

  const handleSelectCharView = useCallback((view: CharacterSvgView) => {
    setCharViewMode(view);
  }, []);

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

  const introStartedRef = useRef(skipIntro);
  const prevTabRef = useRef<NavTabId>(activeTab);
  const savedScrollYRef = useRef(0);
  const navStateRef = useRef({
    activeTab,
    openCaseIndex,
    openLabSlug,
  });

  useEffect(() => {
    navStateRef.current = { activeTab, openCaseIndex, openLabSlug };
  }, [activeTab, openCaseIndex, openLabSlug]);

  const isWork = activeTab === "work";
  const isCaseOpen = openCaseIndex !== null || openLabSlug !== null;
  const openCase =
    openCaseIndex !== null
      ? CASE_STUDIES[openCaseIndex]
      : openLabSlug !== null
      ? LAB_CASE_STUDIES.find((c) => c.slug === openLabSlug) ?? null
      : null;
  const activeTheme = S0_THEMES[theme];
  const currentWord = PROFILE.heroCycleWords[wordIndex];

  // Global s0 engines
  useHeaderHeightMeasure();
  const lenisRef = useLenisScroll();
  useClickBurst();
  useS0ScrollMetrics(isWork && !isCaseOpen);
  useScrollReveal(`${activeTab}-${openCaseIndex ?? ""}-${openLabSlug ?? ""}`);
  useHeroCursor(
    isWork &&
      !isCaseOpen &&
      (introPhase === "text" ||
        introPhase === "header" ||
        introPhase === "explore")
  );

  // Always start from the top Hero section when reloading the Homepage alone
  useEffect(() => {
    if (initialTab !== "work" || initialCaseSlug) return;
    const prevRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    const resetTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    };
    resetTop();
    const rafId = window.requestAnimationFrame(resetTop);
    window.addEventListener("pageshow", resetTop);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pageshow", resetTop);
      window.history.scrollRestoration = prevRestoration;
    };
  }, [initialTab, initialCaseSlug, lenisRef]);

  // Apply Kurohi theme CSS variables whenever theme changes
  useEffect(() => {
    applyS0Theme(theme);
  }, [theme]);

  // Intro minimum dwell + safety timeout so intro never stalls
  useEffect(() => {
    if (skipIntro) return;
    const minT = window.setTimeout(() => setMinDelayDone(true), 220);
    const safetyT = window.setTimeout(() => setSceneReady(true), 1200);
    return () => {
      window.clearTimeout(minT);
      window.clearTimeout(safetyT);
    };
  }, [skipIntro]);

  // Trigger intro sequence once 3D scene & dwell are ready (StrictMode-safe cleanup)
  useEffect(() => {
    if (!minDelayDone || (!sceneReady && isWork) || introStartedRef.current) return;
    introStartedRef.current = true;

    let progressed = false;
    const base = 650;
    const t1 = window.setTimeout(() => {
      progressed = true;
      setIntroPhase("media");
    }, base);
    const t2 = window.setTimeout(() => setIntroFading(true), base + 750);
    const t3 = window.setTimeout(() => setSpinStarted(true), base + 980);
    const t4 = window.setTimeout(() => setCharVisible(true), base + 1320);
    const t5 = window.setTimeout(() => setIntroPhase("text"), base + 1680);
    const t6 = window.setTimeout(() => setIntroPhase("header"), base + 1800);
    const t7 = window.setTimeout(() => setIntroPhase("explore"), base + 1860);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
      window.clearTimeout(t6);
      window.clearTimeout(t7);
      if (!progressed) {
        introStartedRef.current = false;
      }
    };
  }, [minDelayDone, sceneReady, isWork]);

  // Pause sticky Hero WebGL & avatar loops completely once Case Stack covers the Hero
  useEffect(() => {
    if (!isWork || isCaseOpen) {
      const id = window.setTimeout(() => setHeroOccluded(false), 0);
      return () => window.clearTimeout(id);
    }
    let rafId = 0;
    const evaluate = () => {
      rafId = 0;
      const covered = window.scrollY > (window.innerHeight || 800) * 0.98;
      setHeroOccluded((prev) => (prev === covered ? prev : covered));
    };
    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(evaluate);
    };
    evaluate();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isWork, isCaseOpen]);

  // Cycle 3D cylinder headline word every 3 seconds only while visible near top of Work
  useEffect(() => {
    if (!isWork || introPhase !== "explore" || isCaseOpen) return;
    const id = window.setInterval(() => {
      if (document.hidden || window.scrollY > window.innerHeight * 1.15) return;
      setWordIndex((i) => (i + 1) % PROFILE.heroCycleWords.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [isWork, introPhase, isCaseOpen]);

  // Replay hero text animation when returning from Lab / About to Work
  useEffect(() => {
    const prev = prevTabRef.current;
    prevTabRef.current = activeTab;
    if (prev !== "work" && activeTab === "work" && introPhase === "explore") {
      const id = window.setTimeout(() => setIntroReplayKey((k) => k + 1), 0);
      return () => window.clearTimeout(id);
    }
  }, [activeTab, introPhase]);

  const scrollInstant = useCallback(
    (y: number) => {
      const target = Math.max(0, y);
      lenisRef.current?.resize();
      lenisRef.current?.scrollTo(target, { immediate: true, force: true });
      window.scrollTo({ top: target, left: 0, behavior: "instant" });
    },
    [lenisRef]
  );

  // Smooth Lenis scroll from hero Explore cue into Case 01 without native hash jump
  const handleExplore = useCallback(() => {
    const target = document.getElementById("selected-work-start");
    if (!target) return;
    lenisRef.current?.resize();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [lenisRef]);

  // Keep Lenis scroll limits synchronized whenever tab or open case layout changes
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      lenisRef.current?.resize();
    });
    return () => cancelAnimationFrame(id);
  }, [activeTab, openCaseIndex, openLabSlug, lenisRef]);

  // Support direct landing on /about#contact by scrolling straight into the Get in touch form
  useEffect(() => {
    if (activeTab !== "about" || window.location.hash !== "#contact") return;
    const scrollContact = () => {
      const target = document.getElementById("contact");
      if (!target) return;
      lenisRef.current?.resize();
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { immediate: true, force: true });
      }
      target.scrollIntoView({ behavior: "instant", block: "start" });
      window.dispatchEvent(new Event("scroll"));
    };
    const r1 = requestAnimationFrame(() => {
      scrollContact();
      window.setTimeout(scrollContact, 120);
    });
    return () => cancelAnimationFrame(r1);
  }, [activeTab, lenisRef]);

  // Navigate directly from Homepage Footer "Let's Connect" to About -> Get in touch form
  const handleOpenContact = useCallback(() => {
    setVisualTab("about");
    const scrollToForm = () => {
      const target = document.getElementById("contact");
      if (!target) return;
      lenisRef.current?.resize();
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { immediate: true, force: true });
      }
      target.scrollIntoView({ behavior: "instant", block: "start" });
      window.dispatchEvent(new Event("scroll"));
    };
    runTransition(
      "tab",
      () => {
        setActiveTab("about");
        setOpenCaseIndex(null);
        setOpenLabSlug(null);
        if (
          window.location.pathname !== "/about" ||
          window.location.hash !== "#contact"
        ) {
          window.history.pushState(null, "", "/about#contact");
        }
      },
      () => {
        scrollToForm();
        window.setTimeout(scrollToForm, 120);
      },
      () => import("./AboutPanel")
    );
  }, [lenisRef, runTransition]);

  // Tab navigation with History API sync & smooth optical cross-blur
  const handleTabChange = useCallback(
    (tab: NavTabId) => {
      const cur = navStateRef.current;
      const curCaseOpen = cur.openCaseIndex !== null || cur.openLabSlug !== null;
      if (tab === visualTab && !curCaseOpen && navPhase === "idle") {
        if (window.scrollY > 8) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { duration: 0.72 });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }
        return;
      }

      setVisualTab(tab);
      const preload =
        tab === "lab"
          ? () => import("./LabPanel")
          : tab === "about"
          ? () => import("./AboutPanel")
          : () => import("./HeroCarousel3D");
      runTransition(
        "tab",
        () => {
          setActiveTab(tab);
          setOpenCaseIndex(null);
          setOpenLabSlug(null);
          const nextPath = tab === "work" ? "/design" : `/${tab}`;
          if (window.location.pathname !== nextPath || window.location.hash) {
            window.history.pushState(null, "", nextPath);
          }
        },
        () => {
          scrollInstant(0);
          window.dispatchEvent(new Event("scroll"));
        },
        preload
      );
    },
    [visualTab, navPhase, lenisRef, runTransition, scrollInstant]
  );

  const pushPath = useCallback((nextPath: string, allowHashMatch = false) => {
    const cur = allowHashMatch
      ? `${window.location.pathname}${window.location.hash}`
      : window.location.pathname;
    if (cur !== nextPath) window.history.pushState(null, "", nextPath);
  }, []);

  // Open Work Case Deep-Dive with hierarchical dive transition
  const handleOpenCase = useCallback(
    (index: number) => {
      if (navStateRef.current.openCaseIndex === index && navPhase !== "exiting") return;
      savedScrollYRef.current = window.scrollY;
      runTransition(
        "case-open",
        () => {
          setOpenCaseIndex(index);
          setOpenLabSlug(null);
          bumpCaseReplay();
          const slug = CASE_STUDIES[index]?.slug;
          if (slug) pushPath(`/design/${slug}`);
        },
        () => scrollInstant(0)
      );
    },
    [navPhase, runTransition, bumpCaseReplay, pushPath, scrollInstant]
  );

  // Open Lab Project Case Deep-Dive with hierarchical dive transition
  const handleOpenLabCase = useCallback(
    (slug: string) => {
      if (!findLabSlug(slug)) return;
      if (navStateRef.current.openLabSlug === slug && navPhase !== "exiting") return;
      savedScrollYRef.current = window.scrollY;
      runTransition(
        "case-open",
        () => {
          setOpenCaseIndex(null);
          setOpenLabSlug(slug);
          bumpCaseReplay();
          pushPath(`/lab/${slug}`);
        },
        () => scrollInstant(0)
      );
    },
    [navPhase, runTransition, bumpCaseReplay, pushPath, scrollInstant]
  );

  // Close Work or Lab Case Deep-Dive smoothly back to originating view + exact scroll position
  const handleCloseCase = useCallback(() => {
    const cur = navStateRef.current;
    if (cur.openCaseIndex === null && cur.openLabSlug === null) return;
    const closingLab = cur.openLabSlug !== null;
    const restoreY = savedScrollYRef.current;
    runTransition(
      "case-close",
      () => {
        setOpenCaseIndex(null);
        setOpenLabSlug(null);
        pushPath(closingLab ? "/lab" : "/design");
      },
      () => {
        scrollInstant(restoreY);
        window.dispatchEvent(new Event("scroll"));
      }
    );
  }, [runTransition, pushPath, scrollInstant]);

  // Switch directly to another Work case study with smooth monograph page-turn
  const handleSwitchCase = useCallback(
    (index: number) => {
      runTransition(
        "case-switch",
        () => {
          setOpenCaseIndex(index);
          setOpenLabSlug(null);
          bumpCaseReplay();
          const slug = CASE_STUDIES[index]?.slug;
          if (slug) pushPath(`/design/${slug}`);
        },
        () => scrollInstant(0)
      );
    },
    [runTransition, bumpCaseReplay, pushPath, scrollInstant]
  );

  // Switch directly to another Lab project case study with smooth monograph page-turn
  const handleSwitchLabCase = useCallback(
    (slug: string) => {
      if (!findLabSlug(slug)) return;
      runTransition(
        "case-switch",
        () => {
          setOpenCaseIndex(null);
          setOpenLabSlug(slug);
          bumpCaseReplay();
          pushPath(`/lab/${slug}`);
        },
        () => scrollInstant(0)
      );
    },
    [runTransition, bumpCaseReplay, pushPath, scrollInstant]
  );

  // Browser back/forward + Escape key to exit case study smoothly
  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      const prev = navStateRef.current;
      const wasCaseOpen = prev.openCaseIndex !== null || prev.openLabSlug !== null;

      let nextTab: NavTabId = "work";
      let nextCaseIdx: number | null = null;
      let nextLabSlug: string | null = null;

      if (path.startsWith("/about")) {
        nextTab = "about";
      } else if (path.startsWith("/lab")) {
        nextTab = "lab";
        const match = path.match(/^\/lab\/([^/]+)\/?$/);
        nextLabSlug = match ? findLabSlug(match[1]) : null;
      } else {
        nextTab = "work";
        const match = path.match(/^\/design\/([^/]+)\/?$/);
        nextCaseIdx = match ? findCaseIndexBySlug(match[1]) : null;
      }

      const willBeCaseOpen = nextCaseIdx !== null || nextLabSlug !== null;
      const kind: NavTransitionKind =
        wasCaseOpen && !willBeCaseOpen
          ? "case-close"
          : !wasCaseOpen && willBeCaseOpen
          ? "case-open"
          : wasCaseOpen && willBeCaseOpen
          ? "case-switch"
          : "tab";

      setVisualTab(nextTab);
      const restoreY = kind === "case-close" ? savedScrollYRef.current : 0;

      runTransition(
        kind,
        () => {
          setActiveTab(nextTab);
          setOpenCaseIndex(nextCaseIdx);
          setOpenLabSlug(nextLabSlug);
          if (willBeCaseOpen) bumpCaseReplay();
        },
        () => {
          scrollInstant(restoreY);
          window.dispatchEvent(new Event("scroll"));
        }
      );
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && (openCaseIndex !== null || openLabSlug !== null)) {
        handleCloseCase();
      }
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openCaseIndex, openLabSlug, handleCloseCase, runTransition, bumpCaseReplay, scrollInstant]);

  const isCaseOpening = navKind === "case-open" && navPhase === "exiting";
  const isCaseClosing = navKind === "case-close" && navPhase === "exiting";

  const pageClassName = [
    "page",
    `page--${activeTab}`,
    `page--intro-${introPhase}`,
    spinStarted ? "page--surged" : "",
    isCaseOpen ? "page--case-open" : "",
    isCaseOpening ? "page--case-opening" : "",
    isCaseClosing ? "page--case-closing" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <CircularThemeProvider
      theme={theme === "Dark" ? "dark" : "light"}
      duration={650}
      easing="cubic-bezier(0.22, 1, 0.36, 1)"
      blurPx={14}
      onThemeChange={handleThemeChange}
    >
      <main
        className={pageClassName}
        style={
          openCase
            ? ({ ["--open-case-ink"]: openCase.ink } as React.CSSProperties)
            : undefined
        }
      >
      {/* Cinematic Radial Crimson Iris Intro Loader */}
      <IntroLoader
        entered={introEntered}
        phase={introPhase}
        fading={introFading}
      />

      {/* Fixed 3-Column Header with Live Contour Inversion & Kurohi Theme Switcher */}
      <SiteHeader
        activeTab={visualTab}
        onTabChange={handleTabChange}
        caseOpen={isCaseOpen || isCaseOpening}
        theme={theme}
      />

      {/* Great UI Cross-Blur Fallback Veil (for browsers without View Transitions API) */}
      <CrossBlurPageTransition
        trigger={blurTrigger}
        onViewSwap={handleViewSwap}
        onComplete={handleTransitionComplete}
        enterDuration={0.36}
        holdDuration={0.04}
        exitDuration={0.56}
      />

      {/* Floating Kurohi-Themed Back Button */}
      <button
        className="case-back"
        type="button"
        onClick={handleCloseCase}
        tabIndex={isCaseOpen && !isCaseClosing ? 0 : -1}
        aria-hidden={!isCaseOpen || isCaseClosing}
        aria-label="Back"
        data-click-bounce=""
      >
        <svg
          className="case-back__arrow"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H6M12 5l-7 7 7 7" />
        </svg>
        <span className="case-back__label">Back</span>
      </button>

      {/* Smooth Choreographed Route & Case Study Stage */}
      <div
        className={`nav-stage nav-stage--${navKind} nav-stage--${navPhase}`}
        data-nav-kind={navKind}
        data-nav-phase={navPhase}
      >
      {/* ====================================================================
          WORK VIEW: 3D Three.js Cylinder Hero + Sticky Framed Case Stack + Footer
         ==================================================================== */}
      {isWork && (
        <>
          <section
            className="work-hero"
            aria-label="Aswin Vishal A Systems, Full-Stack and AI Engineer Portfolio"
          >
            <div className="hero-intro">
              <h1 className="sr-only">
                {currentWord} {PROFILE.heroStaticWord} — {PROFILE.brand}
              </h1>
              <div className="sr-only" aria-label="Profile highlights">
                <span>{PROFILE.metaLeft}</span>
                <span>{PROFILE.metaRight}</span>
              </div>
            </div>

            <div className="screen-wheel">
              <div className="carousel-stage">
                <HeroCarousel3D
                  heroTextColor={activeTheme.heroText}
                  heroTypingColor={activeTheme.heroTyping}
                  themeDark={theme === "Dark"}
                  cursorEngaged={
                    introPhase === "text" ||
                    introPhase === "header" ||
                    introPhase === "explore"
                  }
                  introReplayKey={introReplayKey}
                  paused={isCaseOpen || !isWork || heroOccluded}
                  spinIntroStarted={spinStarted}
                  textIntroStarted={spinStarted}
                  titleWord={currentWord}
                  onSceneReady={() => setSceneReady(true)}
                />

                {/* Crisp 8-Angle Flat Vector Character with Smooth 360° Turntable */}
                <HeroCharacterSVG
                  visible={charVisible}
                  cursorEngaged={
                    introPhase === "text" ||
                    introPhase === "header" ||
                    introPhase === "explore"
                  }
                  paused={isCaseOpen || !isWork || heroOccluded}
                  viewMode={charViewMode}
                  onSelectView={handleSelectCharView}
                />
              </div>

              {/* Optical Cinema Lens Edge Blurs */}
              <div
                className="wheel-lens-blur wheel-lens-blur--left"
                aria-hidden="true"
              />
              <div
                className="wheel-lens-blur wheel-lens-blur--right"
                aria-hidden="true"
              />
            </div>
          </section>

          {/* Mobile Rotation-Synced Marquee */}
          <div className="hero-marquee" aria-hidden="true">
            <div className="hero-marquee__track">
              <span className="hero-marquee__copy">{MARQUEE_TEXT}</span>
              <span className="hero-marquee__copy">{MARQUEE_TEXT}</span>
              <span className="hero-marquee__copy">{MARQUEE_TEXT}</span>
            </div>
          </div>

          {/* Sticky Double-Hairline Case Study Stack */}
          <CaseStack
            openCaseIndex={openCaseIndex}
            caseReplayKey={caseReplayKey}
            onOpenCase={handleOpenCase}
            onSwitchCase={handleSwitchCase}
            onExplore={handleExplore}
          />

          {/* Full-Viewport Kurohi Curtain Sticky Footer */}
          <SiteFooter onConnect={handleOpenContact} />
        </>
      )}

      {/* ====================================================================
          LAB VIEW: Open Systems Lab + Core Stack Architecture + Lab Case Studies
         ==================================================================== */}
      {activeTab === "lab" && (
        <LabPanel
          openLabSlug={openLabSlug}
          caseReplayKey={caseReplayKey}
          onOpenLabCase={handleOpenLabCase}
          onSwitchLabCase={handleSwitchLabCase}
        />
      )}

      {/* ====================================================================
          ABOUT VIEW: Custom AV Emblem + Resume Experience + Direct Dispatch
         ==================================================================== */}
      {activeTab === "about" && <AboutPanel />}
      </div>
      </main>
      <SerpentCursor />
    </CircularThemeProvider>
  );
}
