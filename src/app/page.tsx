import { PortfolioClient } from "@/components/PortfolioClient";
import type { Locale, ViewMode } from "@/data/profile";
import { getSnapshotActivity } from "@/lib/github-activity";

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
  searchParams: Promise<{
    lang?: string | string[];
    view?: string | string[];
    simulateGithubError?: string | string[];
  }>;
}) {
  const resolved = await searchParams;
  const initialLocale = resolveLocale(resolved.lang);
  const initialView = resolveView(resolved.view);
  const forceFallbackRaw = Array.isArray(resolved.simulateGithubError)
    ? resolved.simulateGithubError[0]
    : resolved.simulateGithubError;

  // Serve synchronous verified snapshot on SSR; client refreshes live GitHub commits asynchronously.
  const initialActivity = getSnapshotActivity();

  return (
    <PortfolioClient
      initialLocale={initialLocale}
      initialView={initialView}
      initialActivity={initialActivity}
      simulateGithubError={forceFallbackRaw === "1"}
    />
  );
}
