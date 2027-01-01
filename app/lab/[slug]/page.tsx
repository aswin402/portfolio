import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LAB_CASE_STUDIES } from "@/data/portfolio";
import { PortfolioShell } from "@/components/s0/PortfolioShell";
import { buildCaseStudyJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return LAB_CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = LAB_CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) {
    return buildPageMetadata({
      title: "Lab Project Not Found",
      description: "Requested Lab case study could not be found.",
      path: `/lab/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${study.title} — Lab Case Study`,
    description: `${study.summary} Built by Aswin Vishal A (${study.platform}).`,
    path: `/lab/${study.slug}`,
    keywords: [study.title, study.brand, study.platform, "Aswin Vishal", "aswin402"],
  });
}

export default async function LabCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = LAB_CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) {
    notFound();
  }

  const jsonLd = JSON.stringify(buildCaseStudyJsonLd(study, "lab")).replace(
    /</g,
    "\\u003c"
  );

  return (
    <>
      <script type="application/ld+json">{jsonLd}</script>
      <PortfolioShell initialTab="lab" initialLabSlug={slug} />
    </>
  );
}
