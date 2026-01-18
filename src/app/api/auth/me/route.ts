import { NextResponse } from "next/server";
import { isAuthedServer } from "@/lib/auth";

export async function GET() {
  const authed = await isAuthedServer();
  return NextResponse.json({ ok: true, authed });
}
