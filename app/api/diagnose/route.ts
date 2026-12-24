import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";

const RequestSchema = z.object({
  problem: z
    .string()
    .trim()
    .min(3, "Please describe the problem in a few words.")
    .max(2000, "Please keep the problem description under 2000 characters."),
});

const ModelOutputSchema = z.object({
  headline: z.string().trim().min(1).max(160),
  quick_fix_summary: z.string().trim().min(1).max(800),
  steps: z.tuple([
    z.string().trim().min(1).max(400),
    z.string().trim().min(1).max(400),
    z.string().trim().min(1).max(400),
  ]),
});

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "been",
  "being",
  "but",
  "by",
  "can",
  "cant",
  "could",
  "did",
  "do",
  "does",
  "dont",
  "for",
  "from",
  "get",
  "got",
  "had",
  "has",
  "have",
  "help",
  "here",
  "how",
  "if",
  "in",
  "into",
  "is",
  "it",
  "its",
  "just",
  "like",
  "make",
  "many",
  "may",
  "me",
  "more",
  "much",
  "my",
  "need",
  "new",
  "no",
  "not",
  "now",
  "of",
  "on",
  "one",
  "only",
  "or",
  "our",
  "out",
  "over",
  "should",
  "so",
  "some",
  "still",
  "take",
  "than",
  "that",
  "the",
  "their",
  "them",
  "then",
  "there",
  "these",
  "they",
  "this",
  "those",
  "to",
  "too",
  "up",
  "us",
  "use",
  "very",
  "want",
  "was",
  "way",
  "we",
  "were",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "will",
  "with",
  "without",
  "would",
  "you",
  "your",
]);

function generateRefId(problem: string): string {
  const tokens = problem
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length >= 3 && !STOP_WORDS.has(word.toLowerCase()))
    .map((word) => word.slice(0, 10));

  const uniqueKeywords: string[] = [];
  for (const token of tokens) {
    if (!uniqueKeywords.includes(token)) {
      uniqueKeywords.push(token);
    }
    if (uniqueKeywords.length === 2) {
      break;
    }
  }

  while (uniqueKeywords.length < 2) {
    uniqueKeywords.push(uniqueKeywords.length === 0 ? "WORK" : "FIX");
  }

  const number = String(randomInt(100, 1000));
  return `BL-${uniqueKeywords[0]}-${uniqueKeywords[1]}-${number}`;
}

