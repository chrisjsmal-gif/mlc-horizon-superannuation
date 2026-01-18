import { NextResponse } from "next/server";
import { isAuthedServer } from "@/lib/auth";

export async function GET() {
  return NextResponse.json({ ok: true, authed: isAuthedServer() });
}
