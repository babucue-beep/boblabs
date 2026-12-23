import type { Metadata } from "next";
import { ControlLoginClient } from "@/components/control/ControlLoginClient";

export const metadata: Metadata = {
  title: "Control Access",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function ControlLoginPage() {
  return <ControlLoginClient />;
}
