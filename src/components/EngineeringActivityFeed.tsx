"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Clock, GitCommitHorizontal, Send } from "lucide-react";
import type { Locale, LocaleContent } from "@/data/profile";
import type { EngineeringActivityResult } from "@/lib/github-activity";
import { useIsVisible } from "@/hooks/useMotionGuards";

interface EngineeringActivityFeedProps {
  data: LocaleContent["activity"];
  initialActivity: EngineeringActivityResult;
  locale: Locale;
  simulateError?: boolean;
}

const SHORT_MONTHS: Record<Locale, readonly string[]> = {
  ru: ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  kk: ["қаң", "ақп", "нау", "сәу", "мам", "мау", "шіл", "там", "қыр", "қаз", "қар", "жел"],
  zh: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
};

function formatShortDate(iso: string, locale: Locale): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso.slice(0, 10);
  const day = dt.getUTCDate();
  const month = SHORT_MONTHS[locale][dt.getUTCMonth()] ?? "";
  if (locale === "zh") return `${month}${day}日`;
  return `${day} ${month}`;
}

function formatUpdatedStamp(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;
  return dt.toISOString().replace("T", " ").slice(0, 16) + " UTC";
}

export function EngineeringActivityFeed({
  data,
  initialActivity,
  locale,
  simulateError = false,
}: EngineeringActivityFeedProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isVisible = useIsVisible(sectionRef);
  const [activity, setActivity] = useState<EngineeringActivityResult>(initialActivity);
  const [astanaTime, setAstanaTime] = useState<string>("—:—:—");

  // Off-critical-path async GitHub refresh (falls back gracefully to verified snapshot on failure)
  useEffect(() => {
    if (simulateError) {
      setActivity(initialActivity);
      return;
    }
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/api/activity", { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as EngineeringActivityResult;
        if (!cancelled && Array.isArray(json.items) && json.items.length > 0) {
          setActivity(json);
        }
      } catch {
        // Retain snapshot cleanly on offline/rate-limit failure
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [initialActivity, simulateError]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Almaty",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setAstanaTime(formatted);
      } catch {
        setAstanaTime("UTC+5");
      }
    };

    updateClock();
    if (!isVisible) return;

    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, [isVisible]);

  return (
    <section
      id="engineering-activity"
      ref={sectionRef}
      data-activity-source={activity.source}
      className="border-b border-[#F4F0E8]/10 bg-[#0F1627]"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Real GitHub Activity Table */}
          <div className="min-w-0 space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                  {data.eyebrow}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#F4F0E8] sm:text-2xl">
                  {data.title}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  data-testid="activity-source-badge"
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                    activity.source === "github"
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                      : "border-[#FFB45B]/35 bg-[#FFB45B]/10 text-[#FFB45B]"
                  }`}
                >
                  {activity.source === "github" ? data.liveBadge : data.fallbackBadge}
                </span>
                <span
                  data-testid="activity-updated-at"
                  className="font-mono text-[10px] text-[#8E8B82]"
                >
                  {formatUpdatedStamp(activity.updatedAt)}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#B5B1A7] sm:text-sm">{data.subtitle}</p>

            <ul className="divide-y divide-[#F4F0E8]/10 overflow-hidden rounded-2xl border border-[#F4F0E8]/12 bg-[#0B101C]">
              {activity.items.map((item) => {
                const badgeClass =
                  item.type === "feat"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : item.type === "fix"
                      ? "bg-[#FFB45B]/20 text-[#FFB45B]"
                      : "bg-sky-500/15 text-sky-300";

                return (
                  <li
                    key={`${item.repo}-${item.id}`}
                    className="ui-transition flex flex-col justify-between gap-2 px-4 py-3 sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 sm:flex-nowrap">
                      <span
                        className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${badgeClass}`}
                      >
                        {item.type}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-[#FFB45B]">
                        {item.repo}
                      </span>
                      <span className="line-clamp-2 min-w-0 text-xs text-[#E3DFD6] sm:line-clamp-none sm:truncate">
                        {item.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 self-end font-mono text-[11px] sm:self-center">
                      <span className="text-[#8E8B82]">
                        {formatShortDate(item.dateIso, locale)}
                      </span>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#FFB45B] hover:underline"
                      >
                        <GitCommitHorizontal className="h-3.5 w-3.5" />
                        <span>{item.id}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Live Astana (UTC+5) Clock & Honest Telegram Availability */}
          <div className="flex min-w-0 flex-col justify-between space-y-5 rounded-2xl border border-[#F4F0E8]/14 bg-[#151D30] p-5 lg:col-span-4">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                <Clock className="h-3.5 w-3.5" />
                <span>{data.clockLabel}</span>
              </p>
              <p
                data-testid="astana-live-clock"
                className="font-mono text-3xl font-bold tracking-tight tabular-nums text-[#F4F0E8] sm:text-4xl"
              >
                {astanaTime}
              </p>
            </div>

            <div className="space-y-3 border-t border-[#F4F0E8]/10 pt-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#E3DFD6]">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{data.telegramStatus}</span>
              </div>
              <a
                href="https://t.me/yobxes"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-transition inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#FFB45B] px-4 py-2 text-xs font-bold text-[#101625] hover:-translate-y-0.5 hover:bg-[#ffc37a] active:scale-[0.98]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>t.me/yobxes</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
