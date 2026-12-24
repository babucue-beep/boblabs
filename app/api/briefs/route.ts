import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";

const CreateBriefSchema = z.object({
  ref_id: z.string().trim().min(1).max(64),
  problem_text: z.string().trim().min(1).max(2000),
  quick_fix_summary: z.string().trim().min(1).max(1200),
  steps: z.array(z.string().trim().min(1).max(500)).min(1).max(10),
  notes: z.string().trim().max(4000).optional().nullable(),
});

const PatchBriefSchema = z
  .object({
    id: z.union([z.string().trim().min(1), z.number().int().positive()]),
    status: z.string().trim().min(1).max(64).optional(),
    notes: z.string().trim().max(4000).nullable().optional(),
  })
  .refine((data) => data.status !== undefined || data.notes !== undefined, {
    message: "Provide at least one field to update (status or notes).",
  });

interface SupabaseConfig {
  url: string;
  key: string;
}

function getSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !key) {
    return null;
  }

  return { url, key };
}

/**
 * Direct PostgREST headers supporting BOTH:
 * - New Supabase secret keys (`sb_secret_...`) via `apikey`
 * - Legacy `service_role` JWT keys via `apikey` + `Authorization: Bearer ...`
 */
function buildSupabaseHeaders(key: string, prefer?: string): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: key,
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (!key.startsWith("sb_secret_")) {
    headers.Authorization = `Bearer ${key}`;
  }

  if (prefer) {
    headers.Prefer = prefer;
  }

  return headers;
}

interface PostgrestErrorBody {
  message?: string;
  details?: string | null;
  hint?: string | null;
  code?: string;
  error?: string;
}

async function parseSupabaseError(response: Response): Promise<{
  status: number;
  error: string;
  code?: string;
  details?: string | null;
  hint?: string | null;
}> {
  const raw = await response.text().catch(() => "");
  let parsed: PostgrestErrorBody | null = null;
  try {
    parsed = raw ? (JSON.parse(raw) as PostgrestErrorBody) : null;
  } catch {
    parsed = null;
  }

  const message =
    parsed?.message ||
    parsed?.error ||
    raw ||
    `Supabase request failed with HTTP ${response.status}`;

  return {
    status: response.status,
    error: message,
    ...(parsed?.code ? { code: parsed.code } : {}),
    ...(parsed?.details !== undefined ? { details: parsed.details } : {}),
    ...(parsed?.hint !== undefined ? { hint: parsed.hint } : {}),
  };
}

function authorizeControlKey(request: Request): NextResponse | null {
  const validKey = process.env.BOBLABS_CONTROL_KEY;
  if (!validKey) {
    return NextResponse.json(
      { error: "BOBLABS_CONTROL_KEY is not configured." },
      { status: 500 },
    );
  }

  const providedKey = request.headers.get("x-control-key") ?? "";
  const a = Buffer.from(providedKey);
  const b = Buffer.from(validKey);

  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  return null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = CreateBriefSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid brief payload." },
      { status: 400 },
    );
  }

  const config = getSupabaseConfig();
  if (!config) {
    return NextResponse.json(
      {
        error:
          "Supabase credentials are not configured (missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY).",
      },
      { status: 500 },
    );
  }

  // Strictly match public.client_briefs columns
  const payload = {
    ref_id: parsed.data.ref_id,
    problem_text: parsed.data.problem_text,
    quick_fix_summary: parsed.data.quick_fix_summary,
    steps: parsed.data.steps,
    notes: parsed.data.notes ?? null,
  };

  try {
    const endpoint = `${config.url}/rest/v1/client_briefs?on_conflict=ref_id`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: buildSupabaseHeaders(
        config.key,
        "resolution=merge-duplicates,return=representation",
      ),
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!response.ok) {
      const errInfo = await parseSupabaseError(response);
      console.error("[briefs][POST] Supabase error:", errInfo);
      return NextResponse.json(errInfo, { status: response.status });
    }

    const rows = (await response.json()) as unknown[];
    const saved = Array.isArray(rows) ? rows[0] ?? null : rows;
    return NextResponse.json(saved, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected error contacting Supabase.";
    console.error("[briefs][POST] Network/runtime error:", err);
    return NextResponse.json({ error: message, status: 502 }, { status: 502 });
  }
}

export async function GET(request: Request) {
  const authError = authorizeControlKey(request);
  if (authError) {
    return authError;
  }

  const config = getSupabaseConfig();
  if (!config) {
    return NextResponse.json(
      {
        error:
          "Supabase credentials are not configured (missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY).",
      },
      { status: 500 },
    );
  }

  try {
    const endpoint = `${config.url}/rest/v1/client_briefs?select=*&order=created_at.desc`;
    const response = await fetch(endpoint, {
      method: "GET",
      headers: buildSupabaseHeaders(config.key),
      cache: "no-store",
    });

    if (!response.ok) {
      const errInfo = await parseSupabaseError(response);
      console.error("[briefs][GET] Supabase error:", errInfo);
      return NextResponse.json(errInfo, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data ?? [], { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected error contacting Supabase.";
    console.error("[briefs][GET] Network/runtime error:", err);
    return NextResponse.json({ error: message, status: 502 }, { status: 502 });
  }
}

export async function PATCH(request: Request) {
  const authError = authorizeControlKey(request);
  if (authError) {
    return authError;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = PatchBriefSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update payload." },
      { status: 400 },
    );
  }

  const config = getSupabaseConfig();
  if (!config) {
    return NextResponse.json(
      {
        error:
          "Supabase credentials are not configured (missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY).",
      },
      { status: 500 },
    );
  }

  const updates: { status?: string; notes?: string | null } = {};
  if (parsed.data.status !== undefined) {
    updates.status = parsed.data.status;
  }
  if (parsed.data.notes !== undefined) {
    updates.notes = parsed.data.notes;
  }

  try {
    const encodedId = encodeURIComponent(String(parsed.data.id));
    const endpoint = `${config.url}/rest/v1/client_briefs?id=eq.${encodedId}`;
    const response = await fetch(endpoint, {
      method: "PATCH",
      headers: buildSupabaseHeaders(config.key, "return=representation"),
      body: JSON.stringify(updates),
      cache: "no-store",
    });

    if (!response.ok) {
      const errInfo = await parseSupabaseError(response);
      console.error("[briefs][PATCH] Supabase error:", errInfo);
      return NextResponse.json(errInfo, { status: response.status });
    }

    const rows = (await response.json()) as unknown[];
    const updated = Array.isArray(rows) ? rows[0] ?? null : rows;

    if (!updated) {
      return NextResponse.json({ error: "Brief not found." }, { status: 404 });
    }

    return NextResponse.json(updated, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected error contacting Supabase.";
    console.error("[briefs][PATCH] Network/runtime error:", err);
    return NextResponse.json({ error: message, status: 502 }, { status: 502 });
  }
}
