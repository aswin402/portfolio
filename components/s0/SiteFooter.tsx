"use client";

import React from "react";
import { PROFILE } from "@/data/portfolio";
import { EmailCopyButton } from "./SiteHeader";

export function SiteFooter() {
  return (
    <div className="footer-reveal">
      <footer className="site-footer" aria-label="Footer">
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

          <p className="footer-year">Aswin Vishal A — 2026</p>
        </div>
      </footer>
    </div>
  );
}
