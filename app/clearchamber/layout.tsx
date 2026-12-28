import type { Metadata } from "next";
import { ClearChamberShell } from "@/apps/clearchamber/components/ClearChamberShell";
import "./clearchamber.css";

export const metadata: Metadata = {
  title: {
    default: "ClearChamber — Legal Notice Prep Workspace",
    template: "%s · ClearChamber",
  },
  description:
    "Standalone plain-English court notice reader, jargon detector, and structured legal prep workspace.",
};

export default function ClearChamberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ClearChamberShell>{children}</ClearChamberShell>;
}
