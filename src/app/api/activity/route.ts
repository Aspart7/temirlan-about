import { NextResponse } from "next/server";
import { getEngineeringActivity } from "@/lib/github-activity";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const forceFallback = url.searchParams.get("simulateGithubError") === "1";
  const result = await getEngineeringActivity({ forceFallback });
  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
