"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  Check,
  ChevronDown,
  Copy,
  Github,
  Mail,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  buildLiveSelfAuditUrl,
  buildPreReleaseDemoUrl,
  PRE_RELEASE_REPO_URL,
  type Locale,
  type LocaleContent,
} from "@/data/profile";
import { useIsVisible, usePrefersReducedMotion } from "@/hooks/useMotionGuards";
import type { ShowcaseSceneConfig } from "@/lib/showcase-scene";
import { ShowcaseAuditScene } from "@/components/ShowcaseAuditScene";

const HeroSelfAuditCanvas = dynamic(
  () => import("@/components/HeroSelfAuditCanvas").then((mod) => mod.HeroSelfAuditCanvas),
  { ssr: false }
);

interface HeroInterfaceSliceProps {
  hero: LocaleContent["hero"];
  preRelease: LocaleContent["preReleaseDemo"];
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
  preRelease,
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

  const isFixed = wipePct >= 50;
  const fullReportHref = buildPreReleaseDemoUrl("logic", isFixed ? "fixed" : "original", locale);
  const securityTabHref = buildPreReleaseDemoUrl("security", isFixed ? "fixed" : "original", locale);
  const paramsTabHref = buildPreReleaseDemoUrl("params", isFixed ? "fixed" : "original", locale);

