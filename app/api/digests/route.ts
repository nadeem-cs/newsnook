import { NextRequest, NextResponse } from "next/server";
import { getDigestsForDate } from "@/lib/contentstack";
import { getVariantAliasFromSearchParams } from "@/lib/personalize";

/**
 * GET /api/digests?date=YYYY-MM-DD
 * Returns digests for the given date (UTC). date is required and must be YYYY-MM-DD.
 */
export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date");
  if (!date || typeof date !== "string") {
    return NextResponse.json(
      { error: "Missing or invalid query: date (required, YYYY-MM-DD)" },
      { status: 400 }
    );
  }

  const variantAlias = getVariantAliasFromSearchParams(
    Object.fromEntries(request.nextUrl.searchParams)
  );

  try {
    const digests = await getDigestsForDate(date.trim(), variantAlias);
    return NextResponse.json(
      digests.map((d) => ({
        uid: d.uid,
        title: d.title,
        slug: d.slug ?? d.uid,
        date: d.date,
      }))
    );
  } catch (e) {
    return NextResponse.json(
      { error: "Failed to fetch digests" },
      { status: 500 }
    );
  }
}
