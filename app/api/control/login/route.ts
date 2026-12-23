import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { key } = await request.json().catch(() => ({ key: "" }));
  const validKey = process.env.BOBLABS_CONTROL_KEY;

  if (!validKey) {
    return NextResponse.json(
      { error: "BOBLABS_CONTROL_KEY is not configured in environment variables." },
      { status: 500 },
    );
  }

  if (!key || key !== validKey) {
    return NextResponse.json({ error: "Invalid passcode." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set("boblabs_control", validKey, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete("boblabs_control");
  return response;
}
