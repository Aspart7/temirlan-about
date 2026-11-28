"use client";

import { useState } from "react";
import { Cpu } from "lucide-react";
import type { LocaleContent } from "@/data/profile";

interface DecentrathonChartProps {
  data: LocaleContent["decentrathon"];
}

type MetricFocus = "all" | "speed" | "vram";

export function DecentrathonChart({ data }: DecentrathonChartProps) {
  const [focus, setFocus] = useState<MetricFocus>("all");

  const showSpeed = focus === "all" || focus === "speed";
  const showVram = focus === "all" || focus === "vram";

  return (
    <section
      id="decentrathon"
      className="rounded-3xl border border-[#F4F0E8]/14 bg-[#161E31] p-5 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
          <Cpu className="h-3.5 w-3.5" />
          <span>{data.eyebrow}</span>
        </span>
        <span className="self-start rounded-lg border border-[#F4F0E8]/15 bg-[#101625] px-2.5 py-1 font-mono text-xs text-[#B5B1A7]">
          {data.period}
        </span>
      </div>

      <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F0E8] sm:text-3xl">
        {data.title}
      </h2>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Visual Comparison Chart with Explicit Baseline */}
        <div className="space-y-4 rounded-2xl border border-[#F4F0E8]/12 bg-[#101625] p-5 lg:col-span-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B5B1A7]">
                {data.teamBadge}
              </p>
              <p className="mt-0.5 text-xs text-[#E3DFD6]">{data.baselineTitle}</p>
            </div>

            <div
              className="inline-flex shrink-0 self-start rounded-xl border border-[#F4F0E8]/15 bg-[#161E31] p-1"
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
                  className={`ui-transition min-h-[34px] rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    focus === tab.id
                      ? "bg-[#FFB45B] text-[#101625]"
                      : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-1">
            {showSpeed && (
              <div className="space-y-2 rounded-xl border border-[#F4F0E8]/10 bg-[#161E31]/70 p-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F4F0E8]">
                    {data.speedLabel}
                  </span>
                  <span className="font-display text-xl font-bold text-[#FFB45B]">
                    {data.speedValue}
                  </span>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div>
                    <div className="mb-1 flex justify-between text-[#B5B1A7]">
                      <span>{data.speedBaseline}</span>
                      <span className="font-mono">100%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#101625]">
                      <div className="h-full w-full rounded-full bg-[#F4F0E8]/25" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between font-medium text-[#F4F0E8]">
                      <span>Team Toak (QLoRA)</span>
                      <span className="font-mono text-[#FFB45B]">{data.speedAfter}</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#101625]">
                      <div
                        className="ui-transition h-full rounded-full bg-[#FFB45B]"
                        style={{ width: "58%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {showVram && (
              <div className="space-y-2 rounded-xl border border-[#F4F0E8]/10 bg-[#161E31]/70 p-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F4F0E8]">
                    {data.vramLabel}
                  </span>
                  <span className="font-display text-xl font-bold text-[#FFB45B]">
                    {data.vramValue}
                  </span>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div>
                    <div className="mb-1 flex justify-between text-[#B5B1A7]">
                      <span>{data.vramBaseline}</span>
                      <span className="font-mono">100%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#101625]">
                      <div className="h-full w-full rounded-full bg-[#F4F0E8]/25" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between font-medium text-[#F4F0E8]">
                      <span>Team Toak (~1 GB)</span>
                      <span className="font-mono text-[#FFB45B]">{data.vramAfter}</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#101625]">
                      <div
                        className="ui-transition h-full rounded-full bg-emerald-400"
                        style={{ width: "7.3%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <p className="font-mono text-[11px] text-[#B5B1A7]">{data.baselineNote}</p>
        </div>

        {/* My Direct Personal Role Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#FFB45B]/35 bg-[#101625] p-5 lg:col-span-5">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
              {data.myRoleTitle}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F4F0E8]">
              {data.myRoleBody}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {data.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#F4F0E8]/12 bg-[#161E31] px-2.5 py-1 font-mono text-[11px] text-[#B5B1A7]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
