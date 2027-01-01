import type { Metadata } from "next";
import { PortfolioShell } from "@/components/s0/PortfolioShell";
import { buildAboutFaqJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About, Experience & Contact",
  description:
    "About Aswin Vishal A (@aswin402) — Systems, Full-Stack & AI Software Engineer with 150+ public GitHub repos, 4,200+ annual contributions, live GitHub activity, technical skills, and direct contact.",
  path: "/about",
});

const ABOUT_FAQ_JSON_LD = JSON.stringify(buildAboutFaqJsonLd()).replace(
  /</g,
  "\\u003c"
);

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json">{ABOUT_FAQ_JSON_LD}</script>
      <PortfolioShell initialTab="about" />
    </>
  );
}
