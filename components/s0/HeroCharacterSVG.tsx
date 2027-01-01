"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CharacterSvgView,
  CharacterViewMode,
  SVG_VIEW_ORDER,
  SVG_VIEW_SRC,
  TWO_PI,
  angleToNearestView,
  clamp,
  createSvgAvatarSim,
  normalizeAngle,
  startSvgAvatarLoop,
  viewToAngle,
} from "@/lib/svg-avatar-sequence";

export type { CharacterSvgView, CharacterViewMode };

interface HeroCharacterSVGProps {
  visible: boolean;
  cursorEngaged: boolean;
  paused?: boolean;
  viewMode: CharacterViewMode;
  onSelectView: (view: CharacterSvgView) => void;
}

/**
 * Crisp 8-Angle (45°-step) 360° Sequenced Anime Character Turntable.
 * Preserves the exact flat cel-shaded anime SVG aesthetic across all 8 angles
 * (0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°) with silky 3D perspective
 * transitions, grounded breathing, and natural eyelid blinking.
 */
export function HeroCharacterSVG({
  visible,
  cursorEngaged,
  paused = false,
  viewMode,
  onSelectView,
}: HeroCharacterSVGProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const breatheRef = useRef<HTMLDivElement>(null);
  const floorShadowRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Record<CharacterSvgView, HTMLDivElement | null>>({
    front: null,
    "front-right": null,
    right: null,
    "back-right": null,
    back: null,
    "back-left": null,
    left: null,
    "front-left": null,
  });

  const blinkOverlayRef = useRef<SVGSVGElement>(null);
  const leftLidRef = useRef<SVGPathElement>(null);
  const rightLidRef = useRef<SVGPathElement>(null);
  const leftLashRef = useRef<SVGPathElement>(null);
  const rightLashRef = useRef<SVGPathElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [frontLoaded, setFrontLoaded] = useState(false);
  const frontImgRef = useRef<HTMLImageElement>(null);
  // Only load & decode the 7 side/back 360° views once the user interacts or selects another view
  const [turntableArmed, setTurntableArmed] = useState(viewMode !== "front");
  const wakeLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const img = frontImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const id = window.requestAnimationFrame(() => setFrontLoaded(true));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  const isAutoSpin = viewMode === "auto";
  const allViewsMounted = turntableArmed || viewMode !== "front";
  const mountedViews: CharacterSvgView[] = allViewsMounted
    ? SVG_VIEW_ORDER
    : ["front"];

  const flagsRef = useRef({
    visible,
    paused,
    autoSpin: isAutoSpin,
  });
  const onSelectViewRef = useRef(onSelectView);

  useEffect(() => {
    flagsRef.current = { visible, paused, autoSpin: isAutoSpin };
    if (!paused) wakeLoopRef.current?.();
  }, [visible, paused, isAutoSpin]);

  useEffect(() => {
    onSelectViewRef.current = onSelectView;
  }, [onSelectView]);

  const simRef = useRef(
    createSvgAvatarSim(viewMode === "auto" ? "front" : viewMode)
  );

  // Sync external canonical view selection smoothly
  useEffect(() => {
    if (viewMode === "auto") return;
    const sim = simRef.current;
    if (sim.pointerId !== null || sim.sweepActive) return;
    const desired = viewToAngle(viewMode);
    const curNorm = normalizeAngle(sim.angle);
    let delta = desired - curNorm;
    if (delta > Math.PI) delta -= TWO_PI;
    if (delta < -Math.PI) delta += TWO_PI;
    if (Math.abs(delta) > 0.25) {
      sim.sweepActive = true;
      sim.sweepStart = sim.angle;
      sim.sweepTarget = sim.angle + delta;
      sim.sweepElapsed = 0;
      sim.sweepDuration = 0.55;
    }
  }, [viewMode]);

  // Run 60fps 8-angle 360° sequence & breathing loop
  useEffect(() => {
    return startSvgAvatarLoop({
      sim: simRef.current,
      getRefs: () => {
        if (!stageRef.current || !breatheRef.current) {
          return null;
        }
        return {
          stage: stageRef.current,
          breathe: breatheRef.current,
          floorShadow: floorShadowRef.current,
          layers: layerRefs.current,
          blinkOverlay: blinkOverlayRef.current,
          leftLidPath: leftLidRef.current,
          rightLidPath: rightLidRef.current,
          leftLashPath: leftLashRef.current,
          rightLashPath: rightLashRef.current,
        };
      },
      getFlags: () => flagsRef.current,
      onViewChange: (view) => onSelectViewRef.current(view),
      registerWake: (fn) => {
        wakeLoopRef.current = fn;
      },
    });
  }, []);

  // Arm remaining 7 angles on first hover/touch so dragging 360° is instantaneous
  const armTurntable = useCallback(() => {
    setTurntableArmed(true);
  }, []);

  // Smooth horizontal drag-to-rotate 360° with touch vertical-scroll axis lock
  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!visible) return;
      setTurntableArmed(true);
      const sim = simRef.current;
      sim.sweepActive = false;
      sim.angularVelocity = 0;

      const isTouch = e.pointerType === "touch";
      sim.pointerId = e.pointerId;
      sim.lockedAxis = isTouch ? "none" : "x";
      sim.startX = e.clientX;
      sim.startY = e.clientY;
      sim.lastX = e.clientX;
      sim.lastTime = performance.now();

      if (!isTouch) {
        if (flagsRef.current.autoSpin) {
          onSelectViewRef.current(angleToNearestView(sim.angle));
        }
        setIsDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        e.stopPropagation();
      }
    },
    [visible]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const sim = simRef.current;
      if (sim.pointerId !== e.pointerId) return;

      const dxTotal = e.clientX - sim.startX;
      const dyTotal = e.clientY - sim.startY;

      if (sim.lockedAxis === "none") {
        if (Math.hypot(dxTotal, dyTotal) < 8) return;
        if (Math.abs(dyTotal) >= Math.abs(dxTotal)) {
          sim.lockedAxis = "y";
          sim.pointerId = null;
          return;
        }
        sim.lockedAxis = "x";
        if (flagsRef.current.autoSpin) {
          onSelectViewRef.current(angleToNearestView(sim.angle));
        }
        setIsDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }

      if (sim.lockedAxis !== "x") return;

      const now = performance.now();
      const dt = Math.max(8, now - sim.lastTime) / 1000;
      const dx = e.clientX - sim.lastX;
      const radDelta = (dx / 260) * TWO_PI;

      sim.angle += radDelta;
      sim.angularVelocity = clamp(radDelta / dt, -9.5, 9.5);
      sim.lastX = e.clientX;
      sim.lastTime = now;
      e.stopPropagation();
    },
    []
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const sim = simRef.current;
      if (sim.pointerId !== e.pointerId) return;
      const wasHorizontal = sim.lockedAxis === "x";
      sim.pointerId = null;
      sim.lockedAxis = "none";
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      if (wasHorizontal) {
        e.stopPropagation();
      }
    },
    []
  );

  // Double-click triggers a smooth full 360° showcase revolution through all 8 angles
  const handleDoubleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!visible) return;
      e.stopPropagation();
      setTurntableArmed(true);
      const sim = simRef.current;
      sim.angularVelocity = 0;
      sim.sweepActive = true;
      sim.sweepStart = sim.angle;
      sim.sweepTarget = sim.angle + TWO_PI;
      sim.sweepElapsed = 0;
      sim.sweepDuration = 2.4;
    },
    [visible]
  );

  return (
    <div
      ref={stageRef}
      className={`hero-svg-stage${visible ? " hero-svg-stage--visible" : ""}${
        cursorEngaged ? " hero-svg-stage--engaged" : ""
      }${isDragging ? " hero-svg-stage--dragging" : ""}`}
      aria-label="Interactive 8-angle 360-degree character — drag horizontally to rotate or double-click to spin"
    >
      {/* Grounded studio floor contact shadow beneath shoes */}
      <div
        ref={floorShadowRef}
        className="hero-svg-shadow"
        aria-hidden="true"
      />

      {/* Interactive character rig (no cursor tilt/follow) */}
      <div
        className="hero-svg-rig"
        onPointerEnter={armTurntable}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={handleDoubleClick}
      >
        {/* Grounded organic breathing container anchored at shoe soles */}
        <div ref={breatheRef} className="hero-svg-breathe">
          {!frontLoaded && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <Skeleton
                variant="pill"
                className="w-[46%] h-[78%] opacity-40"
              />
            </div>
          )}
          {mountedViews.map((view) => (
            <div
              key={view}
              ref={(el) => {
                layerRefs.current[view] = el;
              }}
              className="hero-svg-view-slot"
              style={{
                opacity: view === "front" ? 1 : 0,
                visibility: view === "front" ? "visible" : "hidden",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={view === "front" ? frontImgRef : undefined}
                src={SVG_VIEW_SRC[view]}
                alt={
                  view === "front"
                    ? "Aswin stylized anime developer character"
                    : ""
                }
                aria-hidden={view !== "front"}
                decoding="async"
                fetchPriority={view === "front" ? "high" : "low"}
                draggable={false}
                onLoad={view === "front" ? () => setFrontLoaded(true) : undefined}
                onError={view === "front" ? () => setFrontLoaded(true) : undefined}
                className={`hero-svg-layer${
                  view === "front"
                    ? ` transition-opacity duration-300 ${
                        frontLoaded ? "opacity-100" : "opacity-0"
                      }`
                    : ""
                }`}
              />

              {/* Subtle calibrated eyelid blink overlay on Front view only */}
              {view === "front" && (
                <svg
                  ref={blinkOverlayRef}
                  className="hero-svg-eye-overlay"
                  viewBox="0 0 420 1000"
                  style={{ opacity: 0 }}
                  aria-hidden="true"
                >
                  <path ref={leftLidRef} fill="#de9671" />
                  <path ref={rightLidRef} fill="#de9671" />
                  <path
                    ref={leftLashRef}
                    fill="none"
                    stroke="#121115"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                  <path
                    ref={rightLashRef}
                    fill="none"
                    stroke="#121115"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
