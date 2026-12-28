import type { Metadata } from "next";
import { ClearChamberWorkspace } from "@/apps/clearchamber/components/ClearChamberWorkspace";

export const metadata: Metadata = {
  title: "ClearChamber Firm — Structured Triage & Simulation",
  description:
    "B2B legal workspace for structured jargon detection, pack citations, hearing dates, and single-round courtroom simulation outlines.",
};

export default function ClearChamberFirmPage() {
  return <ClearChamberWorkspace mode="b2b_firm" />;
}
