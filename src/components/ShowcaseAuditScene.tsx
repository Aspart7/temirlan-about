"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MoveHorizontal,
  RotateCcw,
} from "lucide-react";
import type { ShowcaseSceneConfig } from "@/lib/showcase-scene";

interface ShowcaseAuditSceneProps {
  config: ShowcaseSceneConfig;
  reducedMotion: boolean;
  explained: boolean;
  onActivatePin: () => void;
  wipePct: number;
  onWipePctChange: (next: number) => void;
  renderAfterOverlay: () => ReactNode;
  renderMobileStage: (opts: {
    isFixed: boolean;
    onActivatePin: () => void;
    onToggleFix: () => void;
  }) => ReactNode;
}

/**
 * Reusable interactive UI-audit showcase:
 * - Static finished composition on load (screen capture, DOM highlight,
 *   single amber pin, SVG leader line, and calm proof card)
 * - Sequential open -> Before/After switch updating screenshot/highlight & result
 * - Direct deep links into additional auditor report tabs + collapsible <details>
 */
export function ShowcaseAuditScene({
  config,
  reducedMotion,
  explained,
  onActivatePin,
  wipePct,
  onWipePctChange,
  renderAfterOverlay,
  renderMobileStage,
}: ShowcaseAuditSceneProps) {
  const wipeBoxRef = useRef<HTMLDivElement | null>(null);
  const [draggingWipe, setDraggingWipe] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const isFixed = wipePct >= 50;

  useEffect(() => {
    if (reducedMotion) {
      setTilt({ rx: 0, ry: 0 });
    }
  }, [reducedMotion]);

  const handleToggleFix = () => {
    onWipePctChange(isFixed ? 0 : 100);
  };

  const updateWipeFromClientX = (clientX: number) => {
    const el = wipeBoxRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, Math.round(((clientX - r.left) / r.width) * 100)));
    onWipePctChange(pct);
  };

  const handlePointerTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 4.5;
    const rx = -((e.clientY - r.top) / r.height - 0.5) * 4.5;
    setTilt({ rx: Number(rx.toFixed(2)), ry: Number(ry.toFixed(2)) });
  };

  const activeBox = isFixed ? config.targetBoxAfter : config.targetBoxBefore;
  const activeImgSrc =
    isFixed && config.screenshotAfterSrc ? config.screenshotAfterSrc : config.screenshotSrc;

  return (
    <div id="hero-slice-stage" className="scroll-mt-16 space-y-3">
      {/* Desktop / Tablet Scene (>= md) sized so entire hero fits inside a 1366x768 laptop viewport */}
      <div className="mx-auto hidden w-full max-w-[590px] xl:max-w-[610px] md:block">
        <div
          onPointerMove={handlePointerTilt}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          style={{ perspective: "1400px" }}
          className="relative"
        >
          <div
            style={{
              transform: reducedMotion
                ? "none"
                : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transformStyle: "preserve-3d",
              transition: "transform 220ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            className="relative"
          >
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 font-mono text-[9.5px] text-[#B5B1A7]">
              <span className="text-[#FFB45B]">{config.layerLabels.screen}</span>
              <span>{config.layerLabels.anchor}</span>
              <span>{config.layerLabels.note}</span>
            </div>

            {/* Layer 1: Real Screen Capture */}
            <div className="slice-layer-1 relative overflow-hidden rounded-2xl border border-[#F4F0E8]/22 bg-[#F8FAFC] shadow-[0_30px_80px_rgba(3,7,18,0.65)]">
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">
                <div
                  data-easter-egg="browser-dots"
                  className="group flex items-center gap-2"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400 transition-transform duration-150 group-hover:scale-125" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400 transition-transform duration-150 group-hover:scale-125" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 transition-transform duration-150 group-hover:scale-125" />
                  <span className="ml-2 inline-flex items-center gap-1.5 rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isFixed ? "bg-emerald-500" : "bg-amber-500"
                      }`}
                    />
                    <span>{config.browserUrl}</span>
                  </span>
                </div>
                <span
                  data-testid="showcase-state-badge"
                  className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                    !isFixed
                      ? "bg-amber-100 text-amber-900"
                      : "bg-emerald-100 text-emerald-900"
                  }`}
                >
                  {!isFixed ? config.badgeBefore : config.badgeAfter}
                </span>
              </div>

              <div
                ref={wipeBoxRef}
                data-easter-egg="auditor-studio"
                data-easter-state={isFixed ? "after" : "before"}
                data-xray-zone="studio · pre-release-auditor"
                onPointerDown={(e) => {
                  if (e.target instanceof HTMLElement && e.target.closest("button,a,details,input")) {
                    return;
                  }
                  setDraggingWipe(true);
                  updateWipeFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (draggingWipe) updateWipeFromClientX(e.clientX);
                }}
                onPointerUp={() => setDraggingWipe(false)}
                onPointerLeave={() => setDraggingWipe(false)}
                className="relative aspect-[16/10] w-full select-none overflow-hidden bg-[#F8FAFC]"
              >
                <Image
                  src={activeImgSrc}
                  alt={config.screenshotAlt}
                  width={1280}
                  height={800}
                  className="h-full w-full object-cover"
                  priority
                />
                {!reducedMotion && (
                  <div
                    aria-hidden="true"
                    className="showcase-scan-sweep pointer-events-none absolute inset-x-0 top-0 z-10 h-16"
                  />
                )}

                {/* Fixed Overlay Layer Clipped via clip-path */}
                <div
                  data-testid="wipe-fixed-overlay"
                  style={{
                    clipPath: `inset(0 ${100 - wipePct}% 0 0)`,
                    transition: draggingWipe
                      ? "none"
                      : "clip-path 360ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className="pointer-events-none absolute inset-0 z-10 bg-emerald-950/5"
                >
                  {renderAfterOverlay()}
                </div>

                {/* Draggable & Keyboard Wipe Handle */}
                {wipePct > 0 && wipePct < 100 && (
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label={config.proof.wipeSliderLabel}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={wipePct}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        onWipePctChange(Math.max(0, wipePct - 10));
                      } else if (e.key === "ArrowRight") {
                        e.preventDefault();
                        onWipePctChange(Math.min(100, wipePct + 10));
                      }
                    }}
                    style={{ left: `${wipePct}%` }}
                    className="absolute bottom-0 top-0 z-30 w-0.5 -translate-x-1/2 cursor-ew-resize bg-[#FFB45B] shadow-[0_0_10px_#FFB45B]"
                  >
                    <span className="absolute left-1/2 top-1/2 inline-flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFB45B] bg-[#0D1321] text-[#FFB45B] shadow-md">
                      <MoveHorizontal className="h-4 w-4" />
                    </span>
                  </div>
                )}

                {/* Layer 2: DOM Highlight Zone Switching Dynamically Between Before / After */}
                <div className="slice-layer-2 pointer-events-none absolute inset-0 bg-[#0D1321]/6">
                  <div
                    data-testid="showcase-active-zone"
                    data-xray-zone="dom · lead-banner"
                    data-state={isFixed ? "after" : "before"}
                    style={{
                      left: `${activeBox.leftPct}%`,
                      top: `${activeBox.topPct}%`,
                      width: `${activeBox.widthPct}%`,
                      height: `${activeBox.heightPct}%`,
                    }}
                    className={`absolute rounded-lg border-2 transition-all duration-300 ${
                      isFixed
                        ? "border-emerald-500 bg-emerald-500/12 shadow-[0_0_24px_rgba(16,185,129,0.28)]"
                        : `border-[#FFB45B] bg-[#FFB45B]/15 shadow-[0_0_24px_rgba(255,180,91,0.35)] ${
                            !reducedMotion && !explained ? "ring-2 ring-[#FFB45B]/45 ring-offset-1 ring-offset-transparent" : ""
                          }`
                    }`}
                  />
                </div>

                {/* Single Primary Interactive Amber Pin */}
                <button
                  type="button"
                  data-testid="showcase-main-pin"
                  data-easter-egg="auditor-pin"
                  data-easter-state={isFixed ? "after" : "before"}
                  onClick={onActivatePin}
                  aria-expanded={explained}
                  style={{ left: `${config.pin.leftPct}%`, top: `${config.pin.topPct}%` }}
                  className={`ui-transition absolute z-20 inline-flex min-h-[36px] translate-x-1 -translate-y-[115%] items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold shadow-xl hover:scale-105 focus-visible:scale-105 ${
                    isFixed
                      ? "border-emerald-400/75 bg-[#0D1321]/95 text-[#F4F0E8]"
                      : "border-[#FFB45B]/75 bg-[#0D1321]/95 text-[#F4F0E8]"
                  }`}
                >
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[11px] font-extrabold ${
                      isFixed
                        ? "bg-emerald-400 text-[#0D1321]"
                        : "amber-pin-pulse bg-[#FFB45B] text-[#101625]"
                    }`}
                  >
                    {isFixed ? "✓" : "!"}
                  </span>
                  <span>{config.pin.question}</span>
                </button>
              </div>

              {/* Layer 3: Docked Split Proof & Story Panel Below Unobstructed Screenshot */}
              <div
                data-testid="showcase-proof-card"
                className="slice-layer-3 border-t border-[#FFB45B]/25 bg-[#0D1321] p-3 text-[#F4F0E8]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                        isFixed
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-[#FFB45B]/15 text-[#FFB45B]"
                      }`}
                    >
                      {isFixed ? config.proof.afterStateLabel : config.proof.beforeStateLabel}
                    </span>
                    {config.proof.runSourceNote && (
                      <span
                        data-testid="showcase-run-source"
                        className="font-mono text-[10px] text-[#B5B1A7]"
                      >
                        {config.proof.runSourceNote}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[10px] text-[#8E8B82]">
                    {config.projectName}
                  </span>
                </div>

                <div className="mt-2 space-y-2">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div
                      className={`ui-transition rounded-xl border px-2.5 py-1.5 ${
                        isFixed
                          ? "border-emerald-500/45 bg-emerald-950/35"
                          : "border-amber-400/35 bg-[#151D30]/85"
                      }`}
                    >
                      <span
                        className={`block font-mono text-[9.5px] uppercase tracking-wider ${
                          isFixed ? "text-emerald-300" : "text-[#FFB45B]"
                        }`}
                      >
                        OWASP + CHROMIUM
                      </span>
                      <p className="mt-0.5 text-xs font-semibold text-[#F4F0E8]">
                        {isFixed
                          ? config.proof.headlineAfter
                          : (config.proof.uiShownLabel ?? config.proof.traceSequence)}
                      </p>
                    </div>
                    <div
                      data-testid="desktop-storage-counter"
                      data-easter-egg="auditor-counter"
                      data-easter-state={isFixed ? "after" : "before"}
                      data-xray-zone="owasp · score"
                      className={`ui-transition flex items-center justify-between gap-2.5 rounded-xl border px-2.5 py-1.5 ${
                        isFixed
                          ? "border-emerald-500/45 bg-emerald-950/45 text-emerald-200"
                          : "border-[#FFB45B]/45 bg-[#151D30] text-[#FFB45B]"
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block font-mono text-[9.5px] uppercase tracking-wider text-[#B5B1A7]">
                          {config.proof.storageCounterLabel ?? "OWASP Grade:"}
                        </span>
                        <p
                          data-testid="showcase-result-copy"
                          className="min-w-0 font-display text-xs font-bold leading-snug text-[#F4F0E8] xl:text-sm"
                        >
                          {isFixed ? config.proof.headlineAfter : config.proof.headlineBefore}
                        </p>
                      </div>
                      <span
                        key={isFixed ? "desktop-100" : "desktop-60"}
                        className={`text-lg font-extrabold tabular-nums ${
                          !reducedMotion ? "counter-pop-in" : ""
                        } ${isFixed ? "text-emerald-300" : "text-[#FFB45B]"}`}
                      >
                        {isFixed ? "100" : "60"}
                      </span>
                    </div>
                  </div>

                  {config.proof.standUiCaption && (
                    <p
                      data-testid="desktop-stand-ui-caption"
                      className="font-mono text-[10.5px] text-[#B5B1A7]"
                    >
                      {config.proof.standUiCaption}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleToggleFix}
                        className={`ui-transition inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB45B] ${
                          !isFixed
                            ? "bg-[#FFB45B] text-[#101625] hover:bg-[#ffc37a]"
                            : "border border-[#F4F0E8]/25 bg-[#151D30] text-[#F4F0E8] hover:bg-[#1C2740]"
                        }`}
                      >
                        {isFixed ? (
                          <>
                            <RotateCcw className="h-3.5 w-3.5 text-[#FFB45B]" />
                            <span>{config.proof.toggleToBeforeLabel}</span>
                          </>
                        ) : (
                          <>
                            <span>{config.proof.toggleToAfterLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>

                      <a
                        href={config.links.primaryHref}
                        data-testid="showcase-primary-report-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ui-transition inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#F4F0E8]/20 bg-[#151D30] px-3 py-1 font-mono text-xs font-semibold text-[#F4F0E8] hover:border-[#FFB45B]/55 hover:text-[#FFB45B]"
                      >
                        <span>{config.links.primaryLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <p className="hidden min-w-0 flex-1 truncate text-right text-[11px] text-[#B5B1A7] xl:block">
                      {explained
                        ? isFixed
                          ? config.proof.subtitleAfter
                          : config.proof.subtitleBefore
                        : config.proof.idleHint}
                    </p>
                  </div>
                </div>

                <details
                  data-testid="showcase-tech-details"
                  className="mt-2 rounded-lg border border-[#F4F0E8]/12 bg-[#151D30]/80 px-2.5 py-1 text-[11px]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-[10px] font-semibold text-[#B5B1A7] hover:text-[#F4F0E8]">
                    <span>{config.proof.detailsToggleLabel}</span>
                    <ChevronDown className="h-3 w-3" />
                  </summary>
                  <div className="mt-2 space-y-2 border-t border-[#F4F0E8]/10 pt-2 font-mono text-[10px]">
                    {config.proof.caseChain && (
                      <dl className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        <div className="rounded bg-[#0D1321] px-2.5 py-1.5">
                          <dd className="text-[#E3DFD6]">{config.proof.caseChain.task}</dd>
                        </div>
                        <div className="rounded bg-[#0D1321] px-2.5 py-1.5">
                          <dd className="text-[#E3DFD6]">{config.proof.caseChain.action}</dd>
                        </div>
                        <div className="rounded bg-[#0D1321] px-2.5 py-1.5">
                          <dd className="text-[#E3DFD6]">{config.proof.caseChain.check}</dd>
                        </div>
                        <div className="rounded bg-[#0D1321] px-2.5 py-1.5">
                          <dd className="text-[#FFB45B]">{config.proof.caseChain.code}</dd>
                        </div>
                      </dl>
                    )}
                    <dl className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                      {config.proof.technicalDetails.map((row) => (
                        <div key={row.label} className="rounded bg-[#0D1321] px-2 py-1.5">
                          <dt className="text-[#8E8B82]">{row.label}</dt>
                          <dd className="mt-0.5 text-[#E3DFD6]">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                    {(config.proof.tabLinks?.length || config.links.repoHref) && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        {config.proof.tabLinks?.map((lnk) => (
                          <a
                            key={lnk.href}
                            href={lnk.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded border border-[#F4F0E8]/18 bg-[#0D1321] px-2 py-0.5 text-[#E3DFD6] hover:border-[#FFB45B]/55 hover:text-[#FFB45B]"
                          >
                            {lnk.label} ↗
                          </a>
                        ))}
                        <a
                          href={config.links.repoHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded border border-[#F4F0E8]/18 bg-[#0D1321] px-2 py-0.5 text-[#B5B1A7] hover:border-[#FFB45B]/55 hover:text-[#F4F0E8]"
                        >
                          {config.links.repoLabel}
                        </a>
                      </div>
                    )}
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile (< md, 390px) Zoomed Interactive Stage */}
      <div className="space-y-3 md:hidden">
        {renderMobileStage({
          isFixed,
          onActivatePin,
          onToggleFix: handleToggleFix,
        })}
      </div>
    </div>
  );
}
