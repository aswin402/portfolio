import type { Metadata } from "next";
import { PortfolioShell } from "@/components/s0/PortfolioShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Selected Work & Flagship Systems",
  description:
    "Deep-dive engineering case studies by Aswin Vishal A: Zenko Autonomous Agent, zdoctor Code Health Engine, Kakera Context Compiler, and ZStudio Vulkan Media Engine.",
  path: "/design",
});

export default function DesignPage() {
  return <PortfolioShell initialTab="work" />;
}
