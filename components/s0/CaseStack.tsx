"use client";

import React, { useEffect, useRef } from "react";
import { CASE_STUDIES, CaseStudy } from "@/data/portfolio";
import {
  CaseCoverVisual,
  DesignSystemWall,
  InteractiveReel3D,
  LiveAsciiHudCanvas,
  ScreensStackVisual,
  SpatialARDeck,
} from "./CaseVisuals";

function renderTitleWithVariant(
  title: string,
  variant: CaseStudy["titleVariant"],
  splitLines = true
) {
  const words = title.trim().split(" ");
  if (variant === "editorial" && words.length >= 2) {
    const last = words[words.length - 1];
    const head = words.slice(0, -1).join(" ");
    if (splitLines) {
      return (
        <>
          <span className="case-title-line">{head}</span>
          <span className="case-title-line">
            <em className="case-title-italic">{last}</em>
          </span>
        </>
      );
    }
    return (
      <>
        {head} <em className="case-title-italic">{last}</em>
      </>
    );
  }
  if (splitLines && words.length >= 3) {
    const mid = Math.ceil(words.length / 2);
    return (
      <>
        <span className="case-title-line">{words.slice(0, mid).join(" ")}</span>
        <span className="case-title-line">{words.slice(mid).join(" ")}</span>
      </>
    );
  }
  return <span className="case-title-line">{title}</span>;
}

function RevealParagraph({
  text,
  className,
  kicker,
  kickerTone,
  highlight,
  indexOffset = 0,
}: {
  text: string;
  className?: string;
  kicker?: string;
  kickerTone?: "red";
  highlight?: string;
  indexOffset?: number;
}) {
  const renderHighlighted = (chunk: string) => {
    if (!highlight) return chunk;
    const idx = chunk.indexOf(highlight);
    if (idx < 0) return chunk;
    return (
      <>
        {chunk.slice(0, idx)}
        <span className="rp-highlight">{highlight}</span>
        {chunk.slice(idx + highlight.length)}
      </>
    );
  };

  // Split into natural sentence/clause segments for crisp 3D flip-in cadence
  const sentences = text
    .split(/(?<=[.!?—])\s+/)
    .filter(Boolean);

  return (
    <p className={className}>
      {kicker && (
        <span
          className={`case-story__kicker${
            kickerTone ? ` case-story__kicker--${kickerTone}` : ""
          }`}
          style={{ ["--rp-i" as string]: indexOffset }}
        >
          {kicker}
        </span>
      )}
      {sentences.map((line, i) => (
        <span
          key={i}
          className="rp-line"
          style={{ ["--rp-i" as string]: indexOffset + (kicker ? 1 : 0) + i }}
        >
          {renderHighlighted(line)}
        </span>
      ))}
    </p>
  );
}

function parseStatNumber(value: string) {
  const m = value.match(/^(\D*?)(\d+(?:\.\d+)?)(\D*)$/);
  if (!m) return null;
  const [, pre, numStr, post] = m;
  const dot = numStr.indexOf(".");
  return {
    pre,
    post,
    num: parseFloat(numStr),
    decimals: dot < 0 ? 0 : numStr.length - dot - 1,
  };
}

interface CaseStackProps {
  openCaseIndex: number | null;
  onOpenCase: (index: number) => void;
  onSwitchCase: (index: number) => void;
}

