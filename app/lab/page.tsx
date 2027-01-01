import type { Metadata } from "next";
import { PortfolioShell } from "@/components/s0/PortfolioShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Open Systems & Lab",
  description:
    "Explore Aswin Vishal A's open-source lab (zpkg, bloodytools WASM kernel, Kurohi theme engine, ELARA Flutter app, Zuno music player + MCP, agent_wiki_rs) and 67 production stack technologies.",
  path: "/lab",
});

export default function LabPage() {
  return <PortfolioShell initialTab="lab" />;
}
