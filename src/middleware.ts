import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const rawLang = searchParams.get("lang");
  const lang =
    rawLang === "en" || rawLang === "kk" || rawLang === "zh" || rawLang === "ru"
      ? rawLang
      : "ru";

  const rawView = searchParams.get("view");
  const view = rawView === "brief" || rawView === "hr" ? "brief" : "portfolio";

  const reqHeaders = new Headers(request.headers);
  reqHeaders.set("x-portfolio-lang", lang);
  reqHeaders.set("x-portfolio-view", view);

  return NextResponse.next({
    request: { headers: reqHeaders },
  });
}

export const config = {
  matcher: ["/"],
};