function extractJsonObject(rawText: string): unknown {
  const trimmed = rawText.trim();
  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(unfenced);
  } catch {
    const start = unfenced.indexOf("{");
    const end = unfenced.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(unfenced.slice(start, end + 1));
    }
    throw new Error("Unable to read structured diagnosis.");
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = RequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid problem description." },
      { status: 400 },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Diagnosis service is not configured yet." },
      { status: 500 },
    );
  }

  const problemText = parsed.data.problem;
  const refId = generateRefId(problemText);

  const prompt = [
    "You are BobLabs, an Applied AI Systems Architect (Ramesh Babu R, Chennai).",
    "Skip generic HR, management, or meeting advice completely. Return a sharp, concrete 3-step automated system build plan.",
    "",
    "Rules:",
    "- Design around real software mechanisms: OCR and document parsing, strict structured schemas, automated workflows, deterministic validation rules, database syncing, and clean web dashboards with human-in-the-loop review.",
    "- When relevant (never force it if unrelated), briefly reference one matching shipped BobLabs build:",
    "  * ClearDeed (Tamil/English property deed & encumbrance parsing)",
    "  * Haulix (fleet management & receipt/diesel-slip OCR)",
    "  * Scholara X & Co-Lab (exam/study portals & interactive drills)",
    "  * Chennai Cadastral Survey Pipeline (geospatial land record mapping with PostGIS & Neo4j)",
    "  * MRRSP Culinary Works (full-stack operations & reporting app)",
    "- NEVER mention pricing, rates, budgets, fees, or INR/USD figures.",
    "- Keep it crisp, specific, and plain-English for a founder or operator.",
    "- Reply with ONLY a valid JSON object using these exact keys and no extra text or markdown:",
    '{ "headline": "Sharp system build title (max 10 words)", "quick_fix_summary": "2 concise sentences outlining the automated architecture and, if relevant, one matching shipped BobLabs build.", "steps": ["Step 1: ingestion/OCR/capture mechanism in one sentence.", "Step 2: automated workflow, validation rules, and database syncing in one sentence.", "Step 3: web dashboard, alerts, or human-in-the-loop action in one sentence."] }',
    "- The steps array must contain exactly 3 items.",
    "",
    `Business problem: ${problemText}`,
  ].join("\n");

  try {
    const callGemini = async (model: string, withSearch: boolean) => {
      const bodyPayload: Record<string, unknown> = {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.35,
        },
      };

      if (withSearch) {
        bodyPayload.tools = [{ google_search: {} }];
      }

      return fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify(bodyPayload),
          cache: "no-store",
        },
      );
    };

    let geminiResponse = await callGemini("gemini-2.5-flash", true);
    if (geminiResponse.status === 404) {
      geminiResponse = await callGemini("gemini-3.5-flash-lite", true);
    }
    if (geminiResponse.status === 429) {
      geminiResponse = await callGemini("gemini-3.5-flash-lite", false);
    }

    if (!geminiResponse.ok) {
      const errText = await geminiResponse.text().catch(() => "");
      console.error("[diagnose] Gemini error:", geminiResponse.status, errText);
      return NextResponse.json(
        { error: "Could not generate a diagnosis right now. Please try again." },
        { status: 502 },
      );
    }

    const geminiData = (await geminiResponse.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string }>;
        };
      }>;
    };

    const rawText =
      geminiData.candidates?.[0]?.content?.parts
        ?.map((part) => (typeof part.text === "string" ? part.text : ""))
        .join("") ?? "";

    if (!rawText.trim()) {
      return NextResponse.json(
        { error: "No diagnosis was returned. Please try again." },
        { status: 502 },
      );
    }

    const structured = ModelOutputSchema.parse(extractJsonObject(rawText));

    // Explicitly construct the response object so no grounding metadata or search queries ever leave the server.
    return NextResponse.json(
      {
        ref_id: refId,
        problem_text: problemText,
        headline: structured.headline,
        quick_fix_summary: structured.quick_fix_summary,
        steps: structured.steps,
      },
      { status: 200 },
    );
  } catch (err) {
    console.error("[diagnose] Unexpected error:", err);
    return NextResponse.json(
      { error: "Could not complete the diagnosis. Please try again." },
      { status: 502 },
    );
  }
}

const RequestSchema = z.object({
  problem: z
    .string()
    .trim()
    .min(3, "Please describe the problem in a few words.")
    .max(2000, "Please keep the problem description under 2000 characters."),
});

const ModelOutputSchema = z.object({
  headline: z.string().trim().min(1).max(160),
  quick_fix_summary: z.string().trim().min(1).max(800),
  steps: z.tuple([
    z.string().trim().min(1).max(400),
    z.string().trim().min(1).max(400),
    z.string().trim().min(1).max(400),
  ]),
});

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "been",
  "being",
  "but",
  "by",
  "can",
  "cant",
  "could",
  "did",
  "do",
  "does",
  "dont",
  "for",
  "from",
  "get",
  "got",
  "had",
  "has",
  "have",
  "help",
  "here",
  "how",
  "if",
  "in",
  "into",
  "is",
  "it",
  "its",
  "just",
  "like",
  "make",
  "many",
  "may",
  "me",
  "more",
  "much",
  "my",
  "need",
  "new",
  "no",
  "not",
  "now",
  "of",
  "on",
  "one",
  "only",
  "or",
  "our",
  "out",
  "over",
  "should",
  "so",
  "some",
  "still",
  "take",
  "than",
  "that",
  "the",
  "their",
  "them",
  "then",
  "there",
  "these",
  "they",
  "this",
  "those",
  "to",
  "too",
  "up",
  "us",
  "use",
  "very",
  "want",
  "was",
  "way",
  "we",
  "were",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "will",
  "with",
  "without",
  "would",
  "you",
  "your",
]);

