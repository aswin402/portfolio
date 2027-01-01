import type { Metadata } from "next";
import { StatusPageShell } from "@/components/s0/StatusPageShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Offline · Signal Lost",
  description:
    "Kurohi offline page with playable Japanese Neo-Traditional Tancho Crane flight game.",
  path: "/offline",
  noIndex: true,
});

export default function OfflinePage() {
  return <StatusPageShell variant="offline" />;
}
