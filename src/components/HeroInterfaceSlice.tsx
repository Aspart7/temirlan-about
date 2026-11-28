"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Crosshair,
  Github,
  Mail,
  RotateCcw,
  Send,
} from "lucide-react";
import { buildDeepLinkReportUrl, type Locale, type LocaleContent } from "@/data/profile";
import { useIsVisible, usePrefersReducedMotion } from "@/hooks/useMotionGuards";

interface HeroInterfaceSliceProps {
  hero: LocaleContent["hero"];
  demo: LocaleContent["funnelDemo"];
  locale: Locale;
  onCopyEmail: () => void;
  onSwitchToBrief: () => void;
}

export function HeroInterfaceSlice({
  hero,
  demo,
  locale,
  onCopyEmail,
  onSwitchToBrief,
}: HeroInterfaceSliceProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isVisible = useIsVisible(sectionRef);
  const reducedMotion = usePrefersReducedMotion();

  const [mode, setMode] = useState<"original" | "fixed">("original");
  const [explained, setExplained] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const reportHref = buildDeepLinkReportUrl(locale);

  const handleActivatePin = () => {
    setMode("original");
    setExplained(true);
  };

  const handleHeroCta = () => {
    setExplained(true);
    const stageEl = document.getElementById("hero-slice-stage");
    if (stageEl) {
      stageEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !isVisible || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 4.5).toFixed(2)),
      ry: Number((nx * 5.5).toFixed(2)),
    });
  };

  return (
    <section
      id="hero-stage"
      ref={sectionRef}
      data-offscreen={!isVisible}
      className="relative overflow-hidden border-b border-[#F4F0E8]/10 bg-[#0D1321]"
    >
      {/* Blueprint coordinate background & dual cool-cyan / warm-amber atmospheric lights */}
      <div
        aria-hidden="true"
        className="bg-coord-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="ambient-drift pointer-events-none absolute -right-24 top-0 h-[480px] w-[560px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 45% 45%, rgba(56, 189, 248, 0.22), rgba(16, 22, 37, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="ambient-drift pointer-events-none absolute bottom-4 right-[20%] h-[280px] w-[320px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 180, 91, 0.2), rgba(16, 22, 37, 0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-7 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Unboxed Editorial Typography + Integrated Author Portrait + Stable Actions */}
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center gap-4">
              {/* Signature Portrait Frame Integrated Into Cover Identity */}
              <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#FFB45B]/45 bg-[#151D30] shadow-lg sm:h-24 sm:w-[76px]">
                <Image
                  src="/avatar.jpg"
                  alt="Temirlan Rakhym"
                  width={220}
                  height={275}
                  className="h-full w-full object-cover object-top"
                  priority
                />
              </div>
              <div className="min-w-0 space-y-1">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                  {hero.eyebrow}
                </p>
                <p className="text-xs text-[#B5B1A7]">{hero.location}</p>
              </div>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F0E8] sm:text-5xl xl:text-[58px] xl:leading-[1.02]">
              {hero.name}
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#E3DFD6] sm:text-lg">
              {hero.intro}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleHeroCta}
                className="ui-transition inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#FFB45B] px-5 py-2.5 text-sm font-bold text-[#101625] shadow-lg hover:-translate-y-0.5 hover:bg-[#ffc37a] active:scale-[0.98]"
              >
                <span>{hero.ctaPrimary}</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <a
                href="https://t.me/yobxes"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-transition inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#F4F0E8]/22 bg-[#151D30]/85 px-4 py-2.5 text-sm font-semibold text-[#F4F0E8] hover:-translate-y-0.5 hover:border-[#FFB45B]/55 hover:bg-[#1C2740] active:scale-[0.98]"
              >
                <Send className="h-4 w-4 text-[#FFB45B]" />
                <span>{hero.ctaTelegram}</span>
              </a>
            </div>

            {/* Quiet Utility Links */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#F4F0E8]/10 pt-4 text-xs text-[#B5B1A7]">
              <a
                href="https://github.com/Aspart7"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-transition inline-flex items-center gap-1.5 font-mono hover:text-[#FFB45B]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{hero.ctaGithub}</span>
              </a>
              <span className="text-[#F4F0E8]/20">·</span>
              <button
                type="button"
                onClick={onCopyEmail}
                className="ui-transition inline-flex items-center gap-1.5 font-mono hover:text-[#FFB45B]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{hero.ctaCopyEmail}</span>
                <Copy className="h-3 w-3 opacity-70" />
              </button>
              <span className="text-[#F4F0E8]/20">·</span>
              <button
                type="button"
                onClick={onSwitchToBrief}
                className="ui-transition inline-flex items-center gap-1.5 font-semibold text-[#FFB45B] hover:underline"
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>{hero.ctaBrief} →</span>
              </button>
            </div>
          </div>

          {/* RIGHT: 3-Layer "Interface Slice" Graphic & Live Working Pin Stage */}
          <div id="hero-slice-stage" className="space-y-4 lg:col-span-7">
            {/* Desktop/Tablet 3-Layer Perspective Slice Stage (md+) */}
            <div className="hidden md:block">
              <div
                onPointerMove={handlePointerMove}
                onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
                style={{ perspective: "1400px" }}
                className="relative py-2"
              >
                <div
                  style={{
                    transform: reducedMotion
                      ? "none"
                      : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transformStyle: "preserve-3d",
                    transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className="relative"
                >
                  {/* Layer Legend Strip */}
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#B5B1A7]">
                    <span className="text-[#FFB45B]">{hero.layerScreen}</span>
                    <span>{hero.layerDom}</span>
                    <span>{hero.layerNote}</span>
                  </div>

                  {/* LAYER 1: Real LedgerLane Screenshot Base */}
                  <div className="slice-layer-1 relative overflow-hidden rounded-2xl border border-[#F4F0E8]/22 bg-[#F8FAFC] shadow-[0_30px_80px_rgba(3,7,18,0.65)]">
                    {/* Browser Chrome Bar */}
                    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600">
                          ledgerlane.example.com
                        </span>
                      </div>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                          mode === "original"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-emerald-100 text-emerald-900"
                        }`}
                      >
                        {mode === "original" ? demo.originalBadge : demo.fixedBadge}
                      </span>
                    </div>

                    {/* Real 16:10 FunnelLens Capture Canvas */}
                    <div className="relative aspect-[16/10] w-full select-none bg-[#F8FAFC]">
                      <Image
                        src="/demos/ledgerlane.svg"
                        alt="LedgerLane 1280x800 screen captured by FunnelLens"
                        width={1280}
                        height={800}
                        className="h-full w-full object-cover"
                        priority
                      />

                      {/* Fixed-state visual patch over exact ll-phone-field + Continue coordinates */}
                      {mode === "fixed" && (
                        <div
                          style={{ left: "5.8%", top: "44%", width: "46%", height: "9%" }}
                          className="ui-transition absolute z-10 flex items-center gap-2 rounded-xl border-2 border-emerald-500 bg-white px-3 shadow-lg"
                        >
                          <div className="flex-1 truncate">
                            <span className="block font-mono text-[9px] font-bold uppercase text-emerald-700">
                              {demo.emailLabel}
                            </span>
                            <span className="text-xs font-medium text-slate-900">
                              {demo.emailValue}
                            </span>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-[11px] font-semibold text-white">
                            <Check className="h-3 w-3" />
                            <span>{demo.ctaAfter}</span>
                          </span>
                        </div>
                      )}

                      {/* LAYER 2: Translucent DOM Anchor Plane Over Real Capture */}
                      <div
                        aria-hidden={mode === "fixed"}
                        className={`slice-layer-2 pointer-events-none absolute inset-0 bg-[#0D1321]/10 transition-opacity duration-300 ${
                          mode === "fixed" ? "opacity-20" : "opacity-100"
                        }`}
                      >
                        {/* Passive DOM node outline cues for depth */}
                        <div
                          style={{ left: "6.25%", top: "22.5%", width: "46%", height: "13%" }}
                          className="absolute rounded border border-sky-400/45 bg-sky-400/5"
                        />
                        <div
                          style={{ left: "6.25%", top: "55.5%", width: "34%", height: "6.5%" }}
                          className="absolute rounded border border-slate-400/40"
                        />

                        {/* Active Highlight Frame on exact ll-phone-field (6.25%, 45.5%, 28%, 6%) */}
                        <div
                          style={{ left: "6.0%", top: "45.0%", width: "28.5%", height: "6.8%" }}
                          className="absolute rounded-lg border-2 border-[#FFB45B] bg-[#FFB45B]/15 shadow-[0_0_24px_rgba(255,180,91,0.35)]"
                        >
                          <span className="absolute -bottom-5 right-0 rounded bg-[#0D1321]/95 px-1.5 py-0.5 font-mono text-[9px] text-[#FFB45B] shadow">
                            #ll-phone-field
                          </span>
                        </div>
                      </div>

                      {/* Real Clickable Pin Button Anchored Cleanly Above ll-phone-field */}
                      {mode === "original" && (
                        <button
                          type="button"
                          onClick={handleActivatePin}
                          aria-expanded={explained}
                          style={{ left: "12.25%", top: "45.5%" }}
                          className="ui-transition absolute z-20 inline-flex min-h-[36px] -translate-x-8 -translate-y-[115%] items-center gap-1.5 rounded-full border border-[#FFB45B]/70 bg-[#0D1321]/95 px-2.5 py-1 text-xs font-bold text-[#F4F0E8] shadow-xl hover:scale-105 hover:border-[#FFB45B] focus-visible:scale-105"
                        >
                          <span className="amber-pin-pulse inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FFB45B] font-mono text-[11px] font-extrabold text-[#101625]">
                            !
                          </span>
                          <span>{demo.pinQuestion}</span>
                        </button>
                      )}

                      {/* SVG Leader Line connecting Pin (12.25%, 45.5%) -> Layer 3 Floating Card */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                      >
                        <path
                          d="M 12.25 45.5 L 12.25 65 L 55 65"
                          fill="none"
                          stroke="#FFB45B"
                          strokeWidth="0.45"
                          strokeDasharray="1.8 1.2"
                          className="slice-line-draw"
                        />
                        <circle cx="55" cy="65" r="0.9" fill="#FFB45B" />
                      </svg>

                      {/* LAYER 3: Floating Finding & Fix Card Overlaid on Right-Bottom Quadrant */}
                      <div className="slice-layer-3 absolute bottom-3 right-3 z-20 w-[44%] min-w-[290px] rounded-xl border border-[#FFB45B]/55 bg-[#0D1321]/95 p-3.5 text-[#F4F0E8] shadow-2xl backdrop-blur-md">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded bg-[#FFB45B]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#FFB45B]">
                            {demo.ruleBadge}
                          </span>
                          <span className="font-mono text-[10px] text-[#B5B1A7]">
                            {explained ? "elementId: ll-phone-field" : hero.pinCtaHint}
                          </span>
                        </div>

                        {explained ? (
                          <div className="mt-2 space-y-2.5">
                            <p className="font-display text-sm font-bold leading-snug text-[#F4F0E8]">
                              «{demo.explanationBody}»
                            </p>
                            <div className="flex flex-wrap items-center gap-2">
                              {mode === "original" ? (
                                <button
                                  type="button"
                                  onClick={() => setMode("fixed")}
                                  className="ui-transition inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#FFB45B] px-3 py-1 text-xs font-bold text-[#101625] hover:bg-[#ffc37a]"
                                >
                                  <span>{demo.showFixBtn}</span>
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setMode("original")}
                                  className="ui-transition inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#F4F0E8]/25 bg-[#151D30] px-3 py-1 text-xs font-semibold text-[#F4F0E8] hover:bg-[#1C2740]"
                                >
                                  <RotateCcw className="h-3.5 w-3.5 text-[#FFB45B]" />
                                  <span>{demo.showOriginalBtn}</span>
                                </button>
                              )}

                              <a
                                href={reportHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ui-transition inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#FFB45B]/35 px-2.5 py-1 text-xs font-semibold text-[#FFB45B] hover:bg-[#FFB45B]/10"
                              >
                                <span>{demo.openFullReport}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          </div>
                        ) : (
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <p className="text-xs text-[#D8D3C9]">{demo.zeroAuthTag}</p>
                            <button
                              type="button"
                              onClick={handleActivatePin}
                              className="ui-transition inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg bg-[#FFB45B] px-3 py-1 text-xs font-bold text-[#101625] hover:bg-[#ffc37a]"
                            >
                              <Crosshair className="h-3.5 w-3.5" />
                              <span>{demo.pinQuestion}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile (< md, 390px) Zoomed Touch-Friendly Form Slice & Finding Card */}
            <div className="space-y-3 md:hidden">
              <div className="overflow-hidden rounded-2xl border border-[#F4F0E8]/22 bg-[#F8FAFC] text-[#0F172A] shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3.5 py-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-teal-700 text-[10px] font-bold text-white">
                      L
                    </span>
                    <span className="text-xs font-bold text-slate-900">LedgerLane</span>
                  </div>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      mode === "original"
                        ? "bg-amber-100 text-amber-900"
                        : "bg-emerald-100 text-emerald-900"
                    }`}
                  >
                    {mode === "original" ? demo.originalBadge : demo.fixedBadge}
                  </span>
                </div>

                <div className="space-y-3 p-4">
                  <p className="font-display text-base font-extrabold leading-snug text-slate-900">
                    Approve team expenses before month-end chaos
                  </p>

                  {mode === "original" ? (
                    <div className="space-y-2.5 rounded-xl border-2 border-dashed border-amber-500 bg-white p-3">
                      <button
                        type="button"
                        onClick={handleActivatePin}
                        aria-expanded={explained}
                        className="ui-transition inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-full bg-[#0D1321] px-3 py-1.5 text-xs font-bold text-[#F4F0E8] shadow"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span className="amber-pin-pulse inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FFB45B] font-mono text-xs font-extrabold text-[#101625]">
                            !
                          </span>
                          <span>{demo.pinQuestion}</span>
                        </span>
                        <span className="font-mono text-[10px] text-[#FFB45B]">friction.fields</span>
                      </button>

                      <div className="rounded-xl border border-amber-400 bg-amber-50/50 px-3 py-2">
                        <span className="block font-mono text-[10px] font-bold uppercase text-rose-700">
                          {demo.phoneLabel}
                        </span>
                        <span className="text-sm font-medium text-slate-800">{demo.phoneValue}</span>
                      </div>

                      <div className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-teal-700 text-sm font-semibold text-white">
                        {demo.ctaBefore}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2.5 rounded-xl border-2 border-emerald-500 bg-white p-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                        <Check className="h-3.5 w-3.5" />
                        <span>{demo.emailHelper}</span>
                      </span>
                      <div className="rounded-xl border border-emerald-400 bg-emerald-50/40 px-3 py-2">
                        <span className="block font-mono text-[10px] font-bold uppercase text-emerald-800">
                          {demo.emailLabel}
                        </span>
                        <span className="text-sm font-medium text-slate-800">{demo.emailValue}</span>
                      </div>
                      <div className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-emerald-700 text-sm font-semibold text-white">
                        {demo.ctaAfter}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {explained && (
                <div
                  id="mobile-explained-card"
                  className="space-y-3 rounded-2xl border border-[#FFB45B]/50 bg-[#151D30] p-4 shadow-lg"
                >
                  <p className="font-mono text-[11px] font-bold text-[#FFB45B]">{demo.ruleBadge}</p>
                  <p className="font-display text-base font-bold text-[#F4F0E8]">
                    «{demo.explanationBody}»
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {mode === "original" ? (
                      <button
                        type="button"
                        onClick={() => setMode("fixed")}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#FFB45B] px-3.5 py-2 text-xs font-bold text-[#101625]"
                      >
                        <span>{demo.showFixBtn}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setMode("original")}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#F4F0E8]/20 bg-[#0D1321] px-3.5 py-2 text-xs font-semibold text-[#F4F0E8]"
                      >
                        <RotateCcw className="h-3.5 w-3.5 text-[#FFB45B]" />
                        <span>{demo.showOriginalBtn}</span>
                      </button>
                    )}

                    <a
                      href={reportHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-[#FFB45B]/40 px-3 py-2 text-xs font-semibold text-[#FFB45B]"
                    >
                      <span>{demo.openFullReport}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Subtle Footer Link Below Stage */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B5B1A7]">
              <a
                href="#dom-mapping"
                className="font-mono font-semibold text-[#FFB45B] hover:underline"
              >
                {demo.howPinLandsLink}
              </a>
              <div className="flex items-center gap-3 font-mono">
                <a
                  href={reportHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F0E8]"
                >
                  {demo.openFullReport} ↗
                </a>
                <a
                  href="https://github.com/Aspart7/funnellens"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F0E8]"
                >
                  {demo.githubRepo} ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
