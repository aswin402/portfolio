import { notFound } from "next/navigation";
import { LAB_CASE_STUDIES } from "@/data/portfolio";
import { PortfolioShell } from "@/components/s0/PortfolioShell";

export const dynamicParams = false;

export function generateStaticParams() {
  return LAB_CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export default async function LabCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exists = LAB_CASE_STUDIES.some((study) => study.slug === slug);
  if (!exists) {
    notFound();
  }
  return <PortfolioShell initialTab="lab" initialLabSlug={slug} />;
}
