import type { Metadata } from "next";
import { ControlPanelClient } from "@/components/control/ControlPanelClient";

export const metadata: Metadata = {
  title: "Control Panel",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function ControlPage() {
  return <ControlPanelClient />;
}
