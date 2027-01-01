import type { Metadata } from "next";
import { StatusPageShell } from "@/components/s0/StatusPageShell";

export const metadata: Metadata = {
  title: "402 · Craft Reserved — @aswin402",
  description:
    "Custom HTTP 402 Japanese Neo-Traditional Kurohi signature page for Aswin Vishal A (@aswin402).",
};

export default function PaymentRequired402Page() {
  return <StatusPageShell variant="402" />;
}
