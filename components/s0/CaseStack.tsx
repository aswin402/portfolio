"use client";

import React, { useEffect, useRef } from "react";
import { CASE_STUDIES } from "@/data/portfolio";
import FadeContent from "@/components/ui/FadeContent";
import StatsCounter from "@/components/ui/stats-counter";
import {
  CaseCoverVisual,
  DesignSystemWall,
  InteractiveReel3D,
  LiveAsciiHudCanvas,
  ScreensStackVisual,
  SpatialARDeck,
} from "./CaseVisuals";

function renderTitleLines(title: string, splitLines = true) {
  const words = title.trim().split(" ");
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

  const sentences = text
    .split(/(?<=[.!?—])\s+/)
    .filter(Boolean)
    .map((line, pos) => ({
      id: `${indexOffset}-${line.slice(0, 28)}-${line.length}-${pos}`,
      line,
      pos,
    }));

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
      {sentences.map((seg) => (
        <span
          key={seg.id}
          className="rp-line"
          style={{ ["--rp-i" as string]: indexOffset + (kicker ? 1 : 0) + seg.pos }}
        >
          {renderHighlighted(seg.line)}
        </span>
      ))}
    </p>
  );
}

function parseStatNumber(value: string) {
  const m = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(\D*)$/);
  if (!m) return null;
  const [, pre, rawNum, post] = m;
  const cleanNum = rawNum.replace(/,/g, "");
  const dot = cleanNum.indexOf(".");
  return {
    pre,
    post,
    num: parseFloat(cleanNum),
    decimals: dot < 0 ? 0 : cleanNum.length - dot - 1,
  };
}

interface CaseStackProps {
  openCaseIndex: number | null;
  onOpenCase: (index: number) => void;
  onSwitchCase: (index: number) => void;
  onExplore?: () => void;
}

