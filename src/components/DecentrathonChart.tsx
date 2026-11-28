"use client";

import { useRef, useState } from "react";
import { Cpu } from "lucide-react";
import type { LocaleContent } from "@/data/profile";
import { useInViewOnce } from "@/hooks/useMotionGuards";

interface DecentrathonChartProps {
  data: LocaleContent["decentrathon"];
}

type MetricFocus = "all" | "speed" | "vram";

export function DecentrathonChart({ data }: DecentrathonChartProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const entered = useInViewOnce(sectionRef);
  const [focus, setFocus] = useState<MetricFocus>("all");

  const showSpeed = focus === "all" || focus === "speed";
  const showVram = focus === "all" || focus === "vram";

  const activeHeadline =
    focus === "speed"
      ? data.speedHeadline
      : focus === "vram"
        ? data.vramHeadline
        : data.allHeadline;

  const activeDetail =
    focus === "speed"
      ? data.speedDetail
      : focus === "vram"
        ? data.vramDetail
        : data.allDetail;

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
            className="inline-flex shrink-0 self-start rounded-xl border border-[#F4F0E8]/15 bg-[#151D30] p-1"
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

        {/* Synchronized Giant KPI + Animated ScaleX Bars + Personal Contribution */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            {/* Synchronized Big Hero Metric Readout */}
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#B5B1A7]">
                {data.teamBadge}
              </p>
              <p
                key={focus}
                className="slice-layer-1 font-display text-3xl font-bold tracking-tight text-[#FFB45B] sm:text-5xl"
              >
                {activeHeadline}
              </p>
              <p className="max-w-xl text-sm leading-relaxed text-[#E3DFD6]">{activeDetail}</p>
            </div>

            {/* ScaleX GPU-Animated Baseline Comparison Bars */}
            <div className="space-y-4 rounded-2xl border border-[#F4F0E8]/12 bg-[#151D30] p-5">
              {showSpeed && (
                <div className="space-y-2.5 border-b border-[#F4F0E8]/10 pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F4F0E8]">
                      {data.speedLabel}
                    </span>
                    <span className="font-display text-2xl font-bold text-[#FFB45B]">
                      {data.speedValue}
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
                          className="bar-scale h-full w-full rounded-full bg-[#F4F0E8]/25"
                          style={{ transform: entered ? "scaleX(1)" : "scaleX(0)" }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between font-medium text-[#F4F0E8]">
                        <span>Team Toak (QLoRA)</span>
                        <span className="font-mono text-[#FFB45B]">{data.speedAfter}</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#0D1321]">
                        <div
                          className="bar-scale h-full w-full rounded-full bg-[#FFB45B]"
                          style={{
                            transform: entered
                              ? `scaleX(${focus === "speed" ? 0.58 : 0.58})`
                              : "scaleX(0)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {showVram && (
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F4F0E8]">
                      {data.vramLabel}
                    </span>
                    <span className="font-display text-2xl font-bold text-emerald-400">
                      {data.vramValue}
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
                          className="bar-scale h-full w-full rounded-full bg-[#F4F0E8]/25"
                          style={{ transform: entered ? "scaleX(1)" : "scaleX(0)" }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between font-medium text-[#F4F0E8]">
                        <span>Team Toak (~1 GB)</span>
                        <span className="font-mono text-emerald-400">{data.vramAfter}</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#0D1321]">
                        <div
                          className="bar-scale h-full w-full rounded-full bg-emerald-400"
                          style={{
                            transform: entered ? "scaleX(0.073)" : "scaleX(0)",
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

          {/* Dedicated Personal Role Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#FFB45B]/35 bg-[#151D30] p-6 shadow-xl lg:col-span-5">
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                {data.myRoleTitle}
              </p>
              <p className="text-sm leading-relaxed text-[#F4F0E8] sm:text-base">
                {data.myRoleBody}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-[#F4F0E8]/10 pt-4">
              {data.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#F4F0E8]/14 bg-[#0D1321] px-2.5 py-1 font-mono text-[11px] text-[#E3DFD6]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
