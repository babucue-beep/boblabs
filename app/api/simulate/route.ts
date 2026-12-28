import { NextResponse } from "next/server";
import { z } from "zod";
import { detectJargon } from "@/apps/clearchamber/lib/jargon_matcher";
import consumerRules from "@/apps/clearchamber/data/in_consumer_v1.json";

const SimulateRequestSchema = z.object({
  input: z
    .string()
    .trim()
    .min(3, "Please paste a court notice or describe the issue.")
    .max(8000, "Please keep the input under 8,000 characters."),
  mode: z.enum(["b2c_citizen", "b2b_firm"]).optional().default("b2c_citizen"),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const parsed = SimulateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid simulation input." },
      { status: 400 },
    );
  }

  const { input, mode } = parsed.data;
  const detection = detectJargon(input);

  const plaintiffPoints = [
    "Anchor cause of action dates and written notice trail.",
    detection.consumer_flag.detected
      ? `Establish jurisdiction under ${consumerRules.statute} (${consumerRules.limitation.citation}).`
      : "Tie each claimed relief directly to exhibited documentary proof.",
    "Anticipate procedural objections before listing date.",
  ];

  const defensePoints = [
    "Test limitation period, maintainability, and territorial jurisdiction.",
    detection.matches.length > 0
      ? `Respond specifically to ${detection.matches
          .slice(0, 2)
          .map((m) => m.term)
          .join(" & ")} procedural posture.`
      : "Challenge evidentiary gaps and missing prior notice.",
    "File timely counter-affidavit to prevent ex parte orders.",
  ];

  const benchPoints = [
    "Verify service completion, vakalatnama status, and compliance with prior dates.",
    "Identify the narrowest dispositive issue that avoids unnecessary adjournments.",
    `Set next procedural direction${
      detection.next_vaidha ? ` tied to ${detection.next_vaidha.date_text}` : ""
    }.`,
  ];

  return NextResponse.json(
    {
      mode,
      pack_id: detection.pack_id,
      engine: "local_deterministic",
      detection,
      simulation: {
        plaintiff: plaintiffPoints,
        defense: defensePoints,
        bench: benchPoints,
      },
      disclaimer:
        "ClearChamber — AI Legal Simulation & Prep Workspace. Not a law firm.",
    },
    { status: 200 },
  );
}
