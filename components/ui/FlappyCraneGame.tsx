"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  GameSpriteKey,
  getDecodedGameSprite,
  warmOfflineAssets,
} from "@/lib/offlineAssets";

const BEST_SCORE_KEY = "kurohi-tancho-best";
const BEST_SCORE_EVENT = "kurohi-tancho-best-change";

function subscribeBestScore(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(BEST_SCORE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(BEST_SCORE_EVENT, onStoreChange);
  };
}

function getBestScoreSnapshot(): number {
  try {
    const saved = parseInt(localStorage.getItem(BEST_SCORE_KEY) || "0", 10);
    return Number.isFinite(saved) && saved > 0 ? saved : 0;
  } catch {
    return 0;
  }
}

function getServerBestScoreSnapshot(): number {
  return 0;
}

export function preloadFlappyCraneAssets() {
  void warmOfflineAssets();
}

interface Pillar {
  x: number;
  gapY: number;
  gapH: number;
  passed: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  life: number;
  maxLife: number;
}

type GamePhase = "ready" | "playing" | "gameover";

interface FlappyCraneGameProps {
  fullScreen?: boolean;
  onExit?: () => void;
  statusTag?: string;
  className?: string;
}

const LOGICAL_H = 540;
const GROUND_H = 44;
const BIRD_DRAW_SIZE = 86;
const BIRD_HIT_R = 18;
const GRAVITY = 1380;
const FLAP_VEL = -435;
const MAX_FALL = 580;
const PILLAR_CAP_W = 98;
const PILLAR_CAP_H = 56;
const PILLAR_SHAFT_W = 42;
const PILLAR_SPACING = 286;

