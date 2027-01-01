export type CharacterSvgView =
  | "front"
  | "front-right"
  | "right"
  | "back-right"
  | "back"
  | "back-left"
  | "left"
  | "front-left";

export type CharacterViewMode = CharacterSvgView | "auto";

export const SVG_VIEW_ORDER: CharacterSvgView[] = [
  "front",
  "front-right",
  "right",
  "back-right",
  "back",
  "back-left",
  "left",
  "front-left",
];

export const SVG_VIEW_SRC: Record<CharacterSvgView, string> = {
  front: "/characters/seq/aswin-000.webp",
  "front-right": "/characters/seq/aswin-045.webp",
  right: "/characters/seq/aswin-090.webp",
  "back-right": "/characters/seq/aswin-135.webp",
  back: "/characters/seq/aswin-180.webp",
  "back-left": "/characters/seq/aswin-225.webp",
  left: "/characters/seq/aswin-270.webp",
  "front-left": "/characters/seq/aswin-315.webp",
};

export const VIEW_COUNT = SVG_VIEW_ORDER.length; // 8 views (45° steps)
export const TWO_PI = Math.PI * 2;
export const STEP_RAD = TWO_PI / VIEW_COUNT; // π / 4 (45°)

export function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export function smoothstep(e0: number, e1: number, x: number) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function normalizeAngle(rad: number) {
  const m = rad % TWO_PI;
  return m < 0 ? m + TWO_PI : m;
}

export function viewToAngle(view: CharacterSvgView): number {
  const idx = SVG_VIEW_ORDER.indexOf(view);
  return Math.max(0, idx) * STEP_RAD;
}

export function angleToNearestView(rad: number): CharacterSvgView {
  const norm = normalizeAngle(rad);
  const idx = Math.round(norm / STEP_RAD) % VIEW_COUNT;
  return SVG_VIEW_ORDER[idx];
}

export interface SvgAvatarSim {
  // Continuous 360° turntable angle in radians (0°..360° across 8 aligned angles)
  angle: number;
  angularVelocity: number;
  lastReportedView: CharacterSvgView;

  // Eased 360° showcase sweep (double-click or programmatic view switch)
  sweepActive: boolean;
  sweepStart: number;
  sweepTarget: number;
  sweepElapsed: number;
  sweepDuration: number;

  // Pointer drag state
  pointerId: number | null;
  lockedAxis: "none" | "x" | "y";
  startX: number;
  startY: number;
  lastX: number;
  lastTime: number;

  // Natural smooth eyelid blink on Front view (0 = open, 1 = closed)
  blinkNextAt: number;
  blinkTimer: number;
  blinkDoublePending: boolean;
  blinkValue: number;
}

export function createSvgAvatarSim(initialView: CharacterSvgView): SvgAvatarSim {
  return {
    angle: viewToAngle(initialView),
    angularVelocity: 0,
    lastReportedView: initialView,

    sweepActive: false,
    sweepStart: 0,
    sweepTarget: 0,
    sweepElapsed: 0,
    sweepDuration: 2.4,

    pointerId: null,
    lockedAxis: "none",
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,

    blinkNextAt: 2.3,
    blinkTimer: -1,
    blinkDoublePending: false,
    blinkValue: 0,
  };
}

export interface SvgAvatarDomRefs {
  stage: HTMLDivElement;
  breathe: HTMLDivElement;
  floorShadow: HTMLDivElement | null;
  layers: Record<CharacterSvgView, HTMLDivElement | null>;
  blinkOverlay: SVGSVGElement | null;
  leftLidPath: SVGPathElement | null;
  rightLidPath: SVGPathElement | null;
  leftLashPath: SVGPathElement | null;
  rightLashPath: SVGPathElement | null;
}

function stepBlink(sim: SvgAvatarSim, dt: number) {
  if (sim.blinkTimer >= 0) {
    sim.blinkTimer += dt;
    const closeDur = 0.065;
    const holdDur = 0.028;
    const openDur = 0.095;
    const total = closeDur + holdDur + openDur;

    if (sim.blinkTimer < closeDur) {
      sim.blinkValue = smoothstep(0, closeDur, sim.blinkTimer);
    } else if (sim.blinkTimer < closeDur + holdDur) {
      sim.blinkValue = 1;
    } else if (sim.blinkTimer < total) {
      sim.blinkValue = 1 - smoothstep(closeDur + holdDur, total, sim.blinkTimer);
    } else {
      sim.blinkValue = 0;
      sim.blinkTimer = -1;
      if (sim.blinkDoublePending) {
        sim.blinkDoublePending = false;
        sim.blinkNextAt = 0.14;
      } else {
        sim.blinkNextAt = 2.6 + Math.random() * 2.8;
      }
    }
  } else {
    sim.blinkNextAt -= dt;
    if (sim.blinkNextAt <= 0) {
      sim.blinkTimer = 0;
      sim.blinkDoublePending = Math.random() < 0.24;
    }
  }
}

