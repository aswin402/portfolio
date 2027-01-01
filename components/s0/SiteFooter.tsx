"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import ParticleRays from "@/components/ui/ParticleRays";
import { Signature } from "@/components/ui/signature";
import { EmailCopyButton } from "./SiteHeader";

interface SiteFooterProps {
  onConnect?: () => void;
}

export function SiteFooter({ onConnect }: SiteFooterProps) {
  const revealRef = useRef<HTMLDivElement>(null);
  const [sigPlayKey, setSigPlayKey] = useState(0);
  const [footerInView, setFooterInView] = useState(false);

  // Trigger calligraphic signature animation when the homepage curtain footer scrolls into view
  useEffect(() => {
    const el = revealRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          setFooterInView(true);
          setSigPlayKey((k) => (k === 0 ? 1 : k));
        }
      },
      { threshold: [0, 0.2, 0.5] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={revealRef} className="footer-reveal">
      <footer className="site-footer" aria-label="Footer">
        <div className="footer-rays-bg" aria-hidden="true">
          <ParticleRays
            color="#ff4d3d"
            particleColor="#ff9270"
            intensity={1}
            spread={1}
            length={1}
            originX={0.5}
            angle={0}
            rayCount={12}
            particleCount={16500}
            particleSize={1}
            speed={1}
            sparkle={1}
            hoverRadius={0.16}
            rippleStrength={1}
            rippleSpeed={1}
            intro={true}
            introDuration={1.6}
          />
        </div>

        <div className="footer-main">
          <div className="footer-contact" aria-label="Footer contact links">
            <EmailCopyButton className="footer-email" />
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
