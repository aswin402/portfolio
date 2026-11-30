import { PortfolioShell } from "@/components/s0/PortfolioShell";

export default async function DesignCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PortfolioShell initialTab="work" initialCaseSlug={slug} />;
}
