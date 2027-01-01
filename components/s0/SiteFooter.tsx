"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { PROFILE } from "@/data/portfolio";
import { GmailCopyIconButton } from "./SiteHeader";

const ParticleRays = dynamic(() => import("@/components/ui/ParticleRays"), {
  ssr: false,
});
const Signature = dynamic(
  () => import("@/components/ui/signature").then((m) => m.Signature),
  { ssr: false }
);

interface SiteFooterProps {
  onConnect?: () => void;
}

export function SiteFooter({ onConnect }: SiteFooterProps) {
  const revealRef = useRef<HTMLDivElement>(null);
  const [sigPlayKey, setSigPlayKey] = useState(0);
  const [footerInView, setFooterInView] = useState(false);
  const [raysMounted, setRaysMounted] = useState(false);

  // Because .site-footer is `position: fixed; inset: 0`, observe the in-flow
  // `.footer-reveal` spacer so ParticleRays WebGL2 ONLY mounts near the bottom
  // of the page — never simultaneously with the Hero 3D WebGL context.
  useEffect(() => {
    const el = revealRef.current;
    if (!el) return;

    const raysIo = new IntersectionObserver(
      ([entry]) => {
        setRaysMounted(Boolean(entry?.isIntersecting));
      },
      { rootMargin: "320px 0px" }
    );
    raysIo.observe(el);

    const sigIo = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          setFooterInView(true);
          setSigPlayKey((k) => (k === 0 ? 1 : k));
        }
      },
      { threshold: [0, 0.2, 0.5] }
    );
    sigIo.observe(el);

    return () => {
      raysIo.disconnect();
      sigIo.disconnect();
    };
  }, []);

  return (
    <div ref={revealRef} className="footer-reveal">
      <footer className="site-footer" aria-label="Footer">
        <div className="footer-rays-bg" aria-hidden="true">
          {raysMounted && (
            <ParticleRays
              color="#ff4d3d"
              particleColor="#ff9270"
              intensity={1.06}
              spread={1}
              length={1}
              originX={0.5}
              angle={0}
              rayCount={12}
              particleCount={7500}
              particleSize={1.12}
              speed={1}
              sparkle={1}
              hoverRadius={0.16}
              rippleStrength={1}
              rippleSpeed={1}
              intro={true}
              introDuration={1.4}
            />
          )}
        </div>

        <div className="footer-main">
          <div className="footer-contact" aria-label="Footer contact links">
            <GmailCopyIconButton className="footer-social" />
            <a
              className="social-link social-link--github footer-social"
              href={PROFILE.github}
              target="_blank" rel="noopener noreferrer"
              aria-label="GitHub"
              data-click-bounce=""
            />
            <a
              className="social-link social-link--linkedin footer-social"
              href={PROFILE.linkedin}
              target="_blank" rel="noopener noreferrer"
              aria-label="LinkedIn"
              data-click-bounce=""
            />
          </div>

          <button
            type="button"
            onClick={onConnect}
            className="footer-signature-btn"
            aria-label="Let's Connect — go to Get in touch form"
            data-click-bounce=""
          >
            <span className="footer-signature-btn__inner">
              {footerInView ? (
                <Signature
                  key={sigPlayKey}
                  text="Let's Connect"
                  color="currentColor"
                  fontSize={48}
                  duration={1.15}
                  stagger={0.08}
                  inView={false}
                />
              ) : (
                <span className="sr-only">Let&apos;s Connect</span>
              )}
              <svg
                className="footer-signature-btn__arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
}
