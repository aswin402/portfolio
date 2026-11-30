"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

export type CharacterSvgView = "front" | "left" | "back" | "right";
export type CharacterViewMode = CharacterSvgView | "auto";

const VIEW_ORDER: CharacterSvgView[] = ["front", "left", "back", "right"];

const VIEW_SRC: Record<CharacterSvgView, string> = {
  front: "/characters/aswin-front.svg",
  left: "/characters/aswin-left.svg",
  back: "/characters/aswin-back.svg",
  right: "/characters/aswin-right.svg",
};

interface HeroCharacterSVGProps {
  visible: boolean;
  cursorEngaged: boolean;
  viewMode: CharacterViewMode;
  onSelectView: (view: CharacterSvgView) => void;
}

/**
 * Crisp multi-layer vector SVG hero character synced pixel-for-pixel with the
 * Three.js 3D carousel center rect (--intro-reveal-*).
 *
 * Features:
 * - All 4 vector turnaround views (FRONT / LEFT / BACK / RIGHT) pre-rendered
 *   with zero raster pixelation at any Retina/4K DPR
 * - Interactive horizontal drag-to-turnaround + double-click 360° showcase sweep
 * - Subtle 3D CSS perspective parallax driven by --hero-cursor-x / --hero-cursor-y
 * - Calm grounded breathing motion + natural periodic anime eyelid blink on Front View
 */
