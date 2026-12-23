import { NextResponse } from "next/server";
import { getSearchIndex } from "@/lib/search-index";

// Generated once at build time and fetched when the search dialog first opens.
export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json(await getSearchIndex());
}
