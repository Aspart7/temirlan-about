"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Code2, Crosshair, RotateCcw } from "lucide-react";
import {
  buildDeepLinkReportUrl,
  LIVE_FUNNELLENS_URL,
  type Locale,
  type LocaleContent,
} from "@/data/profile";

interface FunnelLensFormDemoProps {
  demo: LocaleContent["funnelDemo"];
  locale: Locale;
}

export function FunnelLensFormDemo({ demo, locale }: FunnelLensFormDemoProps) {
  const [mode, setMode] = useState<"original" | "fixed">("original");
  const [explained, setExplained] = useState(false);

  const reportHref = buildDeepLinkReportUrl(locale);

  const handleOpenExplanation = () => {
    setMode("original");
    setExplained(true);
  };

  return (
    <section
      id="funnellens-demo"
      className="rounded-3xl border border-[#F4F0E8]/12 bg-[#161E31] p-4 shadow-2xl sm:p-6 lg:p-8"
    >
      {/* Top Bar: Title + Original / Fixed Toggle */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#F4F0E8]/10 pb-5 lg:flex-row lg:items-center">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
            {demo.eyebrow}
          </p>
          <h2 className="font-display text-xl font-bold tracking-tight text-[#F4F0E8] sm:text-2xl">
            {demo.title}
          </h2>
        </div>

        <div
          className="inline-flex shrink-0 self-start rounded-xl border border-[#F4F0E8]/15 bg-[#101625] p-1"
          role="tablist"
          aria-label="Form state toggle"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "original"}
            onClick={() => setMode("original")}
            className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === "original"
                ? "bg-[#FFB45B] text-[#101625] shadow-sm"
                : "text-[#B5B1A7] hover:text-[#F4F0E8]"
            }`}
          >
            {demo.modeOriginal}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "fixed"}
            onClick={() => {
              setMode("fixed");
              setExplained(true);
            }}
            className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === "fixed"
                ? "bg-[#FFB45B] text-[#101625] shadow-sm"
                : "text-[#B5B1A7] hover:text-[#F4F0E8]"
            }`}
          >
            {demo.modeFixed}
          </button>
        </div>
      </div>

      {/* Main Interactive Split: Crisp Light LedgerLane Fragment on Dark Canvas + Side Explanation */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Crisp Light-Mode LedgerLane Form Fragment */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#F4F0E8]/20 bg-[#F8FAFC] text-[#0F172A] shadow-xl">
            {/* Fake browser strip of light SaaS capture */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-teal-700 text-[10px] font-bold text-white">
                  L
                </span>
                <span className="text-xs font-bold text-slate-900">LedgerLane</span>
                <span className="hidden rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500 sm:inline">
                  ledgerlane.example.com
                </span>
              </div>
              <span
                className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                  mode === "original"
                    ? "bg-amber-100 text-amber-900"
                    : "bg-emerald-100 text-emerald-900"
                }`}
              >
                {mode === "original" ? demo.originalBadge : demo.fixedBadge}
              </span>
            </div>

            {/* Zoomed Form Stage (Highly legible on 390px, 703px, and 1440px!) */}
            <div className="space-y-4 p-4 sm:p-6">
              <div>
                <p className="font-display text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  Approve team expenses before month-end chaos
                </p>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Policy checks, multi-step sign-offs, and ERP sync for growing finance teams.
                </p>
              </div>

              {mode === "original" ? (
                <div className="relative rounded-xl border-2 border-dashed border-amber-500 bg-white p-3.5 shadow-sm sm:p-4">
                  {/* Single Amber Pin anchored directly on the phone field */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
                    <button
                      type="button"
                      onClick={handleOpenExplanation}
                      aria-expanded={explained}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#101625] px-3 py-1.5 text-xs font-semibold text-[#F4F0E8] shadow-md transition hover:bg-[#1C263D]"
                    >
                      <span className="amber-pin-pulse inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FFB45B] font-mono text-xs font-extrabold text-[#101625]">
                        !
                      </span>
                      <span>{demo.pinQuestion}</span>
                    </button>

                    <span className="font-mono text-[11px] font-semibold text-amber-800">
                      {demo.ruleBadge}
                    </span>
                  </div>

                  {/* Original Field + Vague "Continue" CTA */}
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <div
                      onClick={handleOpenExplanation}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleOpenExplanation();
                        }
                      }}
                      className="flex flex-1 cursor-pointer items-center justify-between rounded-xl border border-amber-400 bg-amber-50/40 px-3.5 py-2.5 text-left transition hover:bg-amber-50"
                    >
                      <div>
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-rose-700">
                          {demo.phoneLabel}
                        </span>
                        <span className="text-sm font-medium text-slate-700">
                          {demo.phoneValue}
                        </span>
                      </div>
                      <Crosshair className="h-4 w-4 shrink-0 text-amber-700" />
                    </div>

                    <div className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white">
                      {demo.ctaBefore}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border-2 border-emerald-500 bg-white p-3.5 shadow-sm sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                      <Check className="h-3.5 w-3.5" />
                      <span>{demo.emailHelper}</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 line-through">
                      {demo.phoneLabel}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <div className="flex flex-1 items-center rounded-xl border border-emerald-400 bg-emerald-50/35 px-3.5 py-2.5">
                      <div>
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                          {demo.emailLabel}
                        </span>
                        <span className="text-sm font-medium text-slate-800">
                          {demo.emailValue}
                        </span>
                      </div>
                    </div>

                    <div className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-700 px-4 text-center text-sm font-semibold text-white shadow-sm">
                      {demo.ctaAfter}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right (or directly below on Mobile 390px): Pin Explanation Card */}
        <div className="space-y-4 lg:col-span-5">
          {explained ? (
            <div className="space-y-4 rounded-2xl border border-[#FFB45B]/40 bg-[#101625] p-5 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-[#FFB45B]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#FFB45B]">
                  {demo.ruleBadge}
                </span>
                <span className="font-mono text-[11px] text-[#B5B1A7]">
                  elementId: ll-phone-field
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#B5B1A7]">
                  {demo.explanationTitle}
                </p>
                <p className="font-display text-lg font-bold leading-snug text-[#F4F0E8]">
                  «{demo.explanationBody}»
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {mode === "original" ? (
                  <button
                    type="button"
                    onClick={() => setMode("fixed")}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFB45B] px-4 py-2 text-xs font-bold text-[#101625] transition hover:bg-[#ffc37a]"
                  >
                    <span>{demo.showFixBtn}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setMode("original")}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F4F0E8]/20 bg-[#161E31] px-4 py-2 text-xs font-semibold text-[#F4F0E8] transition hover:bg-[#1C263D]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-[#FFB45B]" />
                    <span>{demo.showOriginalBtn}</span>
                  </button>
                )}

                <a
                  href={reportHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#FFB45B]/35 px-3.5 py-2 text-xs font-semibold text-[#FFB45B] transition hover:bg-[#FFB45B]/10"
                >
                  <span>{demo.openFullReport}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-4 rounded-2xl border border-[#F4F0E8]/12 bg-[#101625] p-5">
              <p className="font-mono text-xs text-[#FFB45B]">
                ← {demo.pinQuestion}
              </p>
              <p className="text-sm leading-relaxed text-[#B5B1A7]">
                {demo.zeroAuthTag}. {demo.eyebrow}.
              </p>
              <button
                type="button"
                onClick={handleOpenExplanation}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFB45B] px-4 py-2 text-xs font-bold text-[#101625] transition hover:bg-[#ffc37a]"
              >
                <Crosshair className="h-4 w-4" />
                <span>{demo.pinQuestion}</span>
              </button>
            </div>
          )}

          {/* Direct Links Row */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {!explained && (
              <>
                <a
                  href={reportHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-[#FFB45B] hover:underline"
                >
                  <span>{demo.openFullReport}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <span className="text-[#F4F0E8]/20">·</span>
              </>
            )}
            <a
              href={`${LIVE_FUNNELLENS_URL}/?lang=${locale}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 text-[#B5B1A7] hover:text-[#F4F0E8]"
            >
              <span>{demo.openLiveApp}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span className="text-[#F4F0E8]/20">·</span>
            <a
              href="https://github.com/Aspart7/funnellens"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 text-[#B5B1A7] hover:text-[#F4F0E8]"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>{demo.githubRepo}</span>
            </a>
          </div>
        </div>
      </div>

      {/* One Engineering Decision Right Below */}
      <div className="mt-6 rounded-2xl border border-[#F4F0E8]/10 bg-[#101625]/70 p-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h3 className="font-display text-base font-bold text-[#F4F0E8]">
            {demo.engineeringHeading}
          </h3>
          <span className="font-mono text-[11px] text-[#FFB45B]">
            capture.ts · rubric.ts · PinCanvas.tsx
          </span>
        </div>
        <p className="mt-1 text-xs text-[#B5B1A7]">{demo.engineeringSummary}</p>
        <ul className="mt-3 grid gap-2.5 md:grid-cols-3">
          {demo.engineeringBullets.map((item, i) => (
            <li
              key={i}
              className="rounded-xl border border-[#F4F0E8]/10 bg-[#161E31] p-3.5 text-xs leading-relaxed text-[#E3DFD6]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
