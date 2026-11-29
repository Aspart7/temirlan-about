"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  Copy,
  Github,
  Mail,
  RotateCcw,
  Send,
} from "lucide-react";
import { buildDeepLinkReportUrl, type Locale, type LocaleContent } from "@/data/profile";
import { useIsVisible, usePrefersReducedMotion } from "@/hooks/useMotionGuards";
import type { ShowcaseSceneConfig } from "@/lib/showcase-scene";
import { ShowcaseAuditScene } from "@/components/ShowcaseAuditScene";

const HeroSelfAuditCanvas = dynamic(
  () => import("@/components/HeroSelfAuditCanvas").then((mod) => mod.HeroSelfAuditCanvas),
  { ssr: false }
);

interface HeroInterfaceSliceProps {
  hero: LocaleContent["hero"];
  demo: LocaleContent["funnelDemo"];
  locale: Locale;
  onCopyEmail: () => void;
  onSwitchToBrief: () => void;
}

function splitWordGraphemes(word: string, locale: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    try {
      const seg = new Intl.Segmenter(locale, { granularity: "grapheme" });
      return Array.from(seg.segment(word), (item) => item.segment);
    } catch {
      return Array.from(word);
    }
  }
  return Array.from(word);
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

  const [canvasIdleReady, setCanvasIdleReady] = useState(false);
  const [explained, setExplained] = useState(false);
  const [wipePct, setWipePct] = useState(0);
  const [mag1, setMag1] = useState({ x: 0, y: 0 });

  const reportHref = buildDeepLinkReportUrl(locale);

  // Mount Canvas overlay cleanly after initial paint
  useEffect(() => {
    if (reducedMotion) {
      setCanvasIdleReady(false);
      return;
    }
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(() => setCanvasIdleReady(true), { timeout: 1400 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setCanvasIdleReady(true), 1000);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  const handleActivatePin = () => {
    setWipePct(0);
    setExplained(true);
  };

  const handleHeroCta = () => {
    setExplained(true);
    const stageEl = document.getElementById("hero-slice-stage");
    if (stageEl) {
      stageEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
    }
  };

  const handleMagnetMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 6;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 6;
    setMag1({
      x: Number(Math.max(-6, Math.min(6, dx)).toFixed(1)),
      y: Number(Math.max(-6, Math.min(6, dy)).toFixed(1)),
    });
  };

  // Tokenize H1 safely per grapheme cluster so KK & ZH characters never break mid-glyph
  const nameWords = useMemo(() => {
    const words = hero.name.split(" ");
    let globalIdx = 0;
    return words.map((word) => {
      const graphemes = splitWordGraphemes(word, locale).map((g) => ({
        char: g,
        idx: globalIdx++,
      }));
      return { word, graphemes };
    });
  }, [hero.name, locale]);

  const funnelLensScene = useMemo<ShowcaseSceneConfig>(
    () => ({
      id: "funnellens",
      projectName: "FunnelLens",
      browserUrl: "ledgerlane.example.com",
      layerLabels: {
        screen: hero.layerScreen,
        anchor: hero.layerDom,
        note: hero.layerNote,
      },
      screenshotSrc: "/demos/ledgerlane.svg",
      screenshotAlt: "LedgerLane 1280x800 screen captured by FunnelLens",
      badgeBefore: demo.originalBadge,
      badgeAfter: demo.fixedBadge,
      targetBoxBefore: { leftPct: 6.0, topPct: 45.0, widthPct: 28.5, heightPct: 6.8 },
      targetBoxAfter: { leftPct: 5.8, topPct: 44.0, widthPct: 47.0, heightPct: 9.0 },
      pin: {
        leftPct: 12.25,
        topPct: 45.5,
        leaderTargetXPct: 56,
        leaderTargetYPct: 66,
        question: demo.pinQuestion,
      },
      proof: {
        beforeStateLabel: demo.beforeStateLabel,
        afterStateLabel: demo.afterStateLabel,
        headlineBefore: `«${demo.explanationBody}»`,
        headlineAfter: demo.afterResultSummary,
        idleHint: demo.idleHint,
        toggleToAfterLabel: demo.showFixBtn,
        toggleToBeforeLabel: demo.showOriginalBtn,
        wipeSliderLabel: demo.wipeSliderLabel,
        detailsToggleLabel: demo.technicalDetailsToggle,
        technicalDetails: [
          { label: "Node selector", value: "#ll-phone-field" },
          { label: "Rule & impact", value: demo.ruleBadge },
          { label: "Frame size", value: "1280×800 (16:10)" },
        ],
      },
      links: {
        howItWorksHref: "#dom-mapping",
        howItWorksLabel: demo.howPinLandsLink,
        primaryHref: reportHref,
        primaryLabel: demo.openFullReport,
        repoHref: "https://github.com/Aspart7/funnellens",
        repoLabel: demo.githubRepo,
      },
    }),
    [demo, hero.layerDom, hero.layerNote, hero.layerScreen, reportHref]
  );

  return (
    <section
      id="hero-stage"
      ref={sectionRef}
      data-offscreen={!isVisible}
      className="relative overflow-hidden border-b border-[#F4F0E8]/10 bg-[#0D1321]"
    >
      {/* Coordinate Blueprint Grid + Feathered Radial Ambient Lighting */}
      <div
        aria-hidden="true"
        className="bg-coord-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[460px] w-[540px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 45% 45%, rgba(56, 189, 248, 0.2), rgba(16, 22, 37, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-[20%] h-[260px] w-[300px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 180, 91, 0.18), rgba(16, 22, 37, 0) 72%)",
        }}
      />

      {/* Lazy-Loaded DOM Rect Self-Audit Scanner & 120px X-Ray Lens (No decorative CTA pins) */}
      {canvasIdleReady && isVisible && !reducedMotion && (
        <HeroSelfAuditCanvas
          containerRef={sectionRef}
          active={canvasIdleReady && isVisible && !reducedMotion}
          locale={locale}
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-5 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Editorial Identity, Portrait, Short Mobile Pitch, ONE Primary CTA */}
          <div className="space-y-3.5 sm:space-y-5 lg:col-span-5">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div
                data-audit-target="img · portrait"
                style={{ viewTransitionName: "candidate-portrait" } as React.CSSProperties}
                onPointerMove={(e) => {
                  if (reducedMotion || e.pointerType === "touch") return;
                  const r = e.currentTarget.getBoundingClientRect();
                  const ry = ((e.clientX - r.left) / r.width - 0.5) * 3;
                  const rx = -((e.clientY - r.top) / r.height - 0.5) * 3;
                  e.currentTarget.style.transform = `perspective(400px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.transform = "";
                }}
                className="portrait-clip-reveal relative h-16 w-[52px] shrink-0 overflow-hidden rounded-xl border border-[#FFB45B]/45 bg-[#151D30] shadow-lg transition-transform duration-200 sm:h-24 sm:w-[76px]"
              >
                <Image
                  src="/avatar.jpg"
                  alt="Temirlan Rakhym"
                  width={220}
                  height={275}
                  className="h-full w-full object-cover object-top"
                  priority
                />
              </div>
              <div className="min-w-0 space-y-0.5 sm:space-y-1">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#FFB45B] sm:text-[11px]">
                  {hero.eyebrow}
                </p>
                <p className="text-xs text-[#B5B1A7]">{hero.location}</p>
              </div>
            </div>

            <h1
              data-audit-target="h1 · name"
              style={{ viewTransitionName: "candidate-name" } as React.CSSProperties}
              className="font-display text-3xl font-bold tracking-tight text-[#F4F0E8] sm:text-5xl xl:text-[58px] xl:leading-[1.03]"
            >
              {nameWords.map((group, wi) => (
                <span key={`${group.word}-${wi}`} className="mr-[0.26em] inline-block whitespace-nowrap">
                  {group.graphemes.map((g) => (
                    <span
                      key={g.idx}
                      className="grapheme-char"
                      style={{ animationDelay: `${Math.min(g.idx * 22, 320)}ms` }}
                    >
                      {g.char}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <p
              data-audit-target="p · pitch"
              className="max-w-lg text-sm leading-relaxed text-[#E3DFD6] sm:text-lg"
            >
              <span className="md:hidden">{hero.introMobile}</span>
              <span className="hidden md:inline">{hero.intro}</span>
            </p>

            {/* Primary CTA + Compact Secondary Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
              <button
                type="button"
                data-audit-target="cta · primary"
                onClick={handleHeroCta}
                onPointerMove={handleMagnetMove}
                onPointerLeave={() => setMag1({ x: 0, y: 0 })}
                style={{
                  transform: reducedMotion ? "none" : `translate3d(${mag1.x}px, ${mag1.y}px, 0)`,
                }}
                className="ui-transition relative inline-flex min-h-[44px] items-center gap-2 overflow-hidden rounded-xl bg-[#FFB45B] px-4 py-2 text-sm font-bold text-[#101625] shadow-lg hover:bg-[#ffc37a] active:scale-[0.98] sm:min-h-[46px] sm:px-5 sm:py-2.5"
              >
                <span
                  aria-hidden="true"
                  className="cta-sheen-bar pointer-events-none absolute inset-y-0 left-0 w-10 bg-white/40 blur-[2px]"
                />
                <span className="relative z-10">{hero.ctaPrimary}</span>
                <ArrowDown className="relative z-10 h-4 w-4" />
              </button>

              <a
                href="https://t.me/yobxes"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-transition hidden min-h-[46px] items-center gap-2 rounded-xl border border-[#F4F0E8]/22 bg-[#151D30]/85 px-4 py-2.5 text-sm font-semibold text-[#F4F0E8] hover:border-[#FFB45B]/55 hover:bg-[#1C2740] sm:inline-flex"
              >
                <Send className="h-4 w-4 text-[#FFB45B]" />
                <span>{hero.ctaTelegram}</span>
              </a>
            </div>

            {/* Grouped Compact Contact Strip */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#F4F0E8]/10 pt-2.5 text-xs text-[#B5B1A7] sm:gap-x-4 sm:pt-4">
              <a
                href="https://t.me/yobxes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#F4F0E8] sm:hidden"
              >
                <Send className="h-3.5 w-3.5 text-[#FFB45B]" />
                <span>@yobxes</span>
              </a>
              <span className="text-[#F4F0E8]/20 sm:hidden">·</span>
              <a
                href="https://github.com/Aspart7"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-transition inline-flex items-center gap-1 font-mono hover:text-[#FFB45B]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>@Aspart7</span>
              </a>
              <span className="text-[#F4F0E8]/20">·</span>
              <button
                type="button"
                onClick={onCopyEmail}
                className="ui-transition inline-flex items-center gap-1 font-mono hover:text-[#FFB45B]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{hero.ctaCopyEmail}</span>
                <span className="sm:hidden">Email</span>
                <Copy className="h-3 w-3 opacity-70" />
              </button>
              <span className="text-[#F4F0E8]/20">·</span>
              <button
                type="button"
                onClick={onSwitchToBrief}
                className="ui-transition inline-flex items-center gap-1 font-semibold text-[#FFB45B] hover:underline"
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>{hero.ctaBrief} →</span>
              </button>
            </div>
          </div>

          {/* RIGHT: Reusable ShowcaseAuditScene (Plugged into FunnelLens LedgerLane) */}
          <div className="lg:col-span-7">
            <ShowcaseAuditScene
              config={funnelLensScene}
              reducedMotion={reducedMotion}
              explained={explained}
              onActivatePin={handleActivatePin}
              wipePct={wipePct}
              onWipePctChange={(next) => {
                setWipePct(next);
                setExplained(true);
              }}
              renderAfterOverlay={() => (
                <div
                  style={{ left: "5.8%", top: "44%", width: "47%", height: "9%" }}
                  className="absolute flex items-center gap-2 rounded-xl border-2 border-emerald-500 bg-white px-3 shadow-lg"
                >
                  <div className="flex-1 truncate">
                    <span className="block font-mono text-[9px] font-bold uppercase text-emerald-700">
                      {demo.emailLabel}
                    </span>
                    <span className="text-xs font-medium text-slate-900">{demo.emailValue}</span>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-[11px] font-semibold text-white">
                    <Check className="h-3 w-3" />
                    <span>{demo.ctaAfter}</span>
                  </span>
                </div>
              )}
              renderMobileStage={({ isFixed, onActivatePin: activateMob, onToggleFix }) => (
                <>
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
                          !isFixed
                            ? "bg-amber-100 text-amber-900"
                            : "bg-emerald-100 text-emerald-900"
                        }`}
                      >
                        {!isFixed ? demo.originalBadge : demo.fixedBadge}
                      </span>
                    </div>

                    {/* Large readable zoomed form fragment on 390px */}
                    <div className="relative space-y-2.5 p-3.5">
                      <p className="font-display text-sm font-extrabold leading-snug text-slate-900">
                        Approve team expenses before month-end chaos
                      </p>

                      <div className="relative overflow-hidden rounded-xl">
                        <div className="space-y-2 rounded-xl border-2 border-dashed border-amber-500 bg-white p-3">
                          <button
                            type="button"
                            onClick={activateMob}
                            aria-expanded={explained}
                            className="ui-transition inline-flex min-h-[42px] w-full items-center justify-between gap-2 rounded-full bg-[#0D1321] px-3 py-1.5 text-xs font-bold text-[#F4F0E8] shadow"
                          >
                            <span className="inline-flex items-center gap-2">
                              <span className="amber-pin-pulse inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FFB45B] font-mono text-[11px] font-extrabold text-[#101625]">
                                !
                              </span>
                              <span>{demo.pinQuestion}</span>
                            </span>
                            <span className="font-mono text-[10px] text-[#FFB45B]">
                              {demo.beforeStateLabel}
                            </span>
                          </button>

                          <div className="rounded-xl border border-amber-400 bg-amber-50/50 px-3 py-2">
                            <span className="block font-mono text-[10px] font-bold uppercase text-rose-700">
                              {demo.phoneLabel}
                            </span>
                            <span className="text-sm font-medium text-slate-800">
                              {demo.phoneValue}
                            </span>
                          </div>

                          <div className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-teal-700 text-sm font-semibold text-white">
                            {demo.ctaBefore}
                          </div>
                        </div>

                        <div
                          style={{
                            clipPath: `inset(0 ${100 - wipePct}% 0 0)`,
                            transition: reducedMotion
                              ? "none"
                              : "clip-path 360ms cubic-bezier(0.16, 1, 0.3, 1)",
                          }}
                          className="pointer-events-none absolute inset-0 space-y-2 rounded-xl border-2 border-emerald-500 bg-white p-3"
                        >
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                            <Check className="h-3.5 w-3.5" />
                            <span>{demo.emailHelper}</span>
                          </span>
                          <div className="rounded-xl border border-emerald-400 bg-emerald-50/40 px-3 py-2">
                            <span className="block font-mono text-[10px] font-bold uppercase text-emerald-800">
                              {demo.emailLabel}
                            </span>
                            <span className="text-sm font-medium text-slate-800">
                              {demo.emailValue}
                            </span>
                          </div>
                          <div className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-emerald-700 text-sm font-semibold text-white">
                            {demo.ctaAfter}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {explained && (
                    <div
                      id="mobile-explained-card"
                      className="slice-layer-1 space-y-2.5 rounded-2xl border border-[#FFB45B]/50 bg-[#151D30] p-4 shadow-lg"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                        <span className={isFixed ? "text-emerald-300" : "text-[#FFB45B]"}>
                          {isFixed ? demo.afterStateLabel : demo.beforeStateLabel}
                        </span>
                        <span className="text-[#B5B1A7]">FunnelLens</span>
                      </div>
                      <p className="font-display text-sm font-bold text-[#F4F0E8]">
                        {isFixed ? demo.afterResultSummary : `«${demo.explanationBody}»`}
                      </p>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={wipePct}
                        onChange={(e) => setWipePct(Number(e.target.value))}
                        aria-label={demo.wipeSliderLabel}
                        className="h-2 w-full cursor-pointer accent-[#FFB45B]"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={onToggleFix}
                          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
                            !isFixed
                              ? "bg-[#FFB45B] text-[#101625]"
                              : "border border-[#F4F0E8]/20 bg-[#0D1321] text-[#F4F0E8]"
                          }`}
                        >
                          {isFixed ? (
                            <>
                              <RotateCcw className="h-3.5 w-3.5 text-[#FFB45B]" />
                              <span>{demo.showOriginalBtn}</span>
                            </>
                          ) : (
                            <>
                              <span>{demo.showFixBtn}</span>
                              <ArrowRight className="h-4 w-4" />
                            </>
                          )}
                        </button>
                        <a
                          href={reportHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#FFB45B]/40 px-3 py-2 text-xs font-semibold text-[#FFB45B]"
                        >
                          <span>{demo.openFullReport}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                      <details className="rounded-lg border border-[#F4F0E8]/12 bg-[#0D1321]/70 px-2.5 py-1.5 font-mono text-[10px]">
                        <summary className="flex cursor-pointer list-none items-center justify-between text-[#B5B1A7]">
                          <span>{demo.technicalDetailsToggle}</span>
                          <ChevronDown className="h-3 w-3" />
                        </summary>
                        <p className="mt-1 text-[#E3DFD6]">
                          #ll-phone-field · {demo.ruleBadge}
                        </p>
                      </details>
                    </div>
                  )}
                </>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
