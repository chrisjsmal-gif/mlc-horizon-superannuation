import { NextResponse } from "next/server";
import { clearAuthedCookie } from "@/lib/auth";

export async function POST() {
  await clearAuthedCookie();
  return NextResponse.json({ ok: true });
}
