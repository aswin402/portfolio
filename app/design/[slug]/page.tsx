import { notFound } from "next/navigation";
import { CASE_STUDIES } from "@/data/portfolio";
import { PortfolioShell } from "@/components/s0/PortfolioShell";

export default async function DesignCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exists = CASE_STUDIES.some((study) => study.slug === slug);
  if (!exists) {
    notFound();
  }
  return <PortfolioShell initialTab="work" initialCaseSlug={slug} />;
}
