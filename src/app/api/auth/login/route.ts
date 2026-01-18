import { NextResponse } from "next/server";
import { setAuthedCookie } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = String(body?.email ?? "");
  const password = String(body?.password ?? "");

  const ok =
    email === process.env.AUTH_EMAIL &&
    password === process.env.AUTH_PASSWORD;

  if (!ok) {
    return NextResponse.json({ ok: false, message: "Invalid credentials" }, { status: 401 });
  }

  await setAuthedCookie();
  return NextResponse.json({ ok: true });
}
