"use client";

import React, { useEffect, useRef } from "react";
import { CASE_STUDIES } from "@/data/portfolio";
import FadeContent from "@/components/ui/FadeContent";
import StatsCounter from "@/components/ui/stats-counter";
import { CaseCoverVisual } from "./CaseVisuals";
import {
  CaseStudyDetailBody,
  parseStatNumber,
  renderTitleLines,
} from "./CaseStudyReader";

interface CaseStackProps {
  openCaseIndex: number | null;
  caseReplayKey?: number;
  onOpenCase: (index: number) => void;
  onSwitchCase: (index: number) => void;
  onExplore?: () => void;
}

export function CaseStack({
  openCaseIndex,
  caseReplayKey = 0,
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

  const handleSwitchSlug = (slug: string) => {
    const targetIdx = CASE_STUDIES.findIndex((c) => c.slug === slug);
    if (targetIdx !== -1) onSwitchCase(targetIdx);
  };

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
                ["--card-idx" as string]: idx,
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
                            <span className="case-figure__label">
                              {st.label}
                            </span>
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

              {isOpen && (
                <CaseStudyDetailBody
                  key={`${study.slug}-${caseReplayKey}`}
                  study={study}
                  moreStudies={CASE_STUDIES}
                  onSwitchSlug={handleSwitchSlug}
                />
              )}
            </section>
          </React.Fragment>
        );
      })}
    </div>
  );
}