export function CaseStack({
  openCaseIndex,
  onOpenCase,
  onSwitchCase,
  onExplore,
}: CaseStackProps) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (openCaseIndex === null) return;
    const root = stackRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>(
      ".case-story__row, .case-story__coda, .case-stats__cell"
    );

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-in");
          }
        }
      },
      { rootMargin: "0px 0px -18% 0px" }
    );

    targets.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
    };
  }, [openCaseIndex]);

  return (
    <div className="case-stack" id="selected-work" ref={stackRef}>
      {CASE_STUDIES.map((study, idx) => {
        const isOpen = openCaseIndex === idx;
        const isAway = openCaseIndex !== null && !isOpen;
        const keyStats = study.stats.slice(0, 2);

        return (
          <React.Fragment key={study.slug}>
            {idx === CASE_STUDIES.length - 1 && (
              <div className="case-divider-pin" aria-hidden="true" />
            )}

            <section
              id={idx === 0 ? "selected-work-start" : undefined}
              aria-label={`Project showcase: ${study.title}`}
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
              {/* Floating Explore Cue anchored to Case 01 */}
              {idx === 0 && (
                <a
                  className="explore-cue"
                  href="#selected-work-start"
                  aria-label="Explore selected work"
                  data-click-bounce=""
                  onClick={(e) => {
                    e.preventDefault();
                    onExplore?.();
                  }}
                >
                  <span>Explore</span>
                  <span className="explore-arrow" aria-hidden="true" />
                </a>
              )}

              {/* Architectural Framing Container */}
              <div className="case-frame">
                {/* Borderless Japanese Neo-Traditional Illustration Stage with FadeContent */}
                <div className="case-phone-mask" aria-hidden="true">
                  <div className="case-phone-stage">
                    <FadeContent
                      effect="focus"
                      blur={8}
                      duration={0.85}
                      threshold={0.14}
                      once={true}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <CaseCoverVisual study={study} />
                    </FadeContent>
                  </div>
                </div>

                {/* Editorial Monograph Copy Column with FadeContent & StatsCounter */}
                <div className="case-cover">
                  <FadeContent
                    effect="fade"
                    blur={6}
                    duration={0.8}
                    delay={0.08}
                    threshold={0.14}
                    once={true}
                    className="case-cover__content"
                  >
                    <h2
                      className={
                        study.titleVariant === "editorial"
                          ? "case-title--editorial"
                          : study.titleVariant === "sans"
                          ? "case-title--sans"
                          : undefined
                      }
                    >
                      {renderTitleLines(study.title, true)}
                    </h2>

                    <p className="case-summary">{study.summary}</p>

                    <div className="case-figures">
                      {keyStats.map((st) => {
                        const parsed = parseStatNumber(st.value);
                        return (
                          <div key={st.label} className="case-figure">
                            <span className="case-figure__value">
                              {parsed ? (
                                <StatsCounter
                                  value={parsed.num}
                                  prefix={parsed.pre}
                                  suffix={parsed.post}
                                  decimals={parsed.decimals}
                                  duration={1.4}
                                />
                              ) : (
                                st.value
                              )}
                            </span>
                            <span className="case-figure__label">{st.label}</span>
                          </div>
                        );
                      })}
                    </div>

                    <button
                      className="case-button"
                      type="button"
                      onClick={() => onOpenCase(idx)}
                      tabIndex={openCaseIndex === null ? 0 : -1}
                      data-click-bounce=""
                    >
                      Read case study
                    </button>
                  </FadeContent>
                </div>
              </div>

              {/* ============================================================
                  DEEP-DIVE CONTENT (Rendered when Case is Open)
                 ============================================================ */}
              {isOpen && (
                <>
                  {/* Kurohi Obsidian Intro + Metadata Grid */}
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
                        <span className="case-meta-label">Key results</span>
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
                        <h3 className="case-chapter-banner__title">
                          {chapter.title}
                        </h3>
                      </div>

                      {chapter.blocks.map((block) => (
                        <div
                          key={`${chapter.title}-${block.visualType}-${block.side}-${block.kicker ?? block.points?.[0]?.kicker ?? "block"}`}
                          className={`case-story__row case-story__row--${block.side}${
                            block.visualType === "design-system-wall"
                              ? " case-story__row--system"
                              : ""
                          }`}
                        >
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

                          <div className="case-story__media">
                            {block.visualType === "screens-stack" &&
                              block.screens && (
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
                                            isLast
                                              ? " case-screens__line--dead"
                                              : ""
                                          }`}
                                          style={{ ["--q" as string]: sIdx }}
                                        />
                                      )}
                                      <span
                                        className={`case-screens__pill${
                                          isLast
                                            ? " case-screens__pill--dead"
                                            : ""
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
                                    {(() => {
                                      const parsed = parseStatNumber(st.value);
                                      return parsed ? (
                                        <StatsCounter
                                          value={parsed.num}
                                          prefix={parsed.pre}
                                          suffix={parsed.post}
                                          decimals={parsed.decimals}
                                          duration={1.4}
                                        />
                                      ) : (
                                        st.value
                                      );
                                    })()}
                                  </span>
                                </div>
                                <RevealParagraph
                                  className="case-stats__label"
                                  text={st.label}
                                />
                              </div>
                            ))}
                          </div>

                          <div className="case-story__coda">
                            <RevealParagraph
                              className="case-story__text"
                              text={study.coda}
                            />
                            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                              {study.links.live && (
                                <a
                                  href={study.links.live}
                                  target="_blank" rel="noopener noreferrer"
                                  className="case-button"
                                  data-click-bounce=""
                                >
                                  Open live preview
                                </a>
                              )}
                              <a
                                href={study.links.github}
                                target="_blank" rel="noopener noreferrer"
                                className="case-button"
                                data-click-bounce=""
                              >
                                View on GitHub
                              </a>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}

                  {/* More Projects Strips */}
                  <aside className="case-next" aria-label="More projects">
                    {CASE_STUDIES.map((other, otherIdx) => ({ other, otherIdx }))
                      .filter((item) => item.otherIdx !== idx)
                      .map(({ other, otherIdx }) => (
                        <div key={other.slug} className="case-next__slot">
                          <div className="case-next__strip">
                            <div className="flex flex-col gap-1">
                              <span className="text-sm text-[var(--kurohi-text-muted)]">
                                {other.eyebrow}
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
                                {renderTitleLines(other.title, false)}
                              </span>
                            </div>

                            <button
                              className="case-button"
                              type="button"
                              onClick={() => onSwitchCase(otherIdx)}
                              data-click-bounce=""
                            >
                              Read case study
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