  // Mount dual-canvas backdrop + foreground X-Ray circle promptly after initial paint
  useEffect(() => {
    if (reducedMotion) {
      setCanvasIdleReady(false);
      return;
    }
    const timer = window.setTimeout(() => setCanvasIdleReady(true), 60);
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
      stageEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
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

  const preReleaseScene = useMemo<ShowcaseSceneConfig>(
    () => ({
      id: "pre-release-auditor",
      projectName: preRelease.projectName,
      browserUrl: preRelease.browserUrl,
      cardPosition: "left",
      layerLabels: {
        screen: preRelease.layerScreen,
        anchor: preRelease.layerDom,
        note: preRelease.layerNote,
      },
      screenshotSrc: "/demos/auditor-grade-c.png",
      screenshotAfterSrc: "/demos/auditor-grade-a-plus.png",
      screenshotAlt: "Pre-Release Site Auditor live Chromium 1280x800 and OWASP security studio",
      badgeBefore: preRelease.beforeBadge,
      badgeAfter: preRelease.afterBadge,
      targetBoxBefore: { leftPct: 37.16, topPct: 14.91, widthPct: 25.68, heightPct: 13.81 },
      targetBoxAfter: { leftPct: 37.16, topPct: 14.91, widthPct: 25.68, heightPct: 13.81 },
      pin: {
        leftPct: 37.16,
        topPct: 14.91,
        leaderTargetXPct: 50,
        leaderTargetYPct: 62,
        question: preRelease.pinQuestion,
      },
      proof: {
        beforeStateLabel: preRelease.beforeStateLabel,
        afterStateLabel: preRelease.afterStateLabel,
        uiShownLabel: preRelease.uiShownLabel,
        runSourceNote: preRelease.runSourceNote,
        standUiCaption: preRelease.standUiCaption,
        headlineBefore: preRelease.headlineBefore,
        headlineAfter: preRelease.headlineAfter,
        subtitleBefore: preRelease.subtitleBefore,
        subtitleAfter: preRelease.subtitleAfter,
        traceSequence: preRelease.traceSequence,
        idleHint: preRelease.idleHint,
        toggleToAfterLabel: preRelease.toggleToAfterLabel,
        toggleToBeforeLabel: preRelease.toggleToBeforeLabel,
        compactBeforeLabel: preRelease.compactBeforeLabel,
        compactAfterLabel: preRelease.compactAfterLabel,
        storageCounterLabel: preRelease.storageCounterLabel,
        wipeSliderLabel: preRelease.toggleToAfterLabel,
        detailsToggleLabel: preRelease.detailsToggleLabel,
        caseChain: preRelease.caseChain,
        technicalDetails: [
          {
            label: "01 · Chromium 1280×800 + UX Pins",
            value: "Skia CPU + getBoundingClientRect() + SSRF sandbox",
          },
          {
            label: "02 · OWASP Raw HTTP Security",
            value: "DNS-pinned TLS · raw CSP/HSTS/XFO/Cookie · next.config.ts",
          },
          {
            label: "03 · E2E Form-Loss Lab (0 → 1)",
            value: "Playwright isolated store verification (?demo=1)",
          },
        ],
        tabLinks: [
          {
            label:
              locale === "ru"
                ? "E2E-лаборатория 0 → 1 (?demo=1)"
                : locale === "en"
                  ? "E2E form lab 0 → 1 (?demo=1)"
                  : locale === "kk"
                    ? "0 → 1 E2E зертханасы (?demo=1)"
                    : "0 → 1 表单失真实验 (?demo=1)",
            href: fullReportHref,
          },
          { label: preRelease.tabSecurityLabel, href: securityTabHref },
          { label: preRelease.tabParamsLabel, href: paramsTabHref },
        ],
      },
      links: {
        howItWorksHref: "#dom-mapping",
        howItWorksLabel: preRelease.howItWorksLabel,
        primaryHref: buildLiveSelfAuditUrl(locale),
        primaryLabel: preRelease.openFullReportLabel,
        repoHref: PRE_RELEASE_REPO_URL,
        repoLabel: preRelease.repoLabel,
      },
    }),
    [preRelease, locale, fullReportHref, securityTabHref, paramsTabHref]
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
        className="hero-orb-a pointer-events-none absolute -right-24 top-0 h-[460px] w-[540px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 45% 45%, rgba(56, 189, 248, 0.24), rgba(16, 22, 37, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hero-orb-b pointer-events-none absolute bottom-4 right-[20%] h-[260px] w-[300px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 180, 91, 0.22), rgba(16, 22, 37, 0) 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hero-edge-beam pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px"
      />

      {/* Lazy-Loaded DOM Rect Self-Audit Scanner & 120px X-Ray Lens (No decorative CTA pins) */}
      {canvasIdleReady && isVisible && !reducedMotion && (
        <HeroSelfAuditCanvas
          containerRef={sectionRef}
          active={canvasIdleReady && isVisible && !reducedMotion}
          locale={locale}
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-4 sm:px-8 sm:py-6 lg:px-10 lg:py-2.5">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: Editorial Identity, Portrait, Short Mobile Pitch, ONE Primary CTA */}
          <div className="space-y-3 sm:space-y-4 lg:col-span-5">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div
                data-audit-target="img · portrait"
                data-easter-egg="portrait"
                style={{ viewTransitionName: "candidate-portrait" } as React.CSSProperties}
                onPointerMove={(e) => {
                  if (reducedMotion || e.pointerType === "touch") return;
                  const r = e.currentTarget.getBoundingClientRect();
                  const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
                  const rx = -((e.clientY - r.top) / r.height - 0.5) * 6;
                  e.currentTarget.style.transform = `perspective(420px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.03)`;
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.transform = "";
                }}
                className="group portrait-clip-reveal relative h-16 w-[52px] shrink-0 overflow-hidden rounded-xl border border-[#FFB45B]/50 bg-[#151D30] shadow-lg transition-all duration-200 hover:border-[#38BDF8]/80 hover:shadow-[0_0_24px_rgba(56,189,248,0.28)] sm:h-24 sm:w-[76px]"
              >
                <Image
                  src="/avatar.jpg"
                  alt="Temirlan Rakhym"
                  width={220}
                  height={275}
                  className="h-full w-full object-cover object-top"
                  priority
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#38BDF8]/0 via-[#38BDF8]/20 to-[#FFB45B]/25 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
              </div>
              <div className="min-w-0 space-y-0.5 sm:space-y-1">
                <p className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#FFB45B] sm:text-[11px]">
                  <span className="relative inline-flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="live-beacon-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>{hero.eyebrow}</span>
                </p>
                <p className="text-xs text-[#B5B1A7]">{hero.location}</p>
              </div>
            </div>

            <h1
              data-audit-target="h1 · name"
              data-easter-egg="name"
              aria-label={hero.name}
              style={{ viewTransitionName: "candidate-name" } as React.CSSProperties}
              className="font-display text-3xl font-bold tracking-tight text-[#F4F0E8] sm:text-5xl xl:text-[58px] xl:leading-[1.03]"
            >
              {nameWords.map((group, wi) => (
                <span
                  key={`${group.word}-${wi}`}
                  aria-hidden="true"
                  className="mr-[0.26em] inline-block whitespace-nowrap"
                >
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
              data-easter-egg="pitch"
              className="max-w-lg text-sm leading-relaxed text-[#E3DFD6] sm:text-lg"
            >
              <span className="md:hidden">{hero.introMobile}</span>
              <span className="hidden md:inline">{hero.intro}</span>
            </p>

            {/* Primary CTA + Prominent For Recruiter CTA */}
            <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
              <button
                type="button"
                data-audit-target="cta · primary"
                data-easter-egg="cta-primary"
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

              <button
                type="button"
                data-testid="hero-brief-cta"
                data-easter-egg="cta-brief"
                onClick={onSwitchToBrief}
                className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FFB45B]/45 bg-[#151D30]/90 px-4 py-2 text-sm font-semibold text-[#F4F0E8] hover:border-[#FFB45B] hover:bg-[#1C2740] sm:min-h-[46px] sm:px-4 sm:py-2.5"
              >
                <Briefcase className="h-4 w-4 text-[#FFB45B]" />
                <span>{hero.ctaBrief}</span>
              </button>
            </div>

            {/* Grouped Compact Contact Strip */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#F4F0E8]/10 pt-2.5 text-xs text-[#B5B1A7] sm:gap-x-4 sm:pt-4">
              <a
                href="https://t.me/yobxes"
                target="_blank"
                rel="noopener noreferrer"
                data-easter-egg="contact-tg"
                className="ui-transition inline-flex items-center gap-1 font-semibold text-[#F4F0E8] hover:text-[#FFB45B]"
              >
                <Send className="h-3.5 w-3.5 text-[#FFB45B]" />
                <span>@yobxes</span>
              </a>
              <span className="text-[#F4F0E8]/20">·</span>
              <a
                href="https://github.com/Aspart7"
                target="_blank"
                rel="noopener noreferrer"
                data-easter-egg="contact-gh"
                className="ui-transition inline-flex items-center gap-1 font-mono hover:text-[#FFB45B]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>@Aspart7</span>
              </a>
              <span className="text-[#F4F0E8]/20">·</span>
              <button
                type="button"
                data-easter-egg="contact-email"
                onClick={onCopyEmail}
                className="ui-transition inline-flex items-center gap-1 font-mono hover:text-[#FFB45B]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{hero.ctaCopyEmail}</span>
                <span className="sm:hidden">Email</span>
                <Copy className="h-3 w-3 opacity-70" />
              </button>
            </div>
          </div>

          {/* RIGHT: Reusable ShowcaseAuditScene (Plugged into Pre-Release Site Auditor) */}
          <div className="lg:col-span-7">
            <ShowcaseAuditScene
              config={preReleaseScene}
              reducedMotion={reducedMotion}
              explained={explained}
              onActivatePin={handleActivatePin}
              wipePct={wipePct}
              onWipePctChange={(next) => {
                setWipePct(next);
                setExplained(true);
              }}
              renderAfterOverlay={() => (
                <Image
                  src="/demos/auditor-grade-a-plus.png"
                  alt="Pre-Release Site Auditor Grade A+ 100/100 live scan"
                  width={1280}
                  height={800}
                  className="h-full w-full object-cover"
                />
              )}
              renderMobileStage={({ isFixed: mobFixed, onActivatePin: activateMob, onToggleFix }) => (
                <div className="touch-pan-y space-y-3">
                  <div
                    data-testid="mobile-proof-stage"
                    className="overflow-hidden rounded-2xl border border-[#F4F0E8]/22 bg-[#0D1321] text-[#F4F0E8] shadow-xl"
                  >
                    {/* Header: Unified Platform Badge + Compact До (60) / После (100) Switcher */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F0E8]/12 bg-[#151D30] px-3 py-2">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#FFB45B] font-mono text-[10px] font-extrabold text-[#101625]">
                          PR
                        </span>
                        <span className="truncate text-xs font-bold text-[#F4F0E8]">
                          Pre-Release Auditor
                        </span>
                      </div>

                      <div
                        data-testid="mobile-before-after-toggle"
                        role="group"
                        aria-label={preRelease.projectName}
                        className="inline-flex shrink-0 items-center rounded-lg border border-[#F4F0E8]/15 bg-[#0D1321] p-0.5 font-mono text-[11px] font-bold"
                      >
                        <button
                          type="button"
                          data-testid="mobile-toggle-before"
                          aria-pressed={!mobFixed}
                          onClick={() => {
                            if (mobFixed) onToggleFix();
                          }}
                          className={`ui-transition min-h-[30px] rounded-md px-2.5 py-0.5 ${
                            !mobFixed
                              ? "bg-[#FFB45B] text-[#101625] shadow-sm"
                              : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                          }`}
                        >
                          {preRelease.compactBeforeLabel} (60)
                        </button>
                        <button
                          type="button"
                          data-testid="mobile-toggle-after"
                          aria-pressed={mobFixed}
                          onClick={() => {
                            if (!mobFixed) onToggleFix();
                          }}
                          className={`ui-transition min-h-[30px] rounded-md px-2.5 py-0.5 ${
                            mobFixed
                              ? "bg-emerald-500 text-[#0D1321] shadow-sm"
                              : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                          }`}
                        >
                          {preRelease.compactAfterLabel} (100)
                        </button>
                      </div>
                    </div>

                    {/* Unified 3-in-1 Auditor KPI + Live Score Connector on 360-390px */}
                    <div className="space-y-2.5 p-3">
                      <p className="font-display text-xs font-extrabold leading-snug text-[#E3DFD6]">
                        {preRelease.mobileFormTitle}
                      </p>

                      {/* Visible Live Score Banner + Pin */}
                      <div
                        className={`ui-transition space-y-2 rounded-xl border bg-[#151D30]/80 p-2.5 ${
                          mobFixed
                            ? "border-emerald-500/60 shadow-[0_0_16px_rgba(16,185,129,0.16)]"
                            : "border-dashed border-amber-400/60 shadow-[0_0_16px_rgba(245,158,11,0.14)]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={activateMob}
                          aria-expanded={explained}
                          className="ui-transition inline-flex min-h-[38px] w-full items-center justify-between gap-2 rounded-full border border-[#F4F0E8]/15 bg-[#0D1321] px-3 py-1 text-xs font-bold text-[#F4F0E8] shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB45B]"
                        >
                          <span className="inline-flex min-w-0 items-center gap-2">
                            <span
                              className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-extrabold ${
                                mobFixed
                                  ? "bg-emerald-400 text-[#0D1321]"
                                  : !reducedMotion
                                    ? "amber-pin-pulse bg-[#FFB45B] text-[#101625]"
                                    : "bg-[#FFB45B] text-[#101625]"
                              }`}
                            >
                              {mobFixed ? "✓" : "!"}
                            </span>
                            <span className="truncate">{preRelease.pinQuestion}</span>
                          </span>
                          <span
                            className={`shrink-0 font-mono text-[10px] ${
                              mobFixed ? "text-emerald-300" : "text-[#FFB45B]"
                            }`}
                          >
                            {mobFixed ? preRelease.afterStateLabel : preRelease.beforeStateLabel}
                          </span>
                        </button>

                        <div
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                            mobFixed
                              ? "border-emerald-500/50 bg-emerald-950/50 text-emerald-200"
                              : "border-rose-400/45 bg-rose-950/35 text-rose-200"
                          }`}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <Check className={`h-4 w-4 shrink-0 ${mobFixed ? "text-emerald-400" : "text-[#FFB45B]"}`} />
                            <span>{preRelease.mobileBannerText}</span>
                          </span>
                          <span className="font-mono text-[10px] font-bold uppercase">
                            {mobFixed ? "UX 100 · A+" : "UX 92 · C"}
                          </span>
                        </div>
                      </div>

                      {/* Animated Audit Telemetry Connector + Live Score Counter */}
                      <div className="px-2">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 200 22"
                          className="h-5 w-full overflow-visible"
                        >
                          <line
                            x1="36"
                            y1="2"
                            x2="164"
                            y2="18"
                            stroke={mobFixed ? "#10B981" : "#F59E0B"}
                            strokeWidth="2"
                            className={!reducedMotion ? "connector-flow-dash" : undefined}
                          />
                          <circle cx="36" cy="2" r="3" fill="#38BDF8" />
                          <circle cx="164" cy="18" r="3.5" fill={mobFixed ? "#10B981" : "#F59E0B"} />
                        </svg>
                      </div>

                      <div
                        data-testid="mobile-storage-counter"
                        aria-live="polite"
                        className={`ui-transition flex items-center justify-between gap-2.5 rounded-xl border-2 px-3 py-2 ${
                          mobFixed
                            ? "border-emerald-500 bg-emerald-950/60 text-white"
                            : "border-amber-500/80 bg-[#151D30] text-[#F4F0E8]"
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#B5B1A7]">
                            {mobFixed ? preRelease.afterBadge : preRelease.beforeBadge}
                          </span>
                          <span
                            data-testid="mobile-showcase-headline"
                            className="font-display text-sm font-bold text-[#F4F0E8]"
                          >
                            {mobFixed ? preRelease.headlineAfter : preRelease.headlineBefore}
                          </span>
                        </div>
                        <span
                          key={mobFixed ? "mob-count-100" : "mob-count-60"}
                          className={`inline-flex h-9 min-w-[44px] items-center justify-center rounded-lg px-2 font-mono text-lg font-extrabold tabular-nums ${
                            !reducedMotion ? "counter-pop-in" : ""
                          } ${
                            mobFixed
                              ? "bg-emerald-500 text-[#0D1321]"
                              : "bg-rose-500/20 text-[#FFB45B] ring-1 ring-[#FFB45B]/50"
                          }`}
                        >
                          {mobFixed ? "100" : "60"}
                        </span>
                      </div>

                      {/* Inline primary toggle right under the counter */}
                      <button
                        type="button"
                        data-testid="mobile-inline-toggle"
                        onClick={onToggleFix}
                        className={`ui-transition inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB45B] ${
                          !mobFixed
                            ? "bg-[#FFB45B] text-[#101625]"
                            : "border border-[#F4F0E8]/25 bg-[#151D30] text-[#F4F0E8]"
                        }`}
                      >
                        {mobFixed ? (
                          <>
                            <RotateCcw className="h-3.5 w-3.5 text-[#FFB45B]" />
                            <span>{preRelease.toggleToBeforeLabel}</span>
                          </>
                        ) : (
                          <>
                            <span>{preRelease.toggleToAfterLabel}</span>
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>

                      {preRelease.standUiCaption && (
                        <p
                          data-testid="mobile-stand-ui-caption"
                          className="font-mono text-[10px] leading-snug text-[#B5B1A7]"
                        >
                          {preRelease.standUiCaption}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Synchronized Proof links & details below mobile stage */}
                  <div
                    id="mobile-explained-card"
                    className={`slice-layer-1 space-y-2 rounded-2xl border p-3.5 shadow-lg transition-colors ${
                      explained
                        ? "border-[#FFB45B]/65 bg-[#151D30]"
                        : "border-[#F4F0E8]/18 bg-[#151D30]"
                    }`}
                  >
                    <p className="text-xs leading-relaxed text-[#D8D3C9]">
                      {mobFixed ? preRelease.subtitleAfter : preRelease.subtitleBefore}
                    </p>

                    <a
                      href={buildLiveSelfAuditUrl(locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#F4F0E8]/20 bg-[#0D1321] px-3 py-2 font-mono text-xs font-semibold text-[#F4F0E8]"
                    >
                      <span>{preRelease.openFullReportLabel}</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <details className="rounded-lg border border-[#F4F0E8]/12 bg-[#0D1321]/70 px-2.5 py-1.5 font-mono text-[10px]">
                      <summary className="flex cursor-pointer list-none items-center justify-between text-[#B5B1A7]">
                        <span>{preRelease.detailsToggleLabel}</span>
                        <ChevronDown className="h-3 w-3" />
                      </summary>
                      <div className="mt-2 space-y-2 border-t border-[#F4F0E8]/10 pt-2">
                        <p className="text-[#E3DFD6]">{preRelease.caseChain.task}</p>
                        <p className="text-[#E3DFD6]">{preRelease.caseChain.action}</p>
                        <p className="text-[#E3DFD6]">{preRelease.caseChain.check}</p>
                        <p className="text-[#FFB45B]">{preRelease.caseChain.code}</p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          <a
                            href={securityTabHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded border border-[#F4F0E8]/15 px-2 py-1 text-[#D8D3C9]"
                          >
                            {preRelease.tabSecurityLabel} ↗
                          </a>
                          <a
                            href={paramsTabHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded border border-[#F4F0E8]/15 px-2 py-1 text-[#D8D3C9]"
                          >
                            {preRelease.tabParamsLabel} ↗
                          </a>
                          <a
                            href={PRE_RELEASE_REPO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded border border-[#F4F0E8]/15 px-2 py-1 text-[#B5B1A7]"
                          >
                            {preRelease.repoLabel}
                          </a>
                        </div>
                      </div>
                    </details>
                  </div>
                </div>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
