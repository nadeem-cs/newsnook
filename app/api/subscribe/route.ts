import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/subscribe
 * Accepts newsletter subscription (fullName, email).
 * Can be wired to Contentstack Automation webhook or Management API.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const fullName = typeof body?.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";

    if (!fullName || !email) {
      return NextResponse.json(
        { error: "fullName and email are required" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email" },
        { status: 400 }
      );
    }

    // TODO: forward to Contentstack Automation (webhook or Management API)
    // e.g. await fetch(process.env.CONTENTSTACK_AUTOMATION_WEBHOOK_URL, { method: "POST", body: ... })

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Subscribe failed" },
      { status: 500 }
    );
  }
}
