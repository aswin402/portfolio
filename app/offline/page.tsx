import type { Metadata } from "next";
import { StatusPageShell } from "@/components/s0/StatusPageShell";

export const metadata: Metadata = {
  title: "Offline · Signal Lost — Aswin Vishal A",
  description:
    "Kurohi offline page with playable Japanese Neo-Traditional Tancho Crane flight game.",
};

export default function OfflinePage() {
  return <StatusPageShell variant="offline" />;
}
