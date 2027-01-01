import { NextRequest, NextResponse } from "next/server";

interface RawContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionPayload {
  username: string;
  total: { lastYear: number };
  contributions: RawContributionDay[];
  source: "github" | "jogruber";
}

function parseGitHubContributionsHtml(
  html: string,
  username: string
): ContributionPayload | null {
  // Parse tooltip counts mapped by td element id
  const countById = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
  let tm: RegExpExecArray | null;
  while ((tm = tooltipRegex.exec(html)) !== null) {
    const id = tm[1];
    const body = tm[2].replace(/<[^>]+>/g, " ").trim();
    const numMatch = body.match(/^(\d[\d,]*)\s+contribution/i);
    countById.set(id, numMatch ? parseInt(numMatch[1].replace(/,/g, ""), 10) : 0);
  }

  // Parse all contribution calendar day cells
  const cellRegex = /<td\b([^>]*)>/g;
  const days: RawContributionDay[] = [];
  let cm: RegExpExecArray | null;
  while ((cm = cellRegex.exec(html)) !== null) {
    const attrs = cm[1];
    const dateMatch = attrs.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = attrs.match(/data-level="(\d)"/);
    if (!dateMatch || !levelMatch) continue;
    const idMatch = attrs.match(/id="([^"]+)"/);
    const date = dateMatch[1];
    const level = Math.min(4, Math.max(0, parseInt(levelMatch[1], 10)));
    const count = idMatch ? (countById.get(idMatch[1]) ?? 0) : 0;
    days.push({ date, count, level });
  }

  if (days.length < 30) return null;
  days.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));

  const headingMatch = html.match(
    /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i
  );
  const sum = days.reduce((acc, d) => acc + d.count, 0);
  const lastYear = headingMatch
    ? parseInt(headingMatch[1].replace(/,/g, ""), 10)
    : sum;

  return {
    username,
    total: { lastYear },
    contributions: days,
    source: "github",
  };
}

async function fetchWithTimeout(url: string, ms: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "aswin402-portfolio/1.0",
        Accept: "application/json, text/html",
      },
      next: { revalidate: 1800 },
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(request: NextRequest) {
  const rawUser = request.nextUrl.searchParams.get("username") || "aswin402";
  const username = rawUser.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 39) || "aswin402";

  // 1. Primary: Official GitHub public contributions endpoint (live, fast, zero token)
  try {
    const ghRes = await fetchWithTimeout(
      `https://github.com/users/${username}/contributions`,
      7000
    );
    if (ghRes.ok) {
      const html = await ghRes.text();
      const parsed = parseGitHubContributionsHtml(html, username);
      if (parsed) {
        return NextResponse.json(parsed, {
          headers: {
            "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
          },
        });
      }
    }
  } catch {
    // Fall through to mirror API
  }

  // 2. Secondary: github-contributions-api.jogruber.de mirror
  try {
    const apiRes = await fetchWithTimeout(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
      7000
    );
    if (apiRes.ok) {
      const json = (await apiRes.json()) as {
        total?: { lastYear?: number };
        contributions?: RawContributionDay[];
      };
      if (Array.isArray(json.contributions) && json.contributions.length > 0) {
        const lastYear =
          typeof json.total?.lastYear === "number"
            ? json.total.lastYear
            : json.contributions.reduce((s, d) => s + (d.count || 0), 0);
        return NextResponse.json(
          {
            username,
            total: { lastYear },
            contributions: json.contributions,
            source: "jogruber",
          } satisfies ContributionPayload,
          {
            headers: {
              "Cache-Control":
                "public, s-maxage=1800, stale-while-revalidate=3600",
            },
          }
        );
      }
    }
  } catch {
    // Handled below
  }

  return NextResponse.json(
    { error: "Unable to reach GitHub contributions service right now." },
    { status: 502 }
  );
}
