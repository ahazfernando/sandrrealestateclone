import { NextResponse } from "next/server";

import { seedSampleInquiriesIfNeeded } from "@/lib/inquiries";
import { verifyFirebaseIdToken } from "@/lib/verify-firebase-token";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await verifyFirebaseIdToken(token);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await seedSampleInquiriesIfNeeded();
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to seed inquiries.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
