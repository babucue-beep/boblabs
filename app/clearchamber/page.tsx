import type { Metadata } from "next";
import { ClearChamberWorkspace } from "@/apps/clearchamber/components/ClearChamberWorkspace";

export const metadata: Metadata = {
  title: "ClearChamber — Citizen Notice Reader",
  description:
    "Plain-English court notice reader, jargon detector, and next-date checklist. Zero-token local triage first.",
};

export default function ClearChamberPage() {
  return <ClearChamberWorkspace mode="b2c_citizen" />;
}
