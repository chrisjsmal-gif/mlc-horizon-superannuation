import { NextResponse } from "next/server";
import { getLoginEnv, signSession } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = (body?.email ?? "").toString();
  const password = (body?.password ?? "").toString();

  const env = getLoginEnv();

  const ok = email === env.email && password === env.password;
  if (!ok) {
    return NextResponse.json({ ok: false, message: "Invalid credentials" }, { status: 401 });
  }

  const token = signSession(email);

  const res = NextResponse.json({ ok: true });
  res.cookies.set("mlc_session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}
