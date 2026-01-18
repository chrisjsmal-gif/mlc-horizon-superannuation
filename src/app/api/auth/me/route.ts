import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { verifySession } from "@/lib/auth";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("mlc_session")?.value;

  if (!token) return NextResponse.json({ loggedIn: false });

  const v = verifySession(token);
  if (!v.ok) return NextResponse.json({ loggedIn: false });

  return NextResponse.json({ loggedIn: true, email: v.email });
}