function generateRefId(problem: string): string {
  const tokens = problem
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length >= 3 && !STOP_WORDS.has(word.toLowerCase()))
    .map((word) => word.slice(0, 10));

  const uniqueKeywords: string[] = [];
  for (const token of tokens) {
    if (!uniqueKeywords.includes(token)) {
      uniqueKeywords.push(token);
    }
    if (uniqueKeywords.length === 2) {
      break;
    }
  }

  while (uniqueKeywords.length < 2) {
    uniqueKeywords.push(uniqueKeywords.length === 0 ? "WORK" : "FIX");
  }

  const number = String(randomInt(100, 1000));
  return `BL-${uniqueKeywords[0]}-${uniqueKeywords[1]}-${number}`;
}

function extractJsonObject(rawText: string): unknown {
  const trimmed = rawText.trim();
  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(unfenced);
  } catch {
    const start = unfenced.indexOf("{");
    const end = unfenced.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(unfenced.slice(start, end + 1));
    }
    throw new Error("Unable to read structured diagnosis.");
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = RequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid problem description." },
      { status: 400 },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Diagnosis service is not configured yet." },
      { status: 500 },
    );
  }

  const problemText = parsed.data.problem;
  const refId = generateRefId(problemText);

  const prompt = [
    "You are a practical business problem-solver for BobLabs.",
    "Read the business problem below and give a clear, actionable quick fix written in plain, everyday English.",
    "Do not use technical jargon or acronyms.",
    "Check current real-world best practices when helpful, then write a concise, practical answer.",
    "Reply with ONLY a valid JSON object using these exact keys and no extra text or markdown:",
    '{ "headline": "Short plain-English title (max 10 words)", "quick_fix_summary": "2 concise sentences explaining the practical fix.", "steps": ["Step 1 action in one sentence", "Step 2 action in one sentence", "Step 3 action in one sentence"] }',
    "The steps list must contain exactly 3 items.",
    "",
    `Business problem: ${problemText}`,
  ].join("\n");

  try {
    const callGemini = async (model: string, withSearch: boolean) => {
      const bodyPayload: Record<string, unknown> = {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.4,
        },
      };

      if (withSearch) {
        bodyPayload.tools = [{ google_search: {} }];
      }

      return fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify(bodyPayload),
          cache: "no-store",
        },
      );
    };

    let geminiResponse = await callGemini("gemini-2.5-flash", true);
    if (geminiResponse.status === 404) {
      geminiResponse = await callGemini("gemini-3.5-flash-lite", true);
    }
    if (geminiResponse.status === 429) {
      geminiResponse = await callGemini("gemini-3.5-flash-lite", false);
    }

    if (!geminiResponse.ok) {
      return NextResponse.json(
        { error: "Could not generate a diagnosis right now. Please try again." },
        { status: 502 },
      );
    }

    const geminiData = (await geminiResponse.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string }>;
        };
      }>;
    };

    const rawText =
      geminiData.candidates?.[0]?.content?.parts
        ?.map((part) => (typeof part.text === "string" ? part.text : ""))
        .join("") ?? "";

    if (!rawText.trim()) {
      return NextResponse.json(
        { error: "No diagnosis was returned. Please try again." },
        { status: 502 },
      );
    }

    const structured = ModelOutputSchema.parse(extractJsonObject(rawText));

    // Explicitly construct the response object so no grounding metadata or search queries ever leave the server.
    return NextResponse.json(
      {
        ref_id: refId,
        problem_text: problemText,
        headline: structured.headline,
        quick_fix_summary: structured.quick_fix_summary,
        steps: structured.steps,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "Could not complete the diagnosis. Please try again." },
      { status: 502 },
    );
  }
}
