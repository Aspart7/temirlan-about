"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Code2, Crosshair, RotateCcw } from "lucide-react";
import {
  buildDeepLinkReportUrl,
  LIVE_FUNNELLENS_URL,
  type Locale,
  type LocaleContent,
  type PinStepItem,
} from "@/data/profile";

interface FunnelLensFormDemoProps {
  demo: LocaleContent["funnelDemo"];
  locale: Locale;
}

export function FunnelLensFormDemo({ demo, locale }: FunnelLensFormDemoProps) {
  const [mode, setMode] = useState<"original" | "fixed">("original");
  const [explained, setExplained] = useState(false);
  const [pinStep, setPinStep] = useState<PinStepItem["id"]>("element");

  const reportHref = buildDeepLinkReportUrl(locale);
  const activeStepData =
    demo.pinSteps.find((step) => step.id === pinStep) ?? demo.pinSteps[0];

  if (!activeStepData) {
    return null;
  }

  const handleOpenExplanation = () => {
    setMode("original");
    setExplained(true);
  };

  return (
    <section
      id="funnellens-demo"
      className="relative overflow-hidden rounded-3xl border border-[#F4F0E8]/14 bg-[#161E31]/95 p-4 shadow-2xl sm:p-6 lg:p-8"
    >
      {/* Subtle Blueprint Grid Layer Behind Main Product Demo */}
      <div
        aria-hidden="true"
        className="bg-coord-grid pointer-events-none absolute inset-0 opacity-65"
      />

      <div className="relative z-10">
        {/* Top Bar: Title + Original / Fixed Toggle */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#F4F0E8]/12 pb-5 lg:flex-row lg:items-center">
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
              className={`ui-transition min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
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
              className={`ui-transition min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                mode === "fixed"
                  ? "bg-[#FFB45B] text-[#101625] shadow-sm"
                  : "text-[#B5B1A7] hover:text-[#F4F0E8]"
              }`}
            >
              {demo.modeFixed}
            </button>
          </div>
        </div>

        {/* Main Interactive Split: Light LedgerLane Screen + Leader Annotation + Explanation */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Left: High-Contrast Light LedgerLane Capture Fragment */}
          <div className="relative lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#F4F0E8]/25 bg-[#F8FAFC] text-[#0F172A] shadow-2xl">
              {/* Browser strip */}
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

              {/* Zoomed Form Stage */}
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
                  <div className="ui-transition relative rounded-xl border-2 border-dashed border-amber-500 bg-white p-3.5 shadow-sm sm:p-4">
                    {/* Single Amber Pin anchored on phone field */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
                      <button
                        type="button"
                        onClick={handleOpenExplanation}
                        aria-expanded={explained}
                        className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#101625] px-3 py-1.5 text-xs font-semibold text-[#F4F0E8] shadow-md hover:bg-[#1C263D]"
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

                    {/* Phone Field + Vague CTA */}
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
                        className="ui-transition flex flex-1 cursor-pointer items-center justify-between rounded-xl border border-amber-400 bg-amber-50/45 px-3.5 py-2.5 text-left hover:bg-amber-50"
                      >
                        <div>
                          <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-rose-700">
                            {demo.phoneLabel}
                          </span>
                          <span className="text-sm font-medium text-slate-800">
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
                  <div className="ui-transition rounded-xl border-2 border-emerald-500 bg-white p-3.5 shadow-sm sm:p-4">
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

            {/* Subtle Desktop Annotation Leader Line Linking Form Stage -> Explanation Panel */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 top-1/2 hidden h-6 w-6 -translate-y-1/2 lg:block"
              viewBox="0 0 24 24"
              fill="none"
            >
              <line
                x1="0"
                y1="12"
                x2="24"
                y2="12"
                stroke="#FFB45B"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx="4" cy="12" r="2.5" fill="#FFB45B" />
            </svg>
          </div>

          {/* Right (or directly below on Phone): Pin Explanation Panel */}
          <div className="space-y-4 lg:col-span-5">
            {explained ? (
              <div className="ui-transition space-y-4 rounded-2xl border border-[#FFB45B]/45 bg-[#101625] p-5 shadow-lg">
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
                      className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFB45B] px-4 py-2 text-xs font-bold text-[#101625] hover:bg-[#ffc37a]"
                    >
                      <span>{demo.showFixBtn}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setMode("original")}
                      className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F4F0E8]/20 bg-[#161E31] px-4 py-2 text-xs font-semibold text-[#F4F0E8] hover:bg-[#1C263D]"
                    >
                      <RotateCcw className="h-3.5 w-3.5 text-[#FFB45B]" />
                      <span>{demo.showOriginalBtn}</span>
                    </button>
                  )}

                  <a
                    href={reportHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-transition inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#FFB45B]/40 px-3.5 py-2 text-xs font-semibold text-[#FFB45B] hover:bg-[#FFB45B]/10"
                  >
                    <span>{demo.openFullReport}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="ui-transition space-y-4 rounded-2xl border border-[#F4F0E8]/14 bg-[#101625] p-5">
                <p className="font-mono text-xs text-[#FFB45B]">← {demo.pinQuestion}</p>
                <p className="text-sm leading-relaxed text-[#B5B1A7]">
                  {demo.zeroAuthTag}. {demo.eyebrow}.
                </p>
                <button
                  type="button"
                  onClick={handleOpenExplanation}
                  className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFB45B] px-4 py-2 text-xs font-bold text-[#101625] hover:bg-[#ffc37a]"
                >
                  <Crosshair className="h-4 w-4" />
                  <span>{demo.pinQuestion}</span>
                </button>
              </div>
            )}

            {/* Direct Links */}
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

        {/* Interactive 3-Step Engineering Diagram: Элемент -> Координаты -> Пин */}
        <div
          id="dom-mapping"
          className="mt-7 rounded-2xl border border-[#F4F0E8]/12 bg-[#101625]/92 p-4 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-[#F4F0E8]/10 pb-4 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-display text-base font-bold text-[#F4F0E8] sm:text-lg">
                {demo.pinStepsHeading}
              </h3>
              <p className="mt-0.5 text-xs text-[#B5B1A7]">{demo.pinStepsSubheading}</p>
            </div>

            <div
              className="flex flex-wrap gap-1.5 rounded-xl border border-[#F4F0E8]/15 bg-[#161E31] p-1"
              role="tablist"
              aria-label={demo.pinStepsHeading}
            >
              {demo.pinSteps.map((step) => {
                const isSelected = pinStep === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setPinStep(step.id)}
                    className={`ui-transition inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      isSelected
                        ? "bg-[#FFB45B] text-[#101625]"
                        : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-80">{step.stepNumber}</span>
                    <span>{step.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-center">
            {/* Step Details & Verified Source Formula */}
            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono text-xs font-semibold text-[#FFB45B]">
                {activeStepData.codeRef}
              </p>
              <h4 className="font-display text-lg font-bold text-[#F4F0E8]">
                {activeStepData.title}
              </h4>
              <p className="text-xs leading-relaxed text-[#D8D3C9] sm:text-sm">
                {activeStepData.description}
              </p>
              <div className="rounded-xl border border-[#FFB45B]/25 bg-[#161E31] px-3.5 py-2.5">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#B5B1A7]">
                  {activeStepData.calloutTitle}
                </span>
                <span className="mt-0.5 block font-mono text-xs font-semibold text-[#FFB45B]">
                  {activeStepData.calloutValue}
                </span>
              </div>
            </div>

            {/* Interactive 16:10 Mini Viewport Reflecting Step 1 / 2 / 3 */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#F4F0E8]/20 bg-[#F8FAFC] p-3 text-[#0F172A] shadow-inner sm:p-4">
                {/* Coordinate grid overlay active especially in Coordinates step */}
                <div
                  aria-hidden="true"
                  className={`ui-transition pointer-events-none absolute inset-0 ${
                    pinStep === "coords" ? "opacity-100" : "opacity-25"
                  }`}
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(16, 22, 37, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 22, 37, 0.14) 1px, transparent 1px)",
                    backgroundSize: "12.5% 12.5%",
                  }}
                />

                {/* Minimal faithful 1280x800 hero schematic matching sample-audits.ts coordinates */}
                <div className="relative h-full w-full font-sans">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-1.5 text-[10px] text-slate-500 sm:text-xs">
                    <span className="font-bold text-slate-900">LedgerLane</span>
                    <span className="font-mono text-[10px]">viewport: 1280×800</span>
                  </div>

                  {/* Hero Badge & Headline matching xPct 6.25 */}
                  <div
                    className="absolute left-[6.25%] top-[18%] h-[7%] w-[34%] rounded bg-emerald-100/80"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute left-[6.25%] top-[28%] h-[11%] w-[46%] rounded bg-slate-800/85"
                    aria-hidden="true"
                  />

                  {/* ll-phone-field at exact xPct=6.25, yPct=45.5, wPct=28, hPct=10% visual clarity */}
                  <div
                    data-pin-step={pinStep}
                    className={`ui-transition absolute left-[6.25%] top-[45.5%] flex h-[16%] w-[44%] items-center justify-between rounded-md px-2 text-[10px] sm:w-[34%] sm:text-xs ${
                      pinStep === "element"
                        ? "border-2 border-emerald-600 bg-emerald-50 font-semibold text-emerald-950 ring-4 ring-emerald-500/20"
                        : pinStep === "coords"
                          ? "border-2 border-dashed border-amber-600 bg-amber-50 text-amber-950"
                          : "border border-amber-500 bg-amber-50/70 text-slate-900"
                    }`}
                  >
                    <span className="truncate font-mono text-[10px] sm:text-[11px]">
                      Work phone *
                    </span>
                  </div>

                  {/* Submit button right beside it */}
                  <div
                    className="absolute left-[52%] top-[45.5%] flex h-[16%] w-[20%] items-center justify-center rounded-md bg-teal-700/85 text-[10px] font-semibold text-white sm:left-[42%]"
                    aria-hidden="true"
                  >
                    Continue
                  </div>

                  {/* STEP 1 OVERLAY: Element tag callout */}
                  {pinStep === "element" && (
                    <div className="ui-transition absolute left-[6.25%] top-[66%] rounded-md bg-[#101625] px-2.5 py-1 font-mono text-[10px] text-[#F4F0E8] shadow">
                      &lt;input id=&quot;ll-phone-field&quot;&gt; → 358×48px
                    </div>
                  )}

                  {/* STEP 2 OVERLAY: X / Y Projection dashed lines & pct badges */}
                  {pinStep === "coords" && (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute bottom-0 left-[6.25%] top-0 border-l-2 border-dashed border-rose-500/75"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute left-0 right-0 top-[45.5%] border-t-2 border-dashed border-rose-500/75"
                      />
                      <div className="absolute left-[6.25%] top-[66%] rounded-md bg-[#101625] px-2.5 py-1 font-mono text-[10px] text-[#FFB45B] shadow">
                        xPct: 6.25% · yPct: 45.5% · wPct: 28% · hPct: 6%
                      </div>
                    </>
                  )}

                  {/* STEP 3 OVERLAY: Actual rendered Pin #2 at PinCanvas exact formula */}
                  {pinStep === "pin" && (
                    <>
                      <div
                        style={{ left: "12.25%", top: "45.5%" }}
                        className="ui-transition absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFB45B] font-mono text-xs font-extrabold text-[#101625] shadow-md ring-4 ring-[#101625]/20"
                      >
                        2
                      </div>
                      <div className="absolute left-[6.25%] top-[66%] rounded-md bg-[#101625] px-2.5 py-1 font-mono text-[10px] text-[#FFB45B] shadow">
                        PinCanvas.tsx → left: 12.25%, top: 45.5% (390px–1440px)
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