export function FlappyCraneGame({
  fullScreen = false,
  onExit,
  statusTag,
  className = "",
}: FlappyCraneGameProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<GamePhase>("ready");
  const [score, setScore] = useState(0);
  const bestScore = useSyncExternalStore(
    subscribeBestScore,
    getBestScoreSnapshot,
    getServerBestScoreSnapshot
  );

  const stateRef = useRef<{
    phase: GamePhase;
    logicalW: number;
    birdX: number;
    birdY: number;
    birdVy: number;
    flapTimer: number;
    idleTime: number;
    bgScroll: number;
    groundScroll: number;
    score: number;
    best: number;
    gameOverAt: number;
    pillars: Pillar[];
    particles: Particle[];
    isDark: boolean;
  }>({
    phase: "ready",
    logicalW: 900,
    birdX: 220,
    birdY: (LOGICAL_H - GROUND_H) * 0.48,
    birdVy: 0,
    flapTimer: 0,
    idleTime: 0,
    bgScroll: 0,
    groundScroll: 0,
    score: 0,
    best: 0,
    gameOverAt: 0,
    pillars: [],
    particles: [],
    isDark: true,
  });

  // Keep physics ref synced with persisted best score & warm blob assets
  useEffect(() => {
    preloadFlappyCraneAssets();
    stateRef.current.best = Math.max(stateRef.current.best, bestScore);
  }, [bestScore]);

  // Track Kurohi dark/light theme live
  useEffect(() => {
    const syncTheme = () => {
      stateRef.current.isDark =
        document.documentElement.dataset.theme !== "light";
    };
    syncTheme();
    const mo = new MutationObserver(syncTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => mo.disconnect();
  }, []);

  const spawnParticles = useCallback(
    (x: number, y: number, count: number, burst = false) => {
      const s = stateRef.current;
      const palette = burst
        ? ["#ff2414", "#ff8c42", "#ffd07b", "#f0e9e9"]
        : s.isDark
        ? ["#f0e9e9", "#ff4533", "#ff8c42"]
        : ["#141011", "#c4160c", "#a64600"];
      for (let i = 0; i < count; i++) {
        const angle = burst
          ? (Math.PI * 2 * i) / count + Math.random() * 0.4
          : Math.PI * (0.75 + Math.random() * 0.55);
        const speed = burst ? 75 + Math.random() * 155 : 48 + Math.random() * 90;
        const maxLife = burst
          ? 0.55 + Math.random() * 0.25
          : 0.35 + Math.random() * 0.2;
        s.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: burst ? 2.5 + Math.random() * 3.8 : 2 + Math.random() * 2.6,
          alpha: 0.9,
          color: palette[i % palette.length],
          life: 0,
          maxLife,
        });
      }
      if (s.particles.length > 72) {
        s.particles.splice(0, s.particles.length - 72);
      }
    },
    []
  );

  const resetAndFlap = useCallback(() => {
    const s = stateRef.current;
    s.phase = "playing";
    s.birdY = (LOGICAL_H - GROUND_H) * 0.46;
    s.birdVy = FLAP_VEL;
    s.flapTimer = 0.22;
    s.score = 0;
    s.pillars = [];
    s.particles = [];

    const playableH = LOGICAL_H - GROUND_H;
    const count = Math.max(4, Math.ceil((s.logicalW + 320) / PILLAR_SPACING) + 1);
    const startX = Math.max(s.birdX + 340, s.logicalW * 0.64);
    for (let i = 0; i < count; i++) {
      const gapH = 166;
      const minCenter = 90 + gapH / 2;
      const maxCenter = playableH - 90 - gapH / 2;
      const gapY = minCenter + Math.random() * (maxCenter - minCenter);
      s.pillars.push({
        x: startX + i * PILLAR_SPACING,
        gapY,
        gapH,
        passed: false,
      });
    }

    setScore(0);
    setPhase("playing");
    spawnParticles(s.birdX - 20, s.birdY + 6, 7, false);
  }, [spawnParticles]);

  const handleAction = useCallback(() => {
    const s = stateRef.current;
    if (s.phase === "ready") {
      resetAndFlap();
      return;
    }
    if (s.phase === "playing") {
      s.birdVy = FLAP_VEL;
      s.flapTimer = 0.2;
      spawnParticles(s.birdX - 18, s.birdY + 8, 5, false);
      return;
    }
    if (s.phase === "gameover" && performance.now() - s.gameOverAt > 360) {
      resetAndFlap();
    }
  }, [resetAndFlap, spawnParticles]);

  // Keyboard controls: Space / ArrowUp / W to flap, Escape to exit full-screen
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Escape" && onExit) {
        e.preventDefault();
        onExit();
        return;
      }
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        handleAction();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleAction, onExit]);

  // Core 60fps Responsive Full-Viewport Canvas Loop
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let scale = 1;

    const syncCanvasSize = () => {
      const rect = stage.getBoundingClientRect();
      const cssW = Math.max(320, rect.width);
      const cssH = Math.max(240, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      scale = (cssH / LOGICAL_H) * dpr;
      const logicalW = Math.max(360, Math.round(LOGICAL_H * (cssW / cssH)));
      stateRef.current.logicalW = logicalW;
      stateRef.current.birdX = Math.round(Math.min(logicalW * 0.27, 265));
    };

    syncCanvasSize();
    const ro = new ResizeObserver(syncCanvasSize);
    ro.observe(stage);

    let rafId = 0;
    let last = performance.now();

    const triggerCrash = (now: number) => {
      const s = stateRef.current;
      if (s.phase === "gameover") return;
      s.phase = "gameover";
      s.gameOverAt = now;
      spawnParticles(s.birdX, s.birdY, 18, true);
      if (s.score > s.best) {
        s.best = s.score;
        try {
          localStorage.setItem(BEST_SCORE_KEY, String(s.best));
        } catch {
          // ignore storage errors
        }
        window.dispatchEvent(new Event(BEST_SCORE_EVENT));
      }
      setPhase("gameover");
    };

    const drawBackdrop = (s: typeof stateRef.current) => {
      const skyKey: GameSpriteKey = s.isDark ? "skyDark" : "skyLight";
      const sky = getDecodedGameSprite(skyKey);
      if (sky) {
        const aspect = sky.naturalWidth / Math.max(1, sky.naturalHeight);
        const drawH = LOGICAL_H;
        const drawW = Math.ceil(drawH * aspect);
        const offset = s.bgScroll % (drawW * 2);

        for (let tile = -1; tile <= Math.ceil(s.logicalW / drawW) + 2; tile++) {
          const baseX = tile * drawW - offset;
          if (baseX + drawW < -2 || baseX > s.logicalW + 2) continue;
          const mirrored = Math.abs(tile) % 2 === 1;
          ctx.save();
          if (mirrored) {
            ctx.translate(baseX + drawW, 0);
            ctx.scale(-1, 1);
            ctx.drawImage(sky, 0, 0, drawW + 1, drawH);
          } else {
            ctx.drawImage(sky, baseX, 0, drawW + 1, drawH);
          }
          ctx.restore();
        }
      } else {
        const grad = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
        if (s.isDark) {
          grad.addColorStop(0, "#0c090a");
          grad.addColorStop(1, "#1e1316");
        } else {
          grad.addColorStop(0, "#f5efea");
          grad.addColorStop(1, "#e7ddd6");
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, s.logicalW, LOGICAL_H);

        ctx.save();
        ctx.beginPath();
        ctx.arc(s.logicalW * 0.78, LOGICAL_H * 0.25, 42, 0, Math.PI * 2);
        ctx.fillStyle = s.isDark ? "#b81e14" : "rgba(217, 75, 43, 0.72)";
        ctx.fill();
        ctx.restore();
      }
    };

    const drawPillarPair = (p: Pillar) => {
      const cap = getDecodedGameSprite("pillarCap");
      const shaft = getDecodedGameSprite("pillarShaft");
      const playableH = LOGICAL_H - GROUND_H;
      const topBottom = Math.max(28, p.gapY - p.gapH / 2);
      const bottomTop = Math.min(playableH - 28, p.gapY + p.gapH / 2);

      const drawOne = (
        centerX: number,
        edgeY: number,
        length: number,
        inverted: boolean
      ) => {
        if (length <= 0) return;
        ctx.save();
        ctx.translate(centerX, edgeY);
        if (inverted) ctx.scale(1, -1);

        const shaftStart = PILLAR_CAP_H - 14;
        const shaftLen = Math.max(0, length - shaftStart);

        if (shaft && shaftLen > 0) {
          ctx.drawImage(
            shaft,
            -PILLAR_SHAFT_W / 2,
            shaftStart,
            PILLAR_SHAFT_W,
            shaftLen + 6
          );
        } else if (shaftLen > 0) {
          ctx.fillStyle = "#c4160c";
          ctx.strokeStyle = "#0c090a";
          ctx.lineWidth = 2;
          ctx.fillRect(-PILLAR_SHAFT_W / 2, shaftStart, PILLAR_SHAFT_W, shaftLen);
          ctx.strokeRect(-PILLAR_SHAFT_W / 2, shaftStart, PILLAR_SHAFT_W, shaftLen);
        }

        if (cap) {
          ctx.drawImage(
            cap,
            -PILLAR_CAP_W / 2,
            0,
            PILLAR_CAP_W,
            PILLAR_CAP_H
          );
        } else {
          ctx.fillStyle = "#1a1315";
          ctx.fillRect(-PILLAR_CAP_W / 2, 0, PILLAR_CAP_W, 20);
          ctx.fillStyle = "#ff2414";
          ctx.fillRect(-PILLAR_CAP_W / 2 + 6, 16, PILLAR_CAP_W - 12, 18);
        }

        ctx.restore();
      };

      drawOne(p.x, topBottom, topBottom, true);
      drawOne(p.x, bottomTop, playableH - bottomTop, false);
    };

    const drawGround = (s: typeof stateRef.current) => {
      const y = LOGICAL_H - GROUND_H;
      ctx.fillStyle = s.isDark ? "#0d090a" : "#1c1517";
      ctx.fillRect(0, y, s.logicalW, GROUND_H);

      ctx.fillStyle = "#ff2414";
      ctx.fillRect(0, y, s.logicalW, 2.5);

      ctx.strokeStyle = s.isDark
        ? "rgba(255, 140, 66, 0.28)"
        : "rgba(255, 140, 66, 0.36)";
      ctx.lineWidth = 1.6;
      const step = 48;
      const offset = s.groundScroll % step;
      for (let gx = -step; gx < s.logicalW + step; gx += step) {
        const px = gx - offset;
        ctx.beginPath();
        ctx.arc(px + step / 2, y + 30, 18, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
    };

    const drawCrane = (s: typeof stateRef.current) => {
      const wingDown =
        s.phase === "playing"
          ? s.flapTimer > 0
          : Math.sin(s.idleTime * 6.5) > 0;
      const sprite = getDecodedGameSprite(wingDown ? "craneDown" : "craneUp");
      const tilt =
        s.phase === "ready"
          ? Math.sin(s.idleTime * 3.2) * 0.08
          : Math.max(-0.42, Math.min(0.78, s.birdVy / 580));

      ctx.save();
      ctx.translate(s.birdX, s.birdY);
      ctx.rotate(tilt);

      if (sprite) {
        if (s.isDark) {
          ctx.shadowColor = "rgba(255, 140, 66, 0.24)";
          ctx.shadowBlur = 12;
        }
        ctx.drawImage(
          sprite,
          -BIRD_DRAW_SIZE / 2,
          -BIRD_DRAW_SIZE / 2,
          BIRD_DRAW_SIZE,
          BIRD_DRAW_SIZE
        );
      } else {
        ctx.fillStyle = "#faf5f5";
        ctx.strokeStyle = "#141011";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 22, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ff2414";
        ctx.beginPath();
        ctx.arc(16, -6, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const drawParticles = (s: typeof stateRef.current) => {
      for (const pt of s.particles) {
        const a = Math.max(0, 1 - pt.life / pt.maxLife) * pt.alpha;
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.035, Math.max(0.001, (now - last) / 1000));
      last = now;
      const s = stateRef.current;
      const playableH = LOGICAL_H - GROUND_H;

      if (s.phase === "ready") {
        s.idleTime += dt;
        s.bgScroll += dt * 32;
        s.groundScroll += dt * 108;
        s.birdY = playableH * 0.48 + Math.sin(s.idleTime * 3.4) * 11;
      } else if (s.phase === "playing") {
        const speed = Math.min(285, 192 + s.score * 4.5);
        s.bgScroll += dt * (speed * 0.22);
        s.groundScroll += dt * speed;
        s.flapTimer = Math.max(0, s.flapTimer - dt);
        s.birdVy = Math.min(MAX_FALL, s.birdVy + GRAVITY * dt);
        s.birdY += s.birdVy * dt;

        if (s.birdY < BIRD_HIT_R + 4) {
          s.birdY = BIRD_HIT_R + 4;
          s.birdVy = 0;
        }
        if (s.birdY + BIRD_HIT_R >= playableH) {
          s.birdY = playableH - BIRD_HIT_R;
          triggerCrash(now);
        }

        let rightmostX = 0;
        for (const p of s.pillars) {
          p.x -= speed * dt;
          if (p.x > rightmostX) rightmostX = p.x;

          if (!p.passed && p.x < s.birdX - 8) {
            p.passed = true;
            s.score += 1;
            setScore(s.score);
            spawnParticles(s.birdX + 14, s.birdY - 12, 7, true);
          }

          const topBottom = p.gapY - p.gapH / 2;
          const bottomTop = p.gapY + p.gapH / 2;
          const inCapX =
            Math.abs(s.birdX - p.x) < PILLAR_CAP_W * 0.36 + BIRD_HIT_R;
          const inShaftX =
            Math.abs(s.birdX - p.x) < PILLAR_SHAFT_W * 0.48 + BIRD_HIT_R;

          const hitTopCap =
            inCapX &&
            s.birdY - BIRD_HIT_R < topBottom &&
            s.birdY + BIRD_HIT_R > topBottom - PILLAR_CAP_H + 8;
          const hitBottomCap =
            inCapX &&
            s.birdY + BIRD_HIT_R > bottomTop &&
            s.birdY - BIRD_HIT_R < bottomTop + PILLAR_CAP_H - 8;
          const hitShaft =
            inShaftX &&
            (s.birdY - BIRD_HIT_R < topBottom ||
              s.birdY + BIRD_HIT_R > bottomTop);

          if (hitTopCap || hitBottomCap || hitShaft) {
            triggerCrash(now);
          }
        }

        for (const p of s.pillars) {
          if (p.x < -PILLAR_CAP_W) {
            const gapH = Math.max(134, 166 - Math.min(28, s.score * 1.0));
            const minCenter = 86 + gapH / 2;
            const maxCenter = playableH - 86 - gapH / 2;
            p.x = Math.max(rightmostX + PILLAR_SPACING, s.logicalW + 60);
            p.gapH = gapH;
            p.gapY = minCenter + Math.random() * (maxCenter - minCenter);
            p.passed = false;
            rightmostX = p.x;
          }
        }
      } else if (s.phase === "gameover") {
        if (s.birdY + BIRD_HIT_R < playableH) {
          s.birdVy = Math.min(MAX_FALL, s.birdVy + GRAVITY * dt);
          s.birdY = Math.min(playableH - BIRD_HIT_R, s.birdY + s.birdVy * dt);
        }
      }

      for (let i = s.particles.length - 1; i >= 0; i--) {
        const pt = s.particles[i];
        pt.life += dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 280 * dt;
        if (pt.life >= pt.maxLife) s.particles.splice(i, 1);
      }

      ctx.save();
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      drawBackdrop(s);
      for (const p of s.pillars) drawPillarPair(p);
      drawGround(s);
      drawParticles(s);
      drawCrane(s);
      ctx.restore();

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [spawnParticles]);

  return (
    <div
      className={
        fullScreen
          ? `fixed inset-0 z-[9600] w-screen h-screen overflow-hidden bg-[var(--kurohi-bg)] select-none ${className}`
          : `relative w-full overflow-hidden border border-[var(--kurohi-border)] bg-[var(--kurohi-bg-elevated)] select-none ${className}`
      }
    >
      {/* Floating Top HUD Overlay (Full-Screen Mode) */}
      {fullScreen && (
        <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-5 sm:px-8 py-4">
          {onExit ? (
            <button
              type="button"
              onClick={onExit}
              data-click-bounce=""
              className="pointer-events-auto inline-flex items-center gap-2 min-h-[36px] px-4 rounded-full border-[1.5px] border-[var(--kurohi-blood)] bg-[var(--kurohi-bg-elevated)]/90 backdrop-blur-md text-[var(--kurohi-text)] hover:bg-[var(--kurohi-blood)] hover:text-[#faf5f5] text-xs font-semibold uppercase tracking-wider transition-colors group"
              aria-label="Back"
            >
              <svg
                className="w-3.5 h-3.5 text-[var(--kurohi-blood)] group-hover:text-[#faf5f5] transition-transform group-hover:-translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H6M12 5l-7 7 7 7" />
              </svg>
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <div className="pointer-events-auto flex items-center gap-4 px-4 py-2 bg-[#0c090a]/82 backdrop-blur-md border border-[#2e2024] text-xs font-[family-name:var(--font-mono)] tabular-nums text-[#f0e9e9]">
            {statusTag && (
              <span className="text-[#ff4533] font-bold uppercase tracking-wider pr-2 border-r border-[#2e2024]">
                {statusTag}
              </span>
            )}
            <span className="text-[#a39598]">
              Score <strong className="text-[#f0e9e9] font-bold">{score}</strong>
            </span>
            <span className="text-[#a39598]">
              Best <strong className="text-[#ffd07b] font-bold">{bestScore}</strong>
            </span>
          </div>
        </div>
      )}

      {/* Interactive Full-Viewport or Inline Arcade Canvas */}
      <div
        ref={stageRef}
        role="button"
        tabIndex={0}
        aria-label="Play Tancho Flight Flappy Crane game — click or press Space to flap"
        onPointerDown={(e) => {
          e.preventDefault();
          handleAction();
        }}
        className={`relative w-full cursor-pointer touch-manipulation ${
          fullScreen ? "h-full" : "aspect-[680/420]"
        }`}
      >
        <canvas ref={canvasRef} className="block w-full h-full" />

        {/* Live Large Score Counter While Playing */}
        {phase === "playing" && (
          <div className="pointer-events-none absolute top-14 sm:top-6 left-1/2 -translate-x-1/2 font-[family-name:var(--font-anton)] text-5xl md:text-6xl text-[#faf5f5] drop-shadow-[0_3px_12px_rgba(12,9,10,0.85)] tabular-nums">
            {score}
          </div>
        )}

        {/* Ready Overlay */}
        {phase === "ready" && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end pb-16 sm:pb-20 px-4 text-center">
            <div className="px-6 py-4 bg-[#0c090a]/84 backdrop-blur-sm border border-[#ff2414]/65 text-[#f0e9e9] shadow-2xl">
              <p className="font-[family-name:var(--font-anton)] text-2xl sm:text-3xl uppercase tracking-wide leading-none">
                Tap or press Space to fly
              </p>
              <p className="text-xs font-[family-name:var(--font-mono)] text-[#a39598] mt-1.5">
                Guide the Red-Crowned Crane past the Torii pillars · Esc to exit
              </p>
            </div>
          </div>
        )}

        {/* Game Over Overlay */}
        {phase === "gameover" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0c090a]/62 backdrop-blur-[2px] px-4 text-center">
            <div className="bg-[#140f11] border border-[#ff2414]/75 px-8 py-6 text-[#f0e9e9] space-y-4 shadow-2xl min-w-[260px]">
              <p className="font-[family-name:var(--font-anton)] text-4xl uppercase tracking-wide text-[#ff2414] leading-none">
                Flight Ended
              </p>
              <div className="flex items-center justify-center gap-8 font-[family-name:var(--font-mono)] text-sm tabular-nums">
                <div>
                  <span className="block text-[10px] uppercase text-[#a39598]">
                    Score
                  </span>
                  <span className="text-2xl font-bold text-[#f0e9e9]">
                    {score}
                  </span>
                </div>
                <div className="h-8 w-px bg-[#2e2024]" />
                <div>
                  <span className="block text-[10px] uppercase text-[#a39598]">
                    Best
                  </span>
                  <span className="text-2xl font-bold text-[#ffd07b]">
                    {bestScore}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    resetAndFlap();
                  }}
                  data-click-bounce=""
                  className="flex-1 px-5 py-2.5 bg-[#ff2414] hover:bg-[#ff4533] text-[#faf5f5] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Fly Again
                </button>
                {onExit && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onExit();
                    }}
                    data-click-bounce=""
                    className="px-4 py-2.5 border border-[#38272c] hover:border-[#ff8c42] text-[#f0e9e9] text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Exit
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
