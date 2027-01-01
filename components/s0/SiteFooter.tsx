"use client";

import React from "react";
import { PROFILE } from "@/data/portfolio";
import ParticleRays from "@/components/ui/ParticleRays";
import { EmailCopyButton } from "./SiteHeader";

export function SiteFooter() {
  return (
    <div className="footer-reveal">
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

          {/* Borderless Japanese Neo-Traditional AV Brand Logo */}
          <div className="footer-brand-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/kurohi/aswin-logo-dark.webp"
              alt="Aswin Vishal A Japanese Neo-Traditional AV Logo"
              className="footer-brand-logo__img"
            />
          </div>

          <p className="footer-year">Aswin Vishal A</p>
        </div>
      </footer>
    </div>
  );
}
