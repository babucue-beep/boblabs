import { timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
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

function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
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

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase credentials are not configured." },
      { status: 500 },
    );
  }

  const payload = {
    ref_id: parsed.data.ref_id,
    problem_text: parsed.data.problem_text,
    quick_fix_summary: parsed.data.quick_fix_summary,
    steps: parsed.data.steps,
    notes: parsed.data.notes ?? null,
  };

  const { data, error } = await supabase
    .from("client_briefs")
    .upsert(payload, { onConflict: "ref_id" })
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { error: "Failed to save client brief." },
      { status: 500 },
    );
  }

  return NextResponse.json(data, { status: 201 });
}

export async function GET(request: Request) {
  const authError = authorizeControlKey(request);
  if (authError) {
    return authError;
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase credentials are not configured." },
      { status: 500 },
    );
  }

  const { data, error } = await supabase
    .from("client_briefs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: "Failed to fetch client briefs." },
      { status: 500 },
    );
  }

  return NextResponse.json(data ?? [], { status: 200 });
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

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase credentials are not configured." },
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

  const { data, error } = await supabase
    .from("client_briefs")
    .update(updates)
    .eq("id", parsed.data.id)
    .select()
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { error: "Failed to update client brief." },
      { status: 500 },
    );
  }

  if (!data) {
    return NextResponse.json({ error: "Brief not found." }, { status: 404 });
  }

  return NextResponse.json(data, { status: 200 });
}
