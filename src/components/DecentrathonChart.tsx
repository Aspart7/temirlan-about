"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Cpu } from "lucide-react";
import {
  DECENTRATHON_KAGGLE_URL,
  DECENTRATHON_SLIDES_URL,
  DECENTRATHON_VIDEO_URL,
  LIVE_PROOF_LABELS,
  type Locale,
  type LocaleContent,
} from "@/data/profile";
import { useInViewOnce, usePrefersReducedMotion } from "@/hooks/useMotionGuards";
import { MOTION_DURATIONS } from "@/lib/motion/tokens";

interface DecentrathonChartProps {
  data: LocaleContent["decentrathon"];
  locale: Locale;
}

type MetricFocus = "all" | "speed" | "vram";

export function DecentrathonChart({ data, locale }: DecentrathonChartProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const entered = useInViewOnce(sectionRef);
  const reducedMotion = usePrefersReducedMotion();

  const [focus, setFocus] = useState<MetricFocus>("all");
  const [speedNum, setSpeedNum] = useState<number>(1.72);
  const [vramNum, setVramNum] = useState<number>(13.7);

  // Use locale-matching decimal separator derived verbatim from data.speedValue ("1,72×" vs "1.72×")
  const useComma = data.speedValue.includes(",");
  const fmtSpeed = `${useComma ? speedNum.toFixed(2).replace(".", ",") : speedNum.toFixed(2)}×`;
  const fmtVram = `${useComma ? vramNum.toFixed(1).replace(".", ",") : vramNum.toFixed(1)}×`;

  useEffect(() => {
    if (!entered) return;
    if (reducedMotion) {
      setSpeedNum(1.72);
      setVramNum(13.7);
      return;
    }

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / MOTION_DURATIONS.scan);
      const ease = 1 - Math.pow(1 - t, 3);
      setSpeedNum(Number((1 + 0.72 * ease).toFixed(2)));
      setVramNum(Number((1 + 12.7 * ease).toFixed(1)));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setSpeedNum(1.72);
        setVramNum(13.7);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [entered, reducedMotion]);

  const showSpeed = focus === "all" || focus === "speed";
  const showVram = focus === "all" || focus === "vram";

  const activeHeadline =
    focus === "speed"
      ? `${fmtSpeed} ${data.speedLabel}`
      : focus === "vram"
        ? `${fmtVram} ${data.vramLabel}`
        : `${fmtSpeed} · ${fmtVram} VRAM`;

  const activeDetail =
    focus === "speed"
      ? data.speedDetail
      : focus === "vram"
        ? data.vramDetail
        : data.allDetail;

  // Exact mathematical proportions requested: 1/1.72 = 0.5814, 1/13.7 = 0.0730
  const speedScale = 1 / 1.72;
  const vramScale = 1 / 13.7;

  return (
    <section
      id="decentrathon"
      ref={sectionRef}
      className="border-b border-[#F4F0E8]/10 bg-[#0D1321]"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-[#F4F0E8]/10 pb-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
              <Cpu className="h-3.5 w-3.5" />
              <span>{data.eyebrow}</span>
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F0E8] sm:text-4xl">
              {data.title}
            </h2>
          </div>

          <div
            className="inline-flex max-w-full flex-wrap self-start rounded-xl border border-[#F4F0E8]/15 bg-[#151D30] p-1"
            role="tablist"
            aria-label={data.baselineTitle}
          >
            {(
              [
                { id: "all", label: data.metricTabs.all },
                { id: "speed", label: data.metricTabs.speed },
                { id: "vram", label: data.metricTabs.vram },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={focus === tab.id}
                onClick={() => setFocus(tab.id)}
                className={`ui-transition min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  focus === tab.id
                    ? "bg-[#FFB45B] text-[#101625] shadow-sm"
                    : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="max-w-full break-words rounded-full border border-[#FFB45B]/45 bg-[#FFB45B]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FFB45B]">
                  {data.teamResultShort}
                </span>
                <span className="max-w-full break-words rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  {data.myContributionShort}
                </span>
              </div>
              <p
                data-testid="decentrathon-kpi-headline"
                className="ui-transition font-display text-3xl font-bold tracking-tight tabular-nums text-[#FFB45B] sm:text-5xl"
              >
                {activeHeadline}
              </p>
              <p className="ui-transition max-w-xl text-sm leading-relaxed text-[#E3DFD6]">{activeDetail}</p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#F4F0E8]/12 bg-[#151D30] p-5">
              {/* Animated SVG Benchmark Telemetry Curve Comparison */}
              <div className="rounded-xl border border-[#F4F0E8]/10 bg-[#0D1321]/90 p-3.5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#B5B1A7]">
                  <span>{data.baselineTitle}</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 text-[#FFB45B]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFB45B]" />
                      <span>Runtime 58.1%</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>VRAM 7.3%</span>
                    </span>
                  </div>
                </div>
                <svg
                  viewBox="0 0 420 128"
                  className="h-[112px] w-full overflow-visible"
                  role="img"
                  aria-label={data.baselineTitle}
                >
                  <defs>
                    <linearGradient id="speedFillGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFB45B" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#FFB45B" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="vramFillGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34D399" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal reference grid (100% baseline / 50% / 10%) */}
                  <line x1="28" y1="18" x2="404" y2="18" stroke="rgba(244,240,232,0.16)" strokeDasharray="4 4" strokeWidth="1" />
                  <line x1="28" y1="64" x2="404" y2="64" stroke="rgba(244,240,232,0.08)" strokeWidth="1" />
                  <line x1="28" y1="108" x2="404" y2="108" stroke="rgba(244,240,232,0.14)" strokeWidth="1" />

                  <text x="0" y="21" fill="#8E8B82" fontSize="9" fontFamily="monospace">100%</text>
                  <text x="4" y="67" fill="#8E8B82" fontSize="9" fontFamily="monospace">50%</text>
                  <text x="8" y="111" fill="#8E8B82" fontSize="9" fontFamily="monospace">0%</text>

                  {/* Baseline 100% trajectory */}
                  <path
                    d="M 28 18 L 154 18 L 280 18 L 404 18"
                    fill="none"
                    stroke="rgba(244,240,232,0.28)"
                    strokeWidth="1.5"
                    className={!reducedMotion ? "chart-dash-flow" : undefined}
                  />

                  {/* Runtime Speedup Trajectory (100% -> 76% -> 64% -> 58.1%) */}
                  <g opacity={showSpeed ? 1 : 0.2} style={{ transition: "opacity 220ms ease" }}>
                    <path
                      d="M 28 18 C 108 18, 178 44, 280 51 C 334 55, 372 56, 404 57 L 404 108 L 28 108 Z"
                      fill="url(#speedFillGrad)"
                    />
                    <path
                      d="M 28 18 C 108 18, 178 44, 280 51 C 334 55, 372 56, 404 57"
                      fill="none"
                      stroke="#FFB45B"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      style={{
                        strokeDasharray: 460,
                        strokeDashoffset: entered || reducedMotion ? 0 : 460,
                        transition: reducedMotion ? "none" : "stroke-dashoffset 850ms cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    />
                    <circle cx="404" cy="57" r="4.5" fill="#FFB45B" />
                    {!reducedMotion && showSpeed && (
                      <circle cx="404" cy="57" r="9" fill="rgba(255,180,91,0.28)">
                        <animate attributeName="r" values="5;11;5" dur="2.2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.7;0.1;0.7" dur="2.2s" repeatCount="indefinite" />
                      </circle>
                    )}
                  </g>

                  {/* VRAM Reduction Trajectory (100% -> 42% -> 14% -> 7.3%) */}
                  <g opacity={showVram ? 1 : 0.2} style={{ transition: "opacity 220ms ease" }}>
                    <path
                      d="M 28 18 C 96 58, 176 86, 280 98 C 336 101, 374 102, 404 102 L 404 108 L 28 108 Z"
                      fill="url(#vramFillGrad)"
                    />
                    <path
                      d="M 28 18 C 96 58, 176 86, 280 98 C 336 101, 374 102, 404 102"
                      fill="none"
                      stroke="#34D399"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      style={{
                        strokeDasharray: 460,
                        strokeDashoffset: entered || reducedMotion ? 0 : 460,
                        transition: reducedMotion ? "none" : "stroke-dashoffset 950ms cubic-bezier(0.16, 1, 0.3, 1) 120ms",
                      }}
                    />
                    <circle cx="404" cy="102" r="4.5" fill="#34D399" />
                    {!reducedMotion && showVram && (
                      <circle cx="404" cy="102" r="9" fill="rgba(52,211,153,0.28)">
                        <animate attributeName="r" values="5;11;5" dur="2.4s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.7;0.1;0.7" dur="2.4s" repeatCount="indefinite" />
                      </circle>
                    )}
                  </g>

                  <text x="28" y="123" fill="#8E8B82" fontSize="9" fontFamily="monospace">Base run</text>
                  <text x="195" y="123" fill="#8E8B82" fontSize="9" fontFamily="monospace">Tuning QLoRA</text>
                  <text x="358" y="123" fill="#F4F0E8" fontSize="9" fontFamily="monospace">Final (~1 GB)</text>
                </svg>
              </div>

              {showSpeed && (
                <div className="ui-transition space-y-2.5 border-b border-[#F4F0E8]/10 pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F4F0E8]">
                      {data.speedLabel}
                    </span>
                    <span
                      data-testid="decentrathon-speed-value"
                      className="font-display text-2xl font-bold tabular-nums text-[#FFB45B]"
                    >
                      {fmtSpeed}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="mb-1 flex justify-between text-[#B5B1A7]">
                        <span>{data.speedBaseline}</span>
                        <span className="font-mono">100%</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#0D1321]">
                        <div
                          className="bar-scale h-full w-full rounded-full bg-[#F4F0E8]/25 transition-transform duration-500 ease-out"
                          style={{ transform: "scaleX(1)" }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex flex-wrap justify-between gap-1 font-medium text-[#F4F0E8]">
                        <span>Team Toak (QLoRA)</span>
                        <span className="font-mono text-[#FFB45B]">{data.speedAfter}</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#0D1321]">
                        <div
                          data-testid="decentrathon-speed-bar"
                          className="bar-scale h-full w-full rounded-full bg-[#FFB45B] transition-transform duration-500 ease-out"
                          style={{
                            transform: `scaleX(${(entered || reducedMotion ? speedScale : 0.92).toFixed(4)})`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {showVram && (
                <div className="ui-transition space-y-2.5 pt-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F4F0E8]">
                      {data.vramLabel}
                    </span>
                    <span
                      data-testid="decentrathon-vram-value"
                      className="font-display text-2xl font-bold tabular-nums text-emerald-400"
                    >
                      {fmtVram}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="mb-1 flex justify-between text-[#B5B1A7]">
                        <span>{data.vramBaseline}</span>
                        <span className="font-mono">100%</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#0D1321]">
                        <div
                          className="bar-scale h-full w-full rounded-full bg-[#F4F0E8]/25 transition-transform duration-500 ease-out"
                          style={{ transform: "scaleX(1)" }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex flex-wrap justify-between gap-1 font-medium text-[#F4F0E8]">
                        <span>Team Toak (~1 GB)</span>
                        <span className="font-mono text-emerald-400">{data.vramAfter}</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#0D1321]">
                        <div
                          data-testid="decentrathon-vram-bar"
                          className="bar-scale h-full w-full rounded-full bg-emerald-400 transition-transform duration-500 ease-out"
                          style={{
                            transform: `scaleX(${(entered || reducedMotion ? vramScale : 0.35).toFixed(4)})`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <p className="font-mono text-[11px] text-[#B5B1A7]">{data.baselineNote}</p>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-[#FFB45B]/35 bg-[#151D30] p-6 shadow-xl lg:col-span-5">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B5B1A7]">
                {data.experimentTitle}
              </p>
              <p className="text-xs leading-relaxed text-[#D8D3C9]">{data.experimentBody}</p>
            </div>

            <div className="space-y-1.5 border-t border-[#F4F0E8]/10 pt-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                {data.myRoleTitle}
              </p>
              <p className="text-sm leading-relaxed text-[#F4F0E8]">{data.myRoleBody}</p>
            </div>

            <div className="space-y-1.5 border-t border-[#F4F0E8]/10 pt-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                {data.metricMeaningTitle}
              </p>
              <p className="text-xs leading-relaxed text-[#E3DFD6]">{data.metricMeaningBody}</p>
            </div>

            <div className="space-y-2 border-t border-[#F4F0E8]/10 pt-3">
              <div
                data-testid="decentrathon-proof-links"
                className="flex flex-wrap gap-2"
              >
                <a
                  href={DECENTRATHON_KAGGLE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-transition inline-flex min-h-[36px] items-center gap-1 rounded-xl bg-[#FFB45B] px-3 py-1.5 font-mono text-xs font-bold text-[#101625] hover:bg-[#ffc37a]"
                >
                  <span>{LIVE_PROOF_LABELS[locale].kaggleLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={DECENTRATHON_SLIDES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-transition inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-[#F4F0E8]/20 bg-[#0D1321] px-3 py-1.5 font-mono text-xs font-semibold text-[#F4F0E8] hover:border-[#FFB45B]"
                >
                  <span>{LIVE_PROOF_LABELS[locale].slidesLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FFB45B]" />
                </a>
                <a
                  href={DECENTRATHON_VIDEO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-transition inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-[#F4F0E8]/20 bg-[#0D1321] px-3 py-1.5 font-mono text-xs font-semibold text-[#F4F0E8] hover:border-[#FFB45B]"
                >
                  <span>{LIVE_PROOF_LABELS[locale].videoLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FFB45B]" />
                </a>
              </div>
              <p className="font-mono text-[10.5px] leading-relaxed text-[#8E8B82]">
                {LIVE_PROOF_LABELS[locale].privateRepoNote}
              </p>
            </div>

            <details className="rounded-lg border border-[#F4F0E8]/12 bg-[#0D1321]/75 px-3 py-2 font-mono text-[10.5px]">
              <summary className="cursor-pointer list-none font-semibold text-[#B5B1A7] hover:text-[#F4F0E8]">
                {data.stack.join(" · ")}
              </summary>
              <div className="mt-2 space-y-1.5 border-t border-[#F4F0E8]/10 pt-2 text-[#D8D3C9]">
                <p>{data.caseChain.task}</p>
                <p>{data.caseChain.action}</p>
                <p>{data.caseChain.check}</p>
                <p className="text-[#FFB45B]">{data.caseChain.code}</p>
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