/**
 * Runs the 60fps 8-angle (45°-step) 360° turnaround sequence loop with silky
 * 3D perspective bridging, calm grounded breathing, and natural blinking.
 * Zero cursor-follow tilt/gaze.
 */
export function startSvgAvatarLoop(opts: {
  sim: SvgAvatarSim;
  getRefs: () => SvgAvatarDomRefs | null;
  getFlags: () => {
    visible: boolean;
    paused: boolean;
    autoSpin: boolean;
  };
  onViewChange: (view: CharacterSvgView) => void;
  registerWake?: (wake: (() => void) | null) => void;
}): () => void {
  const { sim, getRefs, getFlags, onViewChange, registerWake } = opts;

  let inViewport = true;
  let disposed = false;
  let rafId = 0;
  let lastNow = performance.now();
  let elapsed = 0;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const tick = (now: number) => {
    rafId = 0;
    if (disposed) return;

    const refs = getRefs();
    const { visible, paused, autoSpin } = getFlags();
    if (!refs || !inViewport || document.hidden || paused) return;

    const dt = Math.min(Math.max((now - lastNow) / 1000, 0), 0.05);
    lastNow = now;

    elapsed += dt;

    // 1. Update continuous 360° turntable angle across 8 aligned 45° poses
    if (sim.pointerId !== null && sim.lockedAxis === "x") {
      // Directly scrubbed by pointer drag
    } else if (sim.sweepActive) {
      sim.sweepElapsed += dt;
      const p = clamp(sim.sweepElapsed / sim.sweepDuration, 0, 1);
      sim.angle =
        sim.sweepStart + (sim.sweepTarget - sim.sweepStart) * easeInOutCubic(p);
      if (p >= 1) {
        sim.sweepActive = false;
        sim.angularVelocity = 0;
      }
    } else if (autoSpin && visible && !reducedMotion) {
      // Steady silky turntable rotation (~5.0s per full 360° revolution)
      const speed = 1.26;
      sim.angle += speed * dt;
      sim.angularVelocity = speed;
    } else if (Math.abs(sim.angularVelocity) > 0.03) {
      sim.angle += sim.angularVelocity * dt;
      sim.angularVelocity *= Math.exp(-3.4 * dt);
    } else {
      sim.angularVelocity = 0;
      // Gently settle onto the nearest of the 8 crisp poses (0°, 45°, 90°, ..., 315°)
      const nearest = Math.round(sim.angle / STEP_RAD) * STEP_RAD;
      const diff = nearest - sim.angle;
      if (Math.abs(diff) > 0.0006) {
        sim.angle += diff * Math.min(1, dt * 10);
      } else {
        sim.angle = nearest;
      }
    }

    const nearestView = angleToNearestView(sim.angle);
    if (nearestView !== sim.lastReportedView && !autoSpin) {
      sim.lastReportedView = nearestView;
      onViewChange(nearestView);
    }

    // 2. Natural eyelid blink + calm grounded breathing
    if (!reducedMotion) {
      stepBlink(sim, dt);
    }
    const idleBreath = reducedMotion ? 0 : Math.sin(elapsed * 1.5);
    const breathScaleX = 1 + idleBreath * 0.004;
    const breathScaleY = 1 + idleBreath * 0.007;
    const breathLiftY = -idleBreath * 1.0;
    refs.breathe.style.transform = `translate3d(0, ${breathLiftY.toFixed(2)}px, 0) scale3d(${breathScaleX.toFixed(4)}, ${breathScaleY.toFixed(4)}, 1)`;

    // 3. Continuous 8-angle sequenced 360° perspective transitions (every 45°)
    const norm = normalizeAngle(sim.angle);
    const stepPos = norm / STEP_RAD;
    const idxA = Math.floor(stepPos) % VIEW_COUNT;
    const idxB = (idxA + 1) % VIEW_COUNT;
    const t = stepPos - Math.floor(stepPos); // 0..1 within current 45° sector

    // Tight, crisp handoff across the 45° midpoint (zero prolonged ghosting)
    const s = smoothstep(0.36, 0.64, t);
    const isBlending = s > 0.004 && s < 0.996;

    // Coverage-balanced opacities keep the character solid through the brief handoff
    const opA = isBlending ? Math.pow(1 - s, 0.52) : s <= 0.004 ? 1 : 0;
    const opB = isBlending ? Math.pow(s, 0.52) : s >= 0.996 ? 1 : 0;

    // Subtle per-layer 3D perspective turn-bridge (flat stacking -> zero plane intersection)
    const maxBridgeDeg = 13;
    const rotA = t * maxBridgeDeg;
    const rotB = (t - 1) * maxBridgeDeg;

    const arcPx = 3.5;
    const txA = s * arcPx;
    const txB = -(1 - s) * arcPx;

    for (let i = 0; i < VIEW_COUNT; i++) {
      const key = SVG_VIEW_ORDER[i];
      const layer = refs.layers[key];
      if (!layer) continue;

      const isA = i === idxA && opA > 0.004;
      const isB = i === idxB && opB > 0.004;

      if (!isA && !isB) {
        layer.style.opacity = "0";
        layer.style.visibility = "hidden";
        continue;
      }

      const opacity = isA ? opA : opB;
      const rotY = isA ? rotA : rotB;
      const shiftX = isA ? txA : txB;
      const dominant = isA ? s <= 0.5 : s > 0.5;

      layer.style.visibility = "visible";
      layer.style.opacity = opacity.toFixed(4);
      layer.style.zIndex = dominant ? "3" : "2";
      layer.style.transform = `perspective(1150px) translate3d(${shiftX.toFixed(2)}px, 0, 0) rotateY(${rotY.toFixed(2)}deg)`;
    }

    // 4. Subtle calibrated eyelid blink overlay on Front View (0°)
    const distToFront = Math.min(norm, TWO_PI - norm);
    const frontProximity = 1 - smoothstep(0.14, 0.38, distToFront);
    const b = sim.blinkValue * frontProximity;

    if (refs.blinkOverlay) {
      refs.blinkOverlay.style.opacity = b > 0.02 ? "1" : "0";
      if (b > 0.02) {
        const lidDrop = 107.2 + b * 9.3;
        const arch = (1 - b * 0.65) * 1.4;

        if (refs.leftLidPath) {
          refs.leftLidPath.setAttribute(
            "d",
            `M179 105.5 Q190.5 103.5 202.5 106.5 L202 ${lidDrop.toFixed(2)} Q190.5 ${(lidDrop + arch).toFixed(2)} 179.5 ${(lidDrop - 0.4).toFixed(2)} Z`
          );
        }
        if (refs.rightLidPath) {
          refs.rightLidPath.setAttribute(
            "d",
            `M219.5 106.5 Q231 103.5 243 105.5 L242.5 ${(lidDrop - 0.4).toFixed(2)} Q231 ${(lidDrop + arch).toFixed(2)} 220 ${lidDrop.toFixed(2)} Z`
          );
        }
        if (refs.leftLashPath) {
          refs.leftLashPath.setAttribute(
            "d",
            `M180 ${(lidDrop - 0.3).toFixed(2)} Q190.5 ${(lidDrop + arch + 0.3).toFixed(2)} 201.5 ${(lidDrop - 0.1).toFixed(2)}`
          );
          refs.leftLashPath.style.opacity = clamp(b * 1.4, 0, 1).toFixed(2);
        }
        if (refs.rightLashPath) {
          refs.rightLashPath.setAttribute(
            "d",
            `M220.5 ${(lidDrop - 0.1).toFixed(2)} Q231 ${(lidDrop + arch + 0.3).toFixed(2)} 242 ${(lidDrop - 0.3).toFixed(2)}`
          );
          refs.rightLashPath.style.opacity = clamp(b * 1.4, 0, 1).toFixed(2);
        }
      }
    }

    // 5. Grounded floor contact shadow adjusts width smoothly across all 360°
    if (refs.floorShadow) {
      const stanceScaleX = 0.68 + 0.32 * Math.pow(Math.cos(sim.angle), 2);
      const shadowScaleY = 1 + idleBreath * 0.03;
      refs.floorShadow.style.transform = `scale(${stanceScaleX.toFixed(3)}, ${shadowScaleY.toFixed(3)})`;
    }

    rafId = requestAnimationFrame(tick);
  };

  const wake = () => {
    if (disposed || rafId || !inViewport || document.hidden || getFlags().paused) return;
    lastNow = performance.now();
    rafId = requestAnimationFrame(tick);
  };

  registerWake?.(wake);

  const initialRefs = getRefs();
  const io = new IntersectionObserver(
    ([entry]) => {
      inViewport = Boolean(entry?.isIntersecting);
      if (inViewport) {
        wake();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { rootMargin: "120px 0px" }
  );
  if (initialRefs?.stage) {
    io.observe(initialRefs.stage);
  }

  const onVisibility = () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else {
      wake();
    }
  };
  document.addEventListener("visibilitychange", onVisibility);

  wake();

  return () => {
    disposed = true;
    registerWake?.(null);
    cancelAnimationFrame(rafId);
    io.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
