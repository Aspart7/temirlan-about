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
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 3.5;
    const rx = -((e.clientY - r.top) / r.height - 0.5) * 3.5;
    setTilt({ rx: Number(rx.toFixed(2)), ry: Number(ry.toFixed(2)) });
  };

  const activeBox = isFixed ? config.targetBoxAfter : config.targetBoxBefore;
  const activeImgSrc =
    isFixed && config.screenshotAfterSrc ? config.screenshotAfterSrc : config.screenshotSrc;
  const isLeftCard = config.cardPosition === "left";

  return (
    <div id="hero-slice-stage" className="space-y-4">
      {/* Desktop / Tablet Scene (>= md) */}
      <div className="hidden md:block">
        <div
          onPointerMove={handlePointerTilt}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          style={{ perspective: "1400px" }}
          className="relative py-1"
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
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#B5B1A7]">
              <span className="text-[#FFB45B]">{config.layerLabels.screen}</span>
              <span>{config.layerLabels.anchor}</span>
              <span>{config.layerLabels.note}</span>
            </div>

            {/* Layer 1: Real Screen Capture */}
            <div className="slice-layer-1 relative overflow-hidden rounded-2xl border border-[#F4F0E8]/22 bg-[#F8FAFC] shadow-[0_30px_80px_rgba(3,7,18,0.65)]">
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600">
                    {config.browserUrl}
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
                className="relative aspect-[16/10] w-full select-none bg-[#F8FAFC]"
              >
                <Image
                  src={activeImgSrc}
                  alt={config.screenshotAlt}
                  width={1280}
                  height={800}
                  className="h-full w-full object-cover"
                  priority
                />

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
                <div className="slice-layer-2 pointer-events-none absolute inset-0 bg-[#0D1321]/8">
                  <div
                    data-testid="showcase-active-zone"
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
                        : "border-[#FFB45B] bg-[#FFB45B]/15 shadow-[0_0_24px_rgba(255,180,91,0.35)]"
                    }`}
                  />
                </div>

                {/* Single Primary Interactive Amber Pin */}
                <button
                  type="button"
                  data-testid="showcase-main-pin"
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

                {/* Crisp Leader Line Connecting Highlighted Target -> Proof Card */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                >
                  <path
                    d={
                      isLeftCard
                        ? `M ${config.pin.leftPct} ${config.pin.topPct + 3} L 45 ${config.pin.topPct + 3} L 45 ${config.pin.leaderTargetYPct} L ${config.pin.leaderTargetXPct} ${config.pin.leaderTargetYPct}`
                        : `M ${config.pin.leftPct} ${config.pin.topPct} L ${config.pin.leftPct} ${config.pin.leaderTargetYPct} L ${config.pin.leaderTargetXPct} ${config.pin.leaderTargetYPct}`
                    }
                    fill="none"
                    stroke={isFixed ? "#34D399" : "#FFB45B"}
                    strokeWidth="0.45"
                    strokeDasharray="1.8 1.2"
                    className="slice-line-draw transition-colors duration-300"
                  />
                  <circle
                    cx={config.pin.leaderTargetXPct}
                    cy={config.pin.leaderTargetYPct}
                    r="0.9"
                    fill={isFixed ? "#34D399" : "#FFB45B"}
                  />
                </svg>

                {/* Layer 3: Floating Evidence Card */}
                <div
                  data-testid="showcase-proof-card"
                  className={`slice-layer-3 absolute bottom-3 z-20 w-[46%] min-w-[305px] rounded-xl border border-[#FFB45B]/45 bg-[#0D1321]/95 p-3.5 text-[#F4F0E8] shadow-2xl backdrop-blur-md ${
                    isLeftCard ? "left-3" : "right-3"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                        isFixed
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-[#FFB45B]/15 text-[#FFB45B]"
                      }`}
                    >
                      {isFixed ? config.proof.afterStateLabel : config.proof.beforeStateLabel}
                    </span>
                    <span className="font-mono text-[10px] text-[#B5B1A7]">
                      {config.projectName}
                    </span>
                  </div>

                  {explained ? (
                    <div className="mt-2 space-y-2">
                      <p
                        data-testid="showcase-result-copy"
                        className="font-display text-sm font-bold leading-snug text-[#F4F0E8] sm:text-base"
                      >
                        {isFixed ? config.proof.headlineAfter : config.proof.headlineBefore}
                      </p>

                      {(isFixed ? config.proof.subtitleAfter : config.proof.subtitleBefore) && (
                        <p className="text-[11px] leading-snug text-[#D8D3C9]">
                          {isFixed ? config.proof.subtitleAfter : config.proof.subtitleBefore}
                        </p>
                      )}

                      {config.proof.traceSequence && (
                        <p className="rounded bg-[#151D30] px-2 py-1 font-mono text-[9.5px] text-[#FFB45B]">
                          {config.proof.traceSequence}
                        </p>
                      )}

                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={wipePct}
                        onChange={(e) => onWipePctChange(Number(e.target.value))}
                        aria-label={config.proof.wipeSliderLabel}
                        className="h-1.5 w-full cursor-pointer accent-[#FFB45B]"
                      />

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleToggleFix}
                          className={`ui-transition inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold ${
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
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ui-transition inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#FFB45B]/35 px-2.5 py-1 text-xs font-semibold text-[#FFB45B] hover:bg-[#FFB45B]/10"
                        >
                          <span>{config.links.primaryLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>

                      {config.proof.tabLinks && config.proof.tabLinks.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 pt-0.5 font-mono text-[10px]">
                          {config.proof.tabLinks.map((lnk) => (
                            <a
                              key={lnk.href}
                              href={lnk.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded border border-[#F4F0E8]/18 bg-[#151D30] px-2 py-0.5 text-[#E3DFD6] hover:border-[#FFB45B]/55 hover:text-[#FFB45B]"
                            >
                              {lnk.label} ↗
                            </a>
                          ))}
                        </div>
                      )}

                      <details
                        data-testid="showcase-tech-details"
                        className="rounded-lg border border-[#F4F0E8]/12 bg-[#151D30]/80 px-2.5 py-1.5 text-[11px]"
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-[10px] font-semibold text-[#B5B1A7] hover:text-[#F4F0E8]">
                          <span>{config.proof.detailsToggleLabel}</span>
                          <ChevronDown className="h-3 w-3" />
                        </summary>
                        <dl className="mt-1.5 space-y-1 border-t border-[#F4F0E8]/10 pt-1.5 font-mono text-[10px]">
                          {config.proof.technicalDetails.map((row) => (
                            <div key={row.label} className="flex items-center justify-between gap-2">
                              <dt className="text-[#8E8B82]">{row.label}</dt>
                              <dd className="text-[#E3DFD6]">{row.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </details>
                    </div>
                  ) : (
                    <div className="mt-2 space-y-1.5">
                      <p className="font-display text-sm font-bold text-[#F4F0E8]">
                        {config.proof.headlineBefore}
                      </p>
                      <p className="text-xs leading-relaxed text-[#D8D3C9]">
                        {config.proof.idleHint}
                      </p>
                    </div>
                  )}
                </div>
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

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B5B1A7]">
        <a
          href={config.links.howItWorksHref}
          className="font-mono font-semibold text-[#FFB45B] hover:underline"
        >
          {config.links.howItWorksLabel}
        </a>
        <div className="flex items-center gap-3 font-mono">
          <a
            href={config.links.primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F4F0E8]"
          >
            {config.links.primaryLabel} ↗
          </a>
          <a
            href={config.links.repoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F4F0E8]"
          >
            {config.links.repoLabel} ↗
          </a>
        </div>
      </div>
    </div>
  );
}
