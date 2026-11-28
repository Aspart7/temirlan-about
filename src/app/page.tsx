import { PortfolioClient } from "@/components/PortfolioClient";
import type { Locale, ViewMode } from "@/data/profile";

function resolveLocale(raw?: string | string[]): Locale {
  const val = Array.isArray(raw) ? raw[0] : raw;
  if (val === "en" || val === "kk" || val === "zh" || val === "ru") {
    return val;
  }
  return "ru";
}

function resolveView(raw?: string | string[]): ViewMode {
  const val = Array.isArray(raw) ? raw[0] : raw;
  if (val === "brief" || val === "hr") {
    return "brief";
  }
  return "portfolio";
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string | string[]; view?: string | string[] }>;
}) {
  const resolved = await searchParams;
  const initialLocale = resolveLocale(resolved.lang);
  const initialView = resolveView(resolved.view);
  return <PortfolioClient initialLocale={initialLocale} initialView={initialView} />;
}
