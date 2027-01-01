"use client";

import { useEffect, useId, useState } from "react";
import { motion } from "motion/react";
import * as opentype from "opentype.js";
import { cn } from "@/lib/utils";
import { Skeleton } from "./skeleton";

export interface SignatureProps {
  /** Text to generate signature for */
  text?: string;
  /** Color of the signature path */
  color?: string;
  /** Font size of the signature */
  fontSize?: number;
  /** Animation duration in seconds */
  duration?: number;
  /** Delay before animation starts in seconds */
  delay?: number;
  /** Per-letter stagger delay in seconds */
  stagger?: number;
  /** Additional CSS classes */
  className?: string;
  /** Only animate when in view */
  inView?: boolean;
  /** Only animate once */
  once?: boolean;
  /** Custom font URL to load */
  fontUrl?: string;
}

interface GlyphStroke {
  id: string;
  d: string;
  order: number;
}

export function Signature({
  text = "Signature",
  color = "currentColor",
  fontSize = 36,
  duration = 1.35,
  delay = 0,
  stagger = 0.12,
  className,
  inView = false,
  once = true,
  fontUrl,
}: SignatureProps) {
  const [paths, setPaths] = useState<GlyphStroke[]>([]);
  const [width, setWidth] = useState<number>(300);
  const [loading, setLoading] = useState(true);
  const height = Math.round(fontSize * 2.1);
  const horizontalPadding = fontSize * 0.16;
  const baseline = Math.round(fontSize * 1.42);
  const maskId = `signature-reveal-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        let font: opentype.Font | undefined;
        const fontPaths = fontUrl
          ? [fontUrl]
          : [
              "/LastoriaBoldRegular.otf",
              "https://www.componentry.fun/LastoriaBoldRegular.otf",
            ];

        for (const path of fontPaths) {
          try {
            const res = await fetch(path, { signal: controller.signal });
            if (!res.ok) continue;
            const buffer = await res.arrayBuffer();
            font = opentype.parse(buffer);
            break;
          } catch {
            if (controller.signal.aborted) return;
          }
        }

        if (!font || controller.signal.aborted) {
          return;
        }

        let x = horizontalPadding;
        const newPaths: GlyphStroke[] = [];
        let order = 0;

        for (const char of text) {
          const glyph = font.charToGlyph(char);
          const path = glyph.getPath(x, baseline, fontSize);
          const data = path.toPathData(3);
          if (data) {
            newPaths.push({
              id: `${char}-${Math.round(x)}-${order}`,
              d: data,
              order,
            });
            order += 1;
          }

          const advanceWidth = glyph.advanceWidth ?? font.unitsPerEm;
          x += advanceWidth * (fontSize / font.unitsPerEm);
        }

        if (controller.signal.aborted) return;
        setPaths(newPaths);
        setWidth(Math.max(120, Math.ceil(x + horizontalPadding)));
        setLoading(false);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Signature component font load error:", error);
        setPaths([]);
        setWidth(text.length * fontSize * 0.6);
        setLoading(false);
      }
    }

    load();
    return () => {
      controller.abort();
    };
  }, [text, fontSize, baseline, horizontalPadding, fontUrl]);

  const variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1 },
  };

  if (loading && paths.length === 0) {
    const estWidth = Math.max(160, Math.min(340, Math.round(text.length * fontSize * 0.52)));
    return (
      <span
        role="status"
        aria-label={`Loading ${text}`}
        className={cn("inline-flex items-center justify-center", className)}
        style={{ width: estWidth, height }}
      >
        <Skeleton
          variant="pill"
          className="w-[84%] opacity-75"
          style={{ height: Math.max(22, Math.round(fontSize * 0.62)) }}
        />
      </span>
    );
  }

  return (
    <motion.svg
      key={`${text}-${paths.length}`}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      role="img"
      aria-label={text}
      className={cn("overflow-visible max-w-full h-auto", className)}
      initial="hidden"
      whileInView={inView ? "visible" : undefined}
      animate={inView ? undefined : "visible"}
      viewport={{ once }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {paths.map((stroke) => (
            <motion.path
              key={stroke.id}
              d={stroke.d}
              stroke="white"
              strokeWidth={fontSize * 0.24}
              fill="none"
              variants={variants}
              transition={{
                pathLength: {
                  delay: delay + stroke.order * stagger,
                  duration,
                  ease: "easeInOut",
                },
                opacity: {
                  delay: delay + stroke.order * stagger + 0.01,
                  duration: 0.01,
                },
              }}
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </mask>
      </defs>

      {paths.map((stroke) => (
        <motion.path
          key={stroke.id}
          d={stroke.d}
          stroke={color}
          strokeWidth={1.75}
          fill="none"
          variants={variants}
          transition={{
            pathLength: {
              delay: delay + stroke.order * stagger,
              duration,
              ease: "easeInOut",
            },
            opacity: {
              delay: delay + stroke.order * stagger + 0.01,
              duration: 0.01,
            },
          }}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="butt"
          strokeLinejoin="round"
        />
      ))}

      <g mask={`url(#${maskId})`}>
        {paths.map((stroke) => (
          <path key={stroke.id} d={stroke.d} fill={color} />
        ))}
      </g>
    </motion.svg>
  );
}