export function CaseStack({
  openCaseIndex,
  onOpenCase,
  onSwitchCase,
}: CaseStackProps) {
  const stackRef = useRef<HTMLDivElement>(null);

  // Scroll-triggered .is-in + animated counting numbers inside opened case study
  useEffect(() => {
    if (openCaseIndex === null) return;
    const root = stackRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>(
      ".case-story__row, .case-story__coda, .case-stats__cell"
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const countedSet = new WeakSet<HTMLElement>();
    const rafIds = new Set<number>();

    const animateCounter = (el: HTMLElement) => {
      const parsed = parseStatNumber(el.dataset.statValue ?? "");
      if (!parsed) return;
      const start = performance.now();
      const duration = 1050;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        if (t < 1) {
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${parsed.pre}${(parsed.num * eased).toFixed(
            parsed.decimals
          )}${parsed.post}`;
          const id = requestAnimationFrame(tick);
          rafIds.add(id);
        } else {
          el.textContent = el.dataset.statValue ?? el.textContent;
        }
      };
      const id = requestAnimationFrame(tick);
      rafIds.add(id);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.add("is-in");
            const statEl = el.querySelector<HTMLElement>(".case-stats__value");
            if (statEl && !reducedMotion && !countedSet.has(statEl)) {
              countedSet.add(statEl);
              animateCounter(statEl);
            }
          }
        }
      },
      { rootMargin: "0px 0px -18% 0px" }
    );

    targets.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, [openCaseIndex]);

  return (
    <div className="case-stack" id="selected-work" ref={stackRef}>
      {CASE_STUDIES.map((study, idx) => {
        const isOpen = openCaseIndex === idx;
        const isAway = openCaseIndex !== null && !isOpen;

        return (
          <React.Fragment key={study.slug}>
            {idx === CASE_STUDIES.length - 1 && (
              <div className="case-divider-pin" aria-hidden="true" />
            )}

            <section
              id={idx === 0 ? "selected-work-start" : undefined}
              aria-label={`Case study ${study.number}: ${study.title}`}
              className={`case-section${isOpen ? " case-section--open" : ""}${
                isAway ? " case-section--away" : ""
              }`}
              data-case-index={idx}
              data-case-id={study.slug}
              data-layout={study.layout}
              style={{
                zIndex: idx + 5,
                ["--case-ink" as string]: study.ink,
                ["--case-stat-color" as string]: study.statColor,
              }}
            >
              {/* Floating Explore Pill Cue anchored to Case 01 */}
              {idx === 0 && (
                <a
                  className="explore-cue"
                  href="#selected-work-start"
                  aria-label="Explore selected work"
                  data-click-bounce=""
                >
                  <span>Explore</span>
                  <span className="explore-arrow" aria-hidden="true" />
                </a>
              )}

              {/* Double-Hairline Calibration Frame */}
              <div className="case-frame">
                <span className="case-number" aria-hidden="true">
                  case {study.number}
                </span>

                {/* Live Animated Product Visual Stage */}
                <div className="case-phone-mask" aria-hidden="true">
                  <div className="case-phone-stage">
                    <CaseCoverVisual study={study} />
                  </div>
                </div>

                {/* 4 Center-Edge Calibration Ticks */}
                <div className="case-frame__safe" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                {/* Editorial Cover Content */}
                <div className="case-cover">
                  <div className="case-cover__content">
                    <div className="case-crest">
                      <span className="case-brand-mark">{study.brand}</span>
                      <span className="case-badge-pill">{study.eyebrow}</span>
                    </div>

                    <h2
                      className={
                        study.titleVariant === "editorial"
                          ? "case-title--editorial"
                          : study.titleVariant === "sans"
                          ? "case-title--sans"
                          : undefined
                      }
                    >
                      {renderTitleWithVariant(study.title, study.titleVariant, true)}
                    </h2>

                    <div className="case-tags">
                      {study.tags.map((tag) => (
                        <span key={tag} className="case-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      className="case-button"
                      type="button"
                      onClick={() => onOpenCase(idx)}
                      tabIndex={openCaseIndex === null ? 0 : -1}
                      data-click-bounce=""
                    >
                      Deep dive
                    </button>
                  </div>
                </div>
              </div>

              {/* ============================================================
                  DEEP-DIVE CONTENT (Rendered when Case is Open)
                 ============================================================ */}
              {isOpen && (
                <>
                  {/* Pure Black Intro + Metadata Grid */}
                  <div
                    className="case-page-body"
                    aria-label={`${study.title} overview`}
                    style={{ ["--case-name-accent" as string]: study.ink }}
                  >
                    <div className="case-meta-grid">
                      <div className="case-meta-cell">
                        <span className="case-meta-label">Platform</span>
                        <span className="case-meta-value">{study.platform}</span>
                      </div>
                      <div className="case-meta-cell">
                        <span className="case-meta-label">Role</span>
                        <span className="case-meta-value">{study.role}</span>
                      </div>
                      <div className="case-meta-cell">
                        <span className="case-meta-label">Highlights</span>
                        <span className="case-meta-value">{study.wins}</span>
                      </div>
                    </div>

                    <RevealParagraph
                      className="case-page-text"
                      text={study.intro}
                      highlight={study.brand}
                    />
                  </div>

                  {/* Chapters */}
                  {study.chapters.map((chapter, cIdx) => (
                    <div key={chapter.title} className="case-story">
                      <div className="case-chapter-banner">
                        <span className="case-chapter-banner__index">
                          CH_0{cIdx + 1} {"//"} ARCHITECTURE
                        </span>
                        <h3 className="case-chapter-banner__title">
                          {chapter.title}
                        </h3>
                      </div>

                      {chapter.blocks.map((block, bIdx) => (
                        <div
                          key={bIdx}
                          className={`case-story__row case-story__row--${block.side}${
                            block.visualType === "design-system-wall"
                              ? " case-story__row--system"
                              : ""
                          }`}
                        >
                          {/* Text Column */}
                          {block.points ? (
                            <div className="case-story__text case-story__text--points">
                              {block.points.map((pt, pIdx) => (
                                <RevealParagraph
                                  key={pt.kicker}
                                  className="case-story__point"
                                  kicker={pt.kicker}
                                  kickerTone={pt.kickerTone}
                                  text={pt.text}
                                  indexOffset={pIdx * 2}
                                />
                              ))}
                            </div>
                          ) : (
                            <RevealParagraph
                              className="case-story__text"
                              kicker={block.kicker}
                              kickerTone={block.kickerTone}
                              text={block.text ?? ""}
                            />
                          )}

                          {/* Interactive Visual Column */}
                          <div className="case-story__media">
                            {block.visualType === "screens-stack" && block.screens && (
                              <ScreensStackVisual
                                screens={block.screens}
                                cue={block.cue}
                                cueRed={block.cueRed}
                              />
                            )}

                            {block.visualType === "reel-3d" && block.screens && (
                              <InteractiveReel3D
                                screens={block.screens}
                                accent={study.ink}
                              />
                            )}

                            {block.visualType === "flow-deadend" && block.flow && (
                              <div className="case-screens--flow">
                                {block.flow.map((step, sIdx) => {
                                  const isLast = sIdx === block.flow!.length - 1;
                                  return (
                                    <React.Fragment key={step}>
                                      {sIdx > 0 && (
                                        <span
                                          className={`case-screens__line${
                                            isLast ? " case-screens__line--dead" : ""
                                          }`}
                                          style={{ ["--q" as string]: sIdx }}
                                        />
                                      )}
                                      <span
                                        className={`case-screens__pill${
                                          isLast ? " case-screens__pill--dead" : ""
                                        }`}
                                        style={{ ["--q" as string]: sIdx }}
                                      >
                                        {step}
                                      </span>
                                    </React.Fragment>
                                  );
                                })}
                              </div>
                            )}

                            {block.visualType === "design-system-wall" && (
                              <DesignSystemWall />
                            )}

                            {block.visualType === "ar-deck" && block.screens && (
                              <SpatialARDeck
                                screens={block.screens}
                                badge={block.badge}
                                accent={study.ink}
                              />
                            )}

                            {block.visualType === "hud-pipeline" && (
                              <LiveAsciiHudCanvas />
                            )}
                          </div>
                        </div>
                      ))}

                      {/* Animated Counting Stats Grid on final chapter */}
                      {cIdx === study.chapters.length - 1 && (
                        <>
                          <div className="case-stats">
                            {study.stats.map((st) => (
                              <div key={st.label} className="case-stats__cell">
                                <div className="case-stats__figure">
                                  {st.trend === "up" && (
                                    <svg
                                      className="case-stats__trend"
                                      viewBox="0 0 64 100"
                                      aria-hidden="true"
                                    >
                                      <path d="M32 4 L62 48 L46 48 L46 96 L18 96 L18 48 L2 48 Z" />
                                    </svg>
                                  )}
                                  <span
                                    className="case-stats__value"
                                    data-stat-value={st.value}
                                  >
                                    {st.value}
                                  </span>
                                </div>
                                <RevealParagraph
                                  className="case-stats__label"
                                  text={st.label}
                                />
                              </div>
                            ))}
                          </div>

                          {/* Coda Reflection + Links */}
                          <div className="case-story__coda">
                            <RevealParagraph
                              className="case-story__text"
                              text={study.coda}
                            />
                            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                              {study.links.live && (
                                <a
                                  href={study.links.live}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="case-button"
                                  data-click-bounce=""
                                >
                                  Live Preview
                                </a>
                              )}
                              <a
                                href={study.links.github}
                                target="_blank"
                                rel="noreferrer"
                                className="case-button"
                                data-click-bounce=""
                              >
                                GitHub Repository ↗
                              </a>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}

                  {/* More Cases Teaser Strips */}
                  <aside className="case-next" aria-label="More cases">
                    {CASE_STUDIES.map((other, otherIdx) => ({ other, otherIdx }))
                      .filter((item) => item.otherIdx !== idx)
                      .map(({ other, otherIdx }) => (
                        <div key={other.slug} className="case-next__slot">
                          <div className="case-next__strip">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                              <span
                                className="font-mono text-xs font-bold uppercase tracking-widest"
                                style={{ color: other.ink }}
                              >
                                CASE {other.number} · {other.brand}
                              </span>
                              <span
                                className={`case-next__title${
                                  other.titleVariant === "editorial"
                                    ? " case-next__title--editorial"
                                    : other.titleVariant === "sans"
                                    ? " case-next__title--sans"
                                    : ""
                                }`}
                              >
                                {renderTitleWithVariant(
                                  other.title,
                                  other.titleVariant,
                                  false
                                )}
                              </span>
                            </div>

                            <button
                              className="case-button"
                              type="button"
                              onClick={() => onSwitchCase(otherIdx)}
                              data-click-bounce=""
                            >
                              Deep dive
                            </button>
                          </div>
                        </div>
                      ))}
                  </aside>
                </>
              )}
            </section>
          </React.Fragment>
        );
      })}
    </div>
  );
}
