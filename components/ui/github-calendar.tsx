"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "./skeleton";
import StatsCounter from "./stats-counter";

interface ContributionDay {
  contributionCount: number;
  contributionLevel:
    | "NONE"
    | "FIRST_QUARTILE"
    | "SECOND_QUARTILE"
    | "THIRD_QUARTILE"
    | "FOURTH_QUARTILE";
  date: string;
}

interface GithubContributionData {
  contributions: ContributionDay[][];
  totalContributions: number;
}

const LEVEL_NAMES = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
] as const;

function getWeekday(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

function normalizeContributions(
  days: Array<{ date: string; count: number; level: number }>,
  total: number | undefined
): GithubContributionData {
  const contributions: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of days) {
    if (currentWeek.length && getWeekday(day.date) === 0) {
      contributions.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push({
      date: day.date,
      contributionCount: day.count ?? 0,
      contributionLevel: LEVEL_NAMES[day.level] ?? "NONE",
    });
  }
  if (currentWeek.length) {
    contributions.push(currentWeek);
  }

  const totalContributions =
    typeof total === "number" && Number.isFinite(total)
      ? total
      : days.reduce((sum, day) => sum + (day.count ?? 0), 0);

  return { contributions, totalContributions };
}

export interface GithubCalendarProps {
  username: string;
  shape?: "square" | "rounded" | "circle" | "squircle";
  className?: string;
  showTotal?: boolean;
  colorSchema?: "kurohi" | "green" | "gray";
}

const colorSchemas = {
  kurohi: {
    level0: "bg-[#e8dfdc] dark:bg-[#1c1417]",
    level1: "bg-[#f8c1b4] dark:bg-[#591612]",
    level2: "bg-[#f17b5e] dark:bg-[#9c2014]",
    level3: "bg-[#d92f19] dark:bg-[#e53618]",
    level4: "bg-[#9c120a] dark:bg-[#ff7a33]",
  },
  gray: {
    level0: "bg-zinc-100 dark:bg-zinc-900",
    level1: "bg-zinc-300 dark:bg-zinc-800",
    level2: "bg-zinc-400 dark:bg-zinc-700",
    level3: "bg-zinc-600 dark:bg-zinc-500",
    level4: "bg-zinc-800 dark:bg-zinc-300",
  },
  green: {
    level0: "bg-zinc-100 dark:bg-zinc-900",
    level1: "bg-emerald-200 dark:bg-emerald-900",
    level2: "bg-emerald-300 dark:bg-emerald-700",
    level3: "bg-emerald-400 dark:bg-emerald-500",
    level4: "bg-emerald-500 dark:bg-emerald-400",
  },
};

function getLevelClass(
  level: string,
  schema: keyof typeof colorSchemas = "kurohi"
) {
  const s = colorSchemas[schema];
  switch (level) {
    case "FIRST_QUARTILE":
      return s.level1;
    case "SECOND_QUARTILE":
      return s.level2;
    case "THIRD_QUARTILE":
      return s.level3;
    case "FOURTH_QUARTILE":
      return s.level4;
    case "NONE":
    default:
      return s.level0;
  }
}

function getShapeClass(shape: string) {
  switch (shape) {
    case "circle":
      return "rounded-full";
    case "square":
      return "rounded-none";
    case "squircle":
      return "rounded-sm";
    case "rounded":
    default:
      return "rounded-[2px]";
  }
}

interface CalendarGridProps {
  weeks: ContributionDay[][];
  colorSchema: keyof typeof colorSchemas;
  shapeClass: string;
}

/**
 * Memoized pure-HTML heatmap grid (zero 370x JS spring instances, zero React re-renders on hover).
 * Uses event delegation on the container so hovering across 370 cells stays locked at 60fps.
 */
const CalendarGrid = React.memo(function CalendarGrid({
  weeks,
  colorSchema,
  shapeClass,
}: CalendarGridProps) {
  return (
    <div
      className="grid gap-[3px] min-w-[680px] w-full"
      style={{
        gridTemplateColumns: `repeat(${Math.max(weeks.length, 1)}, minmax(0, 1fr))`,
      }}
    >
      {weeks.map((week, weekIndex) => (
        <div
          key={week[0]?.date ?? `week-${weekIndex}`}
          className="flex flex-col gap-[3px]"
        >
          {week.map((day) => (
            <div
              key={day.date}
              data-gh-date={day.date}
              data-gh-count={day.contributionCount}
              className={cn(
                "w-full aspect-square transition-transform duration-150 hover:scale-125",
                getLevelClass(day.contributionLevel, colorSchema),
                shapeClass
              )}
            />
          ))}
        </div>
      ))}
    </div>
  );
});

export function GithubCalendar({
  username,
  shape = "rounded",
  className,
  showTotal = true,
  colorSchema = "kurohi",
}: GithubCalendarProps) {
  const [data, setData] = React.useState<GithubContributionData | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [retryCount, setRetryCount] = React.useState(0);
  const [tooltip, setTooltip] = React.useState<{
    date: string;
    count: number;
    x: number;
    y: number;
  } | null>(null);
  const gridWrapRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            `the data service responded with status ${response.status}`
          );
        }

        const jsonData = await response.json();
        if (!jsonData || !Array.isArray(jsonData.contributions)) {
          throw new Error("the data service returned an unexpected response");
        }

        if (controller.signal.aborted) return;
        setData(
          normalizeContributions(
            jsonData.contributions,
            jsonData.total?.lastYear
          )
        );
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err instanceof TypeError) {
          setError("couldn't reach the GitHub contributions data service");
        } else {
          setError(
            err instanceof Error
              ? `couldn't load contributions: ${err.message}`
              : "couldn't load contributions"
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    if (username) {
      fetchData();
    }
    return () => {
      controller.abort();
    };
  }, [username, retryCount]);

  const handleGridMouseOver = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-gh-date]"
      );
      if (!target || !gridWrapRef.current) return;
      const date = target.dataset.ghDate;
      if (!date) return;
      const count = Number(target.dataset.ghCount || 0);
      const cellRect = target.getBoundingClientRect();
      const wrapRect = gridWrapRef.current.getBoundingClientRect();
      const rawX = cellRect.left - wrapRect.left + cellRect.width / 2;
      const clampedX = Math.max(96, Math.min(wrapRect.width - 96, rawX));
      setTooltip({
        date,
        count,
        x: clampedX,
        y: cellRect.top - wrapRect.top - 36,
      });
    },
    []
  );

  const handleGridMouseLeave = React.useCallback(() => {
    setTooltip(null);
  }, []);

  if (error) {
    return (
      <div
        className={cn(
          "flex flex-col items-start gap-3 p-5 border border-[var(--kurohi-border)] bg-[var(--kurohi-bg-elevated)] text-sm text-[var(--kurohi-text-muted)]",
          className
        )}
      >
        <span>
          Couldn&apos;t load the live contribution calendar for{" "}
          <span className="font-semibold text-[var(--kurohi-text)]">
            @{username}
          </span>{" "}
          — {error}.
        </span>
        <button
          type="button"
          onClick={() => setRetryCount((count) => count + 1)}
          className="px-4 py-1.5 bg-[var(--kurohi-blood)] text-[#faf5f5] text-xs font-semibold hover:bg-[var(--accent-hover-fill)] transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (loading) {
    const skelShape = getShapeClass(shape);
    const skeletonCols = Array.from({ length: 52 }, (_, idx) => idx);
    const skeletonRows = [0, 1, 2, 3, 4, 5, 6];
    return (
      <div
        role="status"
        aria-label={`Loading live GitHub contributions for ${username}`}
        className={cn("w-full flex flex-col gap-5", className)}
      >
        {showTotal && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2">
              <Skeleton variant="circle" className="w-4 h-4 shrink-0" />
              <Skeleton className="h-4 w-24" />
            </div>
            <Skeleton className="h-4 w-48" />
          </div>
        )}

        <div className="w-full overflow-x-auto pb-1">
          <div
            className="grid gap-[3px] min-w-[680px] w-full"
            style={{ gridTemplateColumns: "repeat(52, minmax(0, 1fr))" }}
          >
            {skeletonCols.map((col) => (
              <div key={`gh-skel-col-${col}`} className="flex flex-col gap-[3px]">
                {skeletonRows.map((row) => (
                  <div
                    key={`gh-skel-${col}-${row}`}
                    className={cn("kurohi-skeleton w-full aspect-square", skelShape)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-1.5">
          <Skeleton className="h-3 w-7" />
          {[0, 1, 2, 3, 4].map((lvl) => (
            <Skeleton
              key={`gh-skel-legend-${lvl}`}
              className={cn("w-[11px] h-[11px]", skelShape)}
            />
          ))}
          <Skeleton className="h-3 w-8" />
        </div>
      </div>
    );
  }

  const weeks = data?.contributions || [];
  const shapeClass = getShapeClass(shape);
  const legendLevels = [
    "NONE",
    "FIRST_QUARTILE",
    "SECOND_QUARTILE",
    "THIRD_QUARTILE",
    "FOURTH_QUARTILE",
  ] as const;

  return (
    <div className={cn("w-full flex flex-col gap-5", className)}>
      {showTotal && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href={`https://github.com/${username}`}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--kurohi-text)] hover:text-[var(--kurohi-blood)] transition-colors"
          >
            <svg
              height="16"
              aria-hidden="true"
              viewBox="0 0 16 16"
              version="1.1"
              width="16"
              className="fill-current"
            >
              <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
            </svg>
            <span>@{username}</span>
          </a>
          <span className="text-sm text-[var(--kurohi-text-muted)]">
            <StatsCounter
              value={data?.totalContributions ?? 0}
              duration={1.3}
              className="font-bold text-[var(--kurohi-text)]"
            />{" "}
            contributions in the last year
          </span>
        </div>
      )}

      <div
        ref={gridWrapRef}
        className="relative w-full"
        onMouseOver={handleGridMouseOver}
        onMouseLeave={handleGridMouseLeave}
      >
        {tooltip && (
          <div
            className="absolute z-40 pointer-events-none px-3 py-1.5 bg-[#0d090a] text-[#f0e9e9] border border-[#2e2024] text-xs shadow-lg whitespace-nowrap transition-opacity duration-150"
            style={{
              left: `${tooltip.x}px`,
              top: `${tooltip.y}px`,
              transform: "translateX(-50%)",
            }}
          >
            <span className="font-bold text-[#ff8c42] mr-1">
              {tooltip.count}
            </span>
            <span className="text-[#c9bec0]">
              contributions on {tooltip.date}
            </span>
          </div>
        )}

        <div className="w-full overflow-x-auto pb-1">
          <CalendarGrid
            weeks={weeks}
            colorSchema={colorSchema}
            shapeClass={shapeClass}
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-1.5 text-[11px] text-[var(--kurohi-text-muted)]">
        <span>Less</span>
        {legendLevels.map((lvl) => (
          <span
            key={lvl}
            className={cn(
              "inline-block w-[11px] h-[11px]",
              getLevelClass(lvl, colorSchema),
              shapeClass
            )}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
