import type { Metadata } from "next";
import { PortfolioShell } from "@/components/s0/PortfolioShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Aswin Vishal A — Systems, Full-Stack & AI Software Engineer",
  description:
    "Interactive portfolio of Aswin Vishal A (@aswin402) featuring Zenko Rust AI runtime, zdoctor native Blood analyzer, Kakera context compiler, ZStudio Vulkan engine, and 150+ open-source systems.",
  path: "/",
});

export default function HomePage() {
  return <PortfolioShell initialTab="work" />;
}
