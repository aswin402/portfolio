"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "rect" | "circle" | "pill";
}

/**
 * Kurohi-themed CSS shimmer skeleton (Obsidian Dark & Washi Light).
 * Uses pure GPU-composited CSS transform shimmer with zero JS loops,
 * and stops automatically under prefers-reduced-motion.
 */
export function Skeleton({
  className,
  variant = "rect",
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "kurohi-skeleton",
        variant === "circle" && "rounded-full",
        variant === "pill" && "rounded-full",
        variant === "rect" && "rounded-[2px]",
        className
      )}
      {...props}
    />
  );
}

export interface SkeletonImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "onLoad" | "onError"> {
  wrapperClassName?: string;
  skeletonClassName?: string;
  skeletonVariant?: "rect" | "circle" | "emblem";
  onLoad?: React.ReactEventHandler<HTMLImageElement>;
  onError?: React.ReactEventHandler<HTMLImageElement>;
}

/**
 * Drop-in image wrapper that renders a Kurohi shimmer skeleton until the
 * image finishes decoding, then unmounts the skeleton and fades the image in.
 * Already-cached images resolve synchronously on mount with zero flash.
 */
export function SkeletonImage({
  src,
  alt = "",
  className,
  wrapperClassName,
  skeletonClassName,
  skeletonVariant = "emblem",
  onLoad,
  onError,
  ...imgProps
}: SkeletonImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const srcKey = typeof src === "string" ? src : "";
  const isLoaded = loadedSrc === srcKey && srcKey !== "";

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0 && srcKey) {
      const id = window.requestAnimationFrame(() => setLoadedSrc(srcKey));
      return () => window.cancelAnimationFrame(id);
    }
  }, [srcKey]);

  const handleLoad: React.ReactEventHandler<HTMLImageElement> = (e) => {
    setLoadedSrc(srcKey);
    onLoad?.(e);
  };

  const handleError: React.ReactEventHandler<HTMLImageElement> = (e) => {
    setLoadedSrc(srcKey);
    onError?.(e);
  };

  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden",
        wrapperClassName
      )}
    >
      {!isLoaded && (
        <span
          aria-hidden="true"
          className={cn(
            "kurohi-skeleton pointer-events-none absolute inset-0 z-[1]",
            skeletonVariant === "circle" && "rounded-full",
            skeletonVariant === "emblem" &&
              "m-[8%] rounded-full",
            skeletonVariant === "rect" && "rounded-[2px]",
            skeletonClassName
          )}
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        className={cn(
          "transition-opacity duration-300 ease-out",
          isLoaded ? "opacity-100" : "opacity-0",
          className
        )}
        {...imgProps}
      />
    </span>
  );
}
