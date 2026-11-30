"use client";

import React from "react";
import { PROFILE } from "@/data/portfolio";
import { EmailCopyButton } from "./SiteHeader";

export function SiteFooter() {
  return (
    <div className="footer-reveal">
      <footer className="site-footer" aria-label="Footer">
        <div className="footer-contact" aria-label="Footer contact links">
          <EmailCopyButton className="footer-email" />
          <a
            className="social-link social-link--github footer-social"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            data-click-bounce=""
          />
          <a
            className="social-link social-link--linkedin footer-social"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            data-click-bounce=""
          />
        </div>

        {/* Giant Modular Interactive AV Monogram */}
        <svg
          aria-hidden="true"
          className="footer-logo"
          data-click-burst=""
          fill="none"
          viewBox="0 0 27 22"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g className="footer-logo__part footer-logo__part--s">
            <path d="M5 0H9.4L12.4 13.2H8.8L7.2 6.2L5.6 13.2H2L5 0Z" fill="currentColor" />
            <path
              d="M1.5 15.4H12.9L14.4 22H10.4L9.7 18.6H4.7L4 22H0L1.5 15.4Z"
              fill="currentColor"
            />
            <rect className="footer-logo__hit" x="0" y="0" width="14.4" height="22" />
          </g>
          <g className="footer-logo__part footer-logo__part--zero">
            <path
              d="M12.6 0H16.6L19.8 14.1L23 0H27L22 22H17.6L12.6 0Z"
              fill="currentColor"
            />
            <rect className="footer-logo__hit" x="12.6" y="0" width="14.4" height="22" />
          </g>
        </svg>

        <p className="footer-year" data-click-burst="">
          ASWIN VISHAL A · 2026
        </p>
      </footer>
    </div>
  );
}
