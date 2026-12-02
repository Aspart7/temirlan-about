"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Github, Globe, Layers, MousePointerClick, ShieldCheck } from "lucide-react";
import {
  buildLiveSelfAuditUrl,
  LIVE_PRE_RELEASE_URL,
  LIVE_PROOF_LABELS,
  type Locale,
  type LocaleContent,
  type PinStepItem,
} from "@/data/profile";
import { useIsVisible, usePrefersReducedMotion } from "@/hooks/useMotionGuards";

interface DomPipelineWorkbenchProps {
  demo: LocaleContent["funnelDemo"];
  locale: Locale;
}

export function DomPipelineWorkbench({ demo, locale }: DomPipelineWorkbenchProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameBoxRef = useRef<HTMLDivElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);

  const isVisible = useIsVisible(sectionRef);
  const reducedMotion = usePrefersReducedMotion();

  const [pinStep, setPinStep] = useState<PinStepItem["id"]>("element");
  const [frameWidth, setFrameWidth] = useState<number>(1280);
  const [pinDriftPx, setPinDriftPx] = useState<number>(0);
  const [launcherUrl, setLauncherUrl] = useState<string>("https://temirlan-about.vercel.app");

  const launcherCopy =
    locale === "ru"
      ? {
          badge: "Live Chromium 1280×800 · OWASP · DOM-пины",
          heading: "Проверь свой сайт вживую за 5 секунд",
          placeholder: "https://example.com",
          cta: "Запустить в Chromium",
          presetsLabel: "Быстрый выбор:",
        }
      : locale === "en"
        ? {
            badge: "Live Chromium 1280×800 · OWASP · DOM Pins",
            heading: "Test any URL live in 5 seconds",
            placeholder: "https://example.com",
            cta: "Launch in Chromium",
            presetsLabel: "Quick pick:",
          }
        : locale === "kk"
          ? {
              badge: "Тікелей Chromium 1280×800 · OWASP · DOM пиндер",
              heading: "Кез келген сайтты 5 секундта тікелей тексеріңіз",
              placeholder: "https://example.com",
              cta: "Chromium-да іске қосу",
              presetsLabel: "Жылдам таңдау:",
            }
          : {
              badge: "实时 Chromium 1280×800 · OWASP · DOM 图钉",
              heading: "5 秒在线实时检测任意网址",
              placeholder: "https://example.com",
              cta: "在 Chromium 中启动",
              presetsLabel: "快速测试：",
            };

  const normalizedLauncherUrl = (() => {
    const trimmed = launcherUrl.trim();
    if (!trimmed) return "https://temirlan-about.vercel.app";
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  })();

  const launcherHref = `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(
    normalizedLauncherUrl
  )}&lang=${locale === "en" ? "en" : "ru"}`;

  const activeStepData =
    demo.pinSteps.find((step) => step.id === pinStep) ?? demo.pinSteps[0];

  // Verify live geometric alignment between pin center target and field box anchor
  useEffect(() => {
    const fEl = fieldRef.current;
    const pEl = pinRef.current;
    if (!fEl || !pEl) return;

    const raf = requestAnimationFrame(() => {
      const fRect = fEl.getBoundingClientRect();
      const pRect = pEl.getBoundingClientRect();
      if (fRect.width <= 0) return;

      // Exact expected pinX = xPct + min(wPct*0.25, 6) inside frame -> relative to field left: min(w*0.25, f*6/28)
      const expectedPinX = fRect.left + fRect.width * (6 / 28);
      const actualPinCenterX = pRect.left + pRect.width / 2;
      const expectedPinY = fRect.top;
      const actualPinCenterY = pRect.top + pRect.height / 2;

      const drift = Math.hypot(actualPinCenterX - expectedPinX, actualPinCenterY - expectedPinY);
      setPinDriftPx(Number(drift.toFixed(2)));
    });

    return () => cancelAnimationFrame(raf);
  }, [frameWidth, pinStep]);

  if (!activeStepData) {
    return null;
  }

  const widthPct = Math.round((frameWidth / 1280) * 100);
  const activeStepIdx = demo.pinSteps.findIndex((s) => s.id === pinStep);

  return (
    <section
      id="dom-mapping"
      ref={sectionRef}
      data-offscreen={!isVisible}
      className="relative overflow-hidden border-b border-[#101625]/12 bg-[#F4F0E8] text-[#101625]"
    >
      <div
        aria-hidden="true"
        className="bg-coord-grid-light pointer-events-none absolute inset-0 opacity-85"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-[#101625]/12 pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9A5200]">
              {locale === "ru"
                ? `Единая архитектура · 3 модуля · ${demo.zeroAuthTag}`
                : locale === "en"
                  ? `Unified Architecture · 3-in-1 Engine · ${demo.zeroAuthTag}`
                  : locale === "kk"
                    ? `Бірыңғай сәулет · 3 модуль · ${demo.zeroAuthTag}`
                    : `一体化架构 · 三合一核心引擎 · ${demo.zeroAuthTag}`}
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#101625] sm:text-4xl">
              {demo.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
              {demo.leadSentence}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
            <a
              href={buildLiveSelfAuditUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="dom-live-ux-cta"
              className="ui-transition inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#101625] px-4 py-2 text-xs font-bold text-[#F4F0E8] hover:bg-[#1E2942]"
            >
              <span>{LIVE_PROOF_LABELS[locale].liveUxBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#FFB45B]" />
            </a>
            <a
              href="https://github.com/Aspart7/pre-release-auditor"
              target="_blank"
              rel="noopener noreferrer"
              className="ui-transition inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#101625]/20 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-[#101625] hover:border-[#9A5200]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>{demo.githubRepo}</span>
            </a>
          </div>
        </div>

        {/* Unified 3-in-1 Platform Architecture Strip */}
        <div
          data-testid="unified-modules-grid"
          className="mt-6 grid gap-3 sm:grid-cols-3"
        >
          {[
            {
              code: "01",
              origin: "ex-FunnelLens",
              icon: MousePointerClick,
              title:
                locale === "ru"
                  ? "Chromium 1280×800 + UX-пины"
                  : locale === "en"
                    ? "Chromium 1280×800 + UX Pins"
                    : locale === "kk"
                      ? "Chromium 1280×800 + UX пиндер"
                      : "Chromium 1280×800 + UX 图钉",
              desc:
                locale === "ru"
                  ? "Skia CPU-рендер, процентная нормировка DOM-узлов и скоринг первого экрана без логина."
                  : locale === "en"
                    ? "Skia CPU capture, percentage DOM normalization, and above-the-fold scoring without login."
                    : locale === "kk"
                      ? "Skia CPU кадры, DOM түйіндерін пайызбен нормировкалау және тіркелусіз скоринг."
                      : "Skia CPU 渲染、DOM 百分比坐标归一与免登录首屏评分。",
              href: buildLiveSelfAuditUrl(locale),
              external: true,
            },
            {
              code: "02",
              origin: "ex-Security Auditor",
              icon: ShieldCheck,
              title:
                locale === "ru"
                  ? "OWASP Raw HTTP Security"
                  : locale === "en"
                    ? "OWASP Raw HTTP Security"
                    : locale === "kk"
                      ? "OWASP Raw HTTP қауіпсіздік"
                      : "OWASP 原始 HTTP 安全扫描",
              desc:
                locale === "ru"
                  ? "DNS-pinned TLS проверка CSP/HSTS/XFO/Cookie с сырыми заголовками и готовым конфигом."
                  : locale === "en"
                    ? "DNS-pinned TLS inspection of CSP/HSTS/XFO/Cookies with verbatim server headers & config."
                    : locale === "kk"
                      ? "DNS-pinned TLS арқылы CSP/HSTS/XFO/Cookie тексерісі және дайын конфиг."
                      : "基于 DNS-pinned TLS 实测 CSP/HSTS/XFO/Cookie 并生成加固配置。",
              href: "#security-auditor",
              external: false,
            },
            {
              code: "03",
              origin: "E2E Module (?demo=1)",
              icon: Layers,
              title:
                locale === "ru"
                  ? "E2E-лаборатория форм 0 → 1"
                  : locale === "en"
                    ? "E2E Form-Loss Lab 0 → 1"
                    : locale === "kk"
                      ? "0 → 1 E2E форма зертханасы"
                      : "0 → 1 表单失真实验模块",
              desc:
                locale === "ru"
                  ? "Изолированный прогон Playwright по формам + аудит контракта API и lockfile."
                  : locale === "en"
                    ? "Isolated Playwright lead-store verification plus API payload contract & lockfile checks."
                    : locale === "kk"
                      ? "Оқшауланған Playwright форма тексерісі, API келісімшарты және lockfile аудиті."
                      : "隔离式 Playwright 表单落库校验、API 契约与 lockfile 审计。",
              href: "https://pre-release-auditor.vercel.app/?demo=1",
              external: true,
            },
          ].map((mod) => {
            const Icon = mod.icon;
            return (
              <a
                key={mod.code}
                href={mod.href}
                target={mod.external ? "_blank" : undefined}
                rel={mod.external ? "noopener noreferrer" : undefined}
                className="ui-transition group flex flex-col justify-between rounded-2xl border border-[#101625]/14 bg-white p-4 shadow-sm hover:-translate-y-0.5 hover:border-[#9A5200]/55 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-[#9A5200]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {mod.code} · {mod.origin}
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9A5200]" />
                  </div>
                  <h3 className="mt-2 font-display text-sm font-bold text-[#101625] sm:text-base">
                    {mod.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {mod.desc}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Live Interactive URL Audit Mini-Launcher inside #dom-mapping */}
        <div
          role="search"
          aria-label={launcherCopy.heading}
          data-testid="live-url-mini-launcher"
          className="mt-6 rounded-2xl border border-[#101625]/20 bg-[#101625] p-4 text-[#F4F0E8] shadow-lg sm:p-5"
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFB45B]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{launcherCopy.badge}</span>
              </p>
              <p className="font-display text-base font-bold text-[#F4F0E8] sm:text-lg">
                {launcherCopy.heading}
              </p>
            </div>

            <div className="flex w-full flex-col gap-2 sm:flex-row lg:max-w-xl">
              <input
                type="text"
                inputMode="url"
                aria-label={launcherCopy.heading}
                data-testid="live-url-launcher-input"
                value={launcherUrl}
                onChange={(e) => setLauncherUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    window.open(launcherHref, "_blank", "noopener,noreferrer");
                  }
                }}
                placeholder={launcherCopy.placeholder}
                className="min-h-[42px] min-w-0 flex-1 rounded-xl border border-[#F4F0E8]/20 bg-[#0A0F1C] px-3.5 font-mono text-xs text-[#F4F0E8] outline-none placeholder:text-[#8E8B82] focus:border-[#FFB45B]"
              />
              <a
                href={launcherHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="live-url-launcher-submit"
                className="ui-transition inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#FFB45B] px-4 py-2 text-xs font-bold text-[#101625] hover:bg-[#ffc37a]"
              >
                <span>{launcherCopy.cta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-[#B5B1A7]">
            <span className="font-mono">{launcherCopy.presetsLabel}</span>
            {["temirlan-about.vercel.app", "phishingbox.com", "github.com"].map((host) => (
              <button
                key={host}
                type="button"
                onClick={() => setLauncherUrl(`https://${host}`)}
                className="rounded-md border border-[#F4F0E8]/15 bg-[#182136] px-2 py-0.5 font-mono text-[10px] text-[#E5E0D8] transition hover:border-[#FFB45B]/60 hover:text-[#FFB45B]"
              >
                {host}
              </button>
            ))}
          </div>
        </div>

        {/* Visible Interactive Animated Packet-Flow Pipeline Bar: capture.ts -> rubric.ts -> PinCanvas.tsx */}
        <div className="mt-6 rounded-2xl border border-[#101625]/12 bg-white p-3 shadow-sm sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div
              className="inline-flex max-w-full flex-wrap rounded-xl border border-[#101625]/15 bg-[#FAF6EE] p-1"
              role="tablist"
              aria-label={demo.pinStepsHeading}
            >
              {demo.pinSteps.map((step) => {
                const active = pinStep === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPinStep(step.id)}
                    className={`ui-transition inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                      active
                        ? "bg-[#101625] text-[#FFB45B] shadow-sm"
                        : "text-[#4B5264] hover:bg-white hover:text-[#101625]"
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-80">{step.stepNumber}</span>
                    <span>{step.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#9A5200]">
              {activeStepData.codeRef}
            </span>
          </div>

          <div className="grid grid-cols-3 items-center gap-2 md:grid-cols-5 md:gap-3">
            <button
              type="button"
              onClick={() => setPinStep("element")}
              className={`ui-transition min-w-0 rounded-xl border p-2 text-left font-mono text-[11px] sm:p-2.5 sm:text-xs ${
                activeStepIdx === 0
                  ? "border-[#101625] bg-[#101625] text-[#FFB45B] shadow-md ring-2 ring-[#FFB45B]/50"
                  : "border-[#101625]/15 bg-[#FAF6EE] text-[#101625] opacity-80 hover:opacity-100"
              }`}
            >
              <span className="block text-[10px] opacity-75">01</span>
              <span className="block truncate font-bold">capture.ts</span>
            </button>

            <div className="hidden items-center justify-center md:flex">
              <svg viewBox="0 0 80 16" className="h-4 w-full">
                <line x1="2" y1="8" x2="78" y2="8" stroke="#CBD5E1" strokeWidth="2" />
                {!reducedMotion && isVisible && (
                  <circle r="3.5" cy="8" fill="#D97706">
                    <animateMotion dur="1.4s" repeatCount="indefinite" path="M 4 0 L 74 0" />
                  </circle>
                )}
              </svg>
            </div>

            <button
              type="button"
              onClick={() => setPinStep("coords")}
              className={`ui-transition min-w-0 rounded-xl border p-2 text-left font-mono text-[11px] sm:p-2.5 sm:text-xs ${
                activeStepIdx === 1
                  ? "border-[#101625] bg-[#101625] text-[#FFB45B] shadow-md ring-2 ring-[#FFB45B]/50"
                  : "border-[#101625]/15 bg-[#FAF6EE] text-[#101625] opacity-80 hover:opacity-100"
              }`}
            >
              <span className="block text-[10px] opacity-75">02</span>
              <span className="block truncate font-bold">rubric.ts</span>
            </button>

            <div className="hidden items-center justify-center md:flex">
              <svg viewBox="0 0 80 16" className="h-4 w-full">
                <line x1="2" y1="8" x2="78" y2="8" stroke="#CBD5E1" strokeWidth="2" />
                {!reducedMotion && isVisible && (
                  <circle r="3.5" cy="8" fill="#101625">
                    <animateMotion
                      dur="1.4s"
                      begin="0.45s"
                      repeatCount="indefinite"
                      path="M 4 0 L 74 0"
                    />
                  </circle>
                )}
              </svg>
            </div>

            <button
              type="button"
              onClick={() => setPinStep("pin")}
              className={`ui-transition min-w-0 rounded-xl border p-2 text-left font-mono text-[11px] sm:p-2.5 sm:text-xs ${
                activeStepIdx === 2
                  ? "border-[#101625] bg-[#101625] text-[#FFB45B] shadow-md ring-2 ring-[#FFB45B]/50"
                  : "border-[#101625]/15 bg-[#FAF6EE] text-[#101625] opacity-80 hover:opacity-100"
              }`}
            >
              <span className="block text-[10px] opacity-75">03</span>
              <span className="block truncate font-bold">PinCanvas.tsx</span>
            </button>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5" aria-hidden="true">
            {[0, 1, 2].map((stepIdx) => (
              <span
                key={stepIdx}
                className={`ui-transition h-1 flex-1 rounded-full ${
                  stepIdx <= activeStepIdx ? "bg-[#FFB45B]" : "bg-[#101625]/12"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Visual Story Frame + Live Break-the-Pin Controls + Collapsed Technical Case Chain */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-4 lg:col-span-5">
            <div className="space-y-2 rounded-2xl border border-[#101625]/15 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-[#FFF6E8] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#9A5200]">
                  {demo.pinQuestion}
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#4B5264]">
                  {demo.ruleBadge}
                </span>
              </div>
              <h3 className="font-display text-base font-bold text-[#101625] sm:text-lg">
                {activeStepData.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#334155] sm:text-sm">
                {activeStepData.description}
              </p>
              <p className="border-t border-[#101625]/10 pt-2 text-xs font-medium text-emerald-800">
                ✓ {demo.afterResultSummary}
              </p>
            </div>

            {/* Live Break-the-Pin Container Width Challenge */}
            <div className="space-y-2.5 rounded-2xl border border-[#101625]/18 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-xs font-bold text-[#101625] sm:text-sm">
                  {demo.breakPinTitle}
                </p>
                <span
                  data-testid="break-pin-width-badge"
                  className="rounded-md bg-[#101625] px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-[#FFB45B]"
                >
                  {frameWidth}px
                </span>
              </div>

              <input
                type="range"
                min={390}
                max={1280}
                step={10}
                value={frameWidth}
                onChange={(e) => setFrameWidth(Number(e.target.value))}
                aria-label={demo.widthSliderLabel}
                data-testid="break-pin-slider"
                className="h-2 w-full cursor-pointer accent-[#101625]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-1.5">
                  {[1280, 703, 390].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setFrameWidth(preset)}
                      className={`ui-transition rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                        frameWidth === preset
                          ? "bg-[#101625] text-[#FFB45B]"
                          : "bg-[#FAF6EE] text-[#4B5264] hover:text-[#101625]"
                      }`}
                    >
                      {preset}px
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] font-semibold text-emerald-700">
                  ✓ {demo.pinLockedBadge} (Δ {pinDriftPx}px)
                </span>
              </div>
              <p className="text-[11px] text-[#4B5264]">{demo.breakPinHint}</p>
            </div>

            <details
              data-testid="funnellens-tech-details"
              className="rounded-2xl border border-[#101625]/18 bg-white p-3.5 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-xs font-bold text-[#101625]">
                <span>{demo.technicalDetailsToggle} · Задача → Код</span>
                <ChevronDown className="h-4 w-4 text-[#9A5200]" />
              </summary>

              <div className="mt-3 space-y-2 border-t border-[#101625]/10 pt-3">
                <dl className="grid grid-cols-1 gap-2 font-mono text-[11px]">
                  <div className="rounded-lg bg-[#FAF6EE] px-3 py-2 text-[#101625]">
                    {demo.caseChain.task}
                  </div>
                  <div className="rounded-lg bg-[#FAF6EE] px-3 py-2 text-[#101625]">
                    {demo.caseChain.action}
                  </div>
                  <div className="rounded-lg bg-[#FAF6EE] px-3 py-2 text-[#101625]">
                    {demo.caseChain.check}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#101625] px-3 py-2 text-[#FFB45B]">
                    <span>{demo.caseChain.code}</span>
                    <a
                      href="https://github.com/Aspart7/funnellens"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#FFB45B]/50 hover:text-white"
                    >
                      GitHub: Aspart7/funnellens ↗
                    </a>
                  </div>
                </dl>
              </div>
            </details>
          </div>

          {/* Resizable Frame Testing Real Percentage Coordinate Stability (Always Visible) */}
          <div className="flex min-w-0 flex-col items-center lg:col-span-7">
            <div
              ref={frameBoxRef}
              data-testid="resizable-ledgerlane-frame"
              data-pin-drift={pinDriftPx}
              style={{ width: `${widthPct}%`, minWidth: "240px", maxWidth: "100%" }}
              className="touch-pan-y relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#101625]/25 bg-white shadow-xl transition-[width] duration-200 ease-out"
            >
              <Image
                src="/demos/ledgerlane.svg"
                alt="FunnelLens 1280x800 frame showing DOM anchor and percentage coordinates"
                width={1280}
                height={800}
                className="h-full w-full object-cover"
              />

              <div
                aria-hidden="true"
                className={`ui-transition pointer-events-none absolute inset-0 ${
                  pinStep === "coords" ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(225, 29, 72, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(225, 29, 72, 0.2) 1px, transparent 1px)",
                  backgroundSize: "12.5% 12.5%",
                }}
              />

              {/* Highlight Box Anchored on Work phone * */}
              <div
                ref={fieldRef}
                data-testid="dom-field-anchor"
                style={{ left: "6.25%", top: "45.5%", width: "28%", height: "6%" }}
                className={`ui-transition pointer-events-none absolute rounded-md ${
                  pinStep === "element"
                    ? "scale-[1.03] border-2 border-emerald-600 bg-emerald-500/15 ring-4 ring-emerald-500/20"
                    : pinStep === "coords"
                      ? "border-2 border-dashed border-rose-600 bg-rose-500/15"
                      : "border-2 border-amber-500 bg-amber-400/15"
                }`}
              />

              {/* Axis rulers */}
              <div
                aria-hidden="true"
                className={`ui-transition pointer-events-none absolute bottom-0 left-[6.25%] top-0 border-l-2 border-dashed border-rose-600 ${
                  pinStep === "coords" ? "opacity-90" : "opacity-0"
                }`}
              />
              <div
                aria-hidden="true"
                className={`ui-transition pointer-events-none absolute left-0 right-0 top-[45.5%] border-t-2 border-dashed border-rose-600 ${
                  pinStep === "coords" ? "opacity-90" : "opacity-0"
                }`}
              />

              {/* Active Pin Always Locked to Work phone * During Width Drag */}
              <div
                ref={pinRef}
                data-testid="dom-pin-marker"
                style={{ left: "12.25%", top: "45.5%" }}
                className="ui-transition pointer-events-none absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFB45B] font-mono text-xs font-extrabold text-[#101625] shadow-lg ring-4 ring-[#101625]/25"
              >
                2
              </div>

              {/* Dynamic Telemetry Strip Bottom */}
              <div className="absolute bottom-2 left-2 right-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F4F0E8]/20 bg-[#101625]/95 px-3 py-1.5 font-mono text-[10px] text-[#F4F0E8] shadow-lg sm:text-[11px]">
                <span className="text-[#FFB45B]">{activeStepData.codeRef}</span>
                <span>{frameWidth}px · left 12.25%, top 45.5%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
