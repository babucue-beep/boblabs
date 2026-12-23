/**
 * Active copy tone preset for BobLabs.
 * Switch between "direct", "executive", or "builder" here to change the
 * entire site's voice without editing any UI component.
 */
export type TonePreset = "direct" | "executive" | "builder";

export const toneConfig = {
  active: "direct" as TonePreset,
  presets: {
    direct: {
      label: "Direct",
      description: "Sharp, bottleneck-first, zero fluff.",
    },
    executive: {
      label: "Executive",
      description: "Outcome-focused, ROI and speed to value.",
    },
    builder: {
      label: "Builder",
      description: "Technical, systems-level, architecture-first.",
    },
  } satisfies Record<TonePreset, { label: string; description: string }>,
} as const;