export function HeroCharacterSVG({
  visible,
  cursorEngaged,
  viewMode,
  onSelectView,
}: HeroCharacterSVGProps) {
  const [autoIndex, setAutoIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragTiltDeg, setDragTiltDeg] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);

  const dragStateRef = useRef<{
    pointerId: number | null;
    pointerType: string;
    startX: number;
    startY: number;
    lockedAxis: "none" | "x" | "y";
    startIndex: number;
    currentIndex: number;
  }>({
    pointerId: null,
    pointerType: "",
    startX: 0,
    startY: 0,
    lockedAxis: "none",
    startIndex: 0,
    currentIndex: 0,
  });

  const showcaseTimersRef = useRef<number[]>([]);

  const activeView: CharacterSvgView =
    viewMode === "auto" ? VIEW_ORDER[autoIndex] : viewMode;
  const activeIndex = VIEW_ORDER.indexOf(activeView);

  // Clean auto-turntable cycle when "SPIN" mode is selected
  useEffect(() => {
    if (viewMode !== "auto" || !visible) return;
    const id = window.setInterval(() => {
      setAutoIndex((i) => (i + 1) % VIEW_ORDER.length);
    }, 1050);
    return () => window.clearInterval(id);
  }, [viewMode, visible]);

  // Natural anime eyelid blink on Front View (periodic blink with occasional double-blink)
  useEffect(() => {
    if (!visible || activeView !== "front") return;
    let cancelled = false;
    const timers: number[] = [];

    const scheduleNext = () => {
      const delay = 2900 + Math.random() * 2600;
      const t1 = window.setTimeout(() => {
        if (cancelled) return;
        setIsBlinking(true);
        const t2 = window.setTimeout(() => {
          if (cancelled) return;
          setIsBlinking(false);
          // 22% chance of crisp natural double-blink
          if (Math.random() < 0.22) {
            const t3 = window.setTimeout(() => {
              if (cancelled) return;
              setIsBlinking(true);
              const t4 = window.setTimeout(() => {
                if (cancelled) return;
                setIsBlinking(false);
                scheduleNext();
              }, 115);
              timers.push(t4);
            }, 130);
            timers.push(t3);
          } else {
            scheduleNext();
          }
        }, 125);
        timers.push(t2);
      }, delay);
      timers.push(t1);
    };

    scheduleNext();
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
      setIsBlinking(false);
    };
  }, [visible, activeView]);

  useEffect(() => {
    const timers = showcaseTimersRef.current;
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const clearShowcaseTimers = useCallback(() => {
    showcaseTimersRef.current.forEach((t) => window.clearTimeout(t));
    showcaseTimersRef.current = [];
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!visible) return;
      clearShowcaseTimers();
      const idx = VIEW_ORDER.indexOf(activeView);
      const isTouch = e.pointerType === "touch";
      dragStateRef.current = {
        pointerId: e.pointerId,
        pointerType: e.pointerType,
        startX: e.clientX,
        startY: e.clientY,
        lockedAxis: isTouch ? "none" : "x",
        startIndex: idx,
        currentIndex: idx,
      };
      if (!isTouch) {
        setIsDragging(true);
        setDragTiltDeg(0);
        e.currentTarget.setPointerCapture(e.pointerId);
        e.stopPropagation();
      }
    },
    [visible, activeView, clearShowcaseTimers]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const ds = dragStateRef.current;
      if (ds.pointerId !== e.pointerId) return;
      const dx = e.clientX - ds.startX;
      const dy = e.clientY - ds.startY;

      if (ds.lockedAxis === "none") {
        if (Math.hypot(dx, dy) < 8) return;
        if (Math.abs(dy) >= Math.abs(dx)) {
          ds.lockedAxis = "y";
          ds.pointerId = null;
          return;
        }
        ds.lockedAxis = "x";
        setIsDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }

      if (ds.lockedAxis !== "x") return;

      // Every 68px of horizontal drag smoothly steps 90° around the 4-view turnaround!
      const rawStep = dx / 68;
      const stepDelta = Math.round(rawStep);
      const frac = rawStep - stepDelta;
      setDragTiltDeg(Math.max(-22, Math.min(22, frac * 34)));

      const nextIdx =
        (((ds.startIndex - stepDelta) % VIEW_ORDER.length) + VIEW_ORDER.length) %
        VIEW_ORDER.length;
      if (nextIdx !== ds.currentIndex) {
        ds.currentIndex = nextIdx;
        onSelectView(VIEW_ORDER[nextIdx]);
      }
      e.stopPropagation();
    },
    [onSelectView]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const ds = dragStateRef.current;
      if (ds.pointerId !== e.pointerId) return;
      const wasHorizontal = ds.lockedAxis === "x";
      ds.pointerId = null;
      ds.lockedAxis = "none";
      setIsDragging(false);
      setDragTiltDeg(0);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      if (wasHorizontal) {
        e.stopPropagation();
      }
    },
    []
  );

  const handleDoubleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!visible) return;
      e.stopPropagation();
      clearShowcaseTimers();
      // Play a crisp 360° turnaround sweep across all 4 SVG views
      const start = activeIndex;
      [1, 2, 3, 4].forEach((offset, i) => {
        const id = window.setTimeout(() => {
          onSelectView(VIEW_ORDER[(start + offset) % VIEW_ORDER.length]);
        }, (i + 1) * 260);
        showcaseTimersRef.current.push(id);
      });
    },
    [visible, activeIndex, onSelectView, clearShowcaseTimers]
  );

  return (
    <div
      className={`hero-svg-stage${visible ? " hero-svg-stage--visible" : ""}${
        cursorEngaged ? " hero-svg-stage--engaged" : ""
      }${isDragging ? " hero-svg-stage--dragging" : ""}`}
      aria-label="Interactive vector character — drag horizontally to rotate 4 turnaround views or double-click to spin"
    >
      <div
        className="hero-svg-rig"
        style={
          dragTiltDeg !== 0
            ? ({
                ["--svg-drag-tilt"]: `${dragTiltDeg.toFixed(2)}deg`,
              } as React.CSSProperties)
            : undefined
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={handleDoubleClick}
      >
        {/* Grounded studio floor contact shadow beneath shoes */}
        <div className="hero-svg-shadow" aria-hidden="true" />

        {/* Organic breathing container anchored at shoe soles */}
        <div className="hero-svg-breathe">
          {VIEW_ORDER.map((view) => {
            const isActive = view === activeView;
            return (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={view}
                src={VIEW_SRC[view]}
                alt={
                  isActive
                    ? `Aswin stylized anime vector avatar — ${view} view`
                    : ""
                }
                aria-hidden={!isActive}
                draggable={false}
                className={`hero-svg-layer${
                  isActive ? " hero-svg-layer--active" : ""
                }`}
              />
            );
          })}

          {/* Crisp calibrated anime eyelid blink overlay on Front View */}
          <svg
            className={`hero-svg-blink-overlay${
              activeView === "front" && isBlinking
                ? " hero-svg-blink-overlay--closed"
                : ""
            }`}
            viewBox="0 0 420 1000"
            aria-hidden="true"
          >
            {/* Left eye eyelid closure (exact measured Front SVG eye bounds: x 181..201, y 107..118) */}
            <g className="hero-svg-eyelid">
              <path
                d="M180 106 Q191 104 202 108 L201 117 Q191 119 181 116 Z"
                fill="#e19a74"
              />
              <path
                d="M181 114 Q191 116.5 200.5 114.5"
                fill="none"
                stroke="#121115"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </g>
            {/* Right eye eyelid closure (exact measured Front SVG eye bounds: x 221..241, y 107..118) */}
            <g className="hero-svg-eyelid">
              <path
                d="M220 108 Q231 104 242 106 L241 116 Q231 119 221 117 Z"
                fill="#e19a74"
              />
              <path
                d="M221.5 114.5 Q231 116.5 241 114"
                fill="none"
                stroke="#121115"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
