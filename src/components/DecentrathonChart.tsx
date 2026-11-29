"use client";

import { useEffect, useRef, useState } from "react";
import { Cpu } from "lucide-react";
import type { LocaleContent } from "@/data/profile";
import { useInViewOnce, usePrefersReducedMotion } from "@/hooks/useMotionGuards";
import { MOTION_DURATIONS } from "@/lib/motion/tokens";

interface DecentrathonChartProps {
  data: LocaleContent["decentrathon"];
}

type MetricFocus = "all" | "speed" | "vram";

export function DecentrathonChart({ data }: DecentrathonChartProps) {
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
