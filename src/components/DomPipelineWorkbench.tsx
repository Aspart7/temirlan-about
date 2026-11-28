"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { LocaleContent, PinStepItem } from "@/data/profile";
import { useInViewOnce } from "@/hooks/useMotionGuards";

interface DomPipelineWorkbenchProps {
  demo: LocaleContent["funnelDemo"];
}

export function DomPipelineWorkbench({ demo }: DomPipelineWorkbenchProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const entered = useInViewOnce(sectionRef);
  const [pinStep, setPinStep] = useState<PinStepItem["id"]>("element");

  const activeStepData =
    demo.pinSteps.find((step) => step.id === pinStep) ?? demo.pinSteps[0];

  if (!activeStepData) {
    return null;
  }

  return (
    <section
      id="dom-mapping"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#101625]/12 bg-[#F4F0E8] text-[#101625]"
    >
      <div
        aria-hidden="true"
        className="bg-coord-grid-light pointer-events-none absolute inset-0 opacity-85"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-[#101625]/12 pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-1.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9A5200]">
              {demo.zeroAuthTag}
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#101625] sm:text-4xl">
              {demo.pinStepsHeading}
            </h2>
            <p className="text-sm text-[#4B5264] sm:text-base">{demo.pinStepsSubheading}</p>
          </div>

          <div
            className="inline-flex shrink-0 self-start rounded-xl border border-[#101625]/15 bg-white p-1 shadow-sm"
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
                  className={`ui-transition inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold sm:text-sm ${
                    active
                      ? "bg-[#101625] text-[#FFB45B] shadow-sm"
                      : "text-[#4B5264] hover:bg-[#FAF6EE] hover:text-[#101625]"
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-80">{step.stepNumber}</span>
                  <span>{step.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Workbench: Step Copy (Left) + Animated Capture Canvas (Right) */}
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="inline-flex items-center rounded-lg border border-[#101625]/15 bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#9A5200]">
              {activeStepData.codeRef}
            </div>

            <h3 className="font-display text-xl font-bold text-[#101625] sm:text-2xl">
              {activeStepData.title}
            </h3>

            <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
              {activeStepData.description}
            </p>

            <div className="rounded-2xl border border-[#101625]/15 bg-white p-4 shadow-sm">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                {activeStepData.calloutTitle}
              </span>
              <span className="mt-1 block font-mono text-sm font-bold text-[#101625]">
                {activeStepData.calloutValue}
              </span>
            </div>
          </div>

          <div
            className={`lg:col-span-7 ${
              entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            } transition-all duration-500`}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#101625]/20 bg-white shadow-xl">
              <Image
                src="/demos/ledgerlane.svg"
                alt="FunnelLens 1280x800 frame showing DOM anchor and percentage coordinates"
                width={1280}
                height={800}
                className="h-full w-full object-cover"
              />

              {/* Percentage Coordinate Grid visible prominently in step 2 */}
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

              {/* Highlight Box Moving & Morphing With Each Step */}
              <div
                style={{ left: "6.25%", top: "45.5%", width: "28%", height: "6%" }}
                className={`ui-transition pointer-events-none absolute rounded-md ${
                  pinStep === "element"
                    ? "scale-[1.03] border-2 border-emerald-600 bg-emerald-500/15 ring-4 ring-emerald-500/20"
                    : pinStep === "coords"
                      ? "border-2 border-dashed border-rose-600 bg-rose-500/15"
                      : "border-2 border-amber-500 bg-amber-400/15"
                }`}
              />

              {/* STEP 2: Axis ruler guides */}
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

              {/* STEP 3: Active Pin Marker & Connector */}
              <div
                style={{ left: "12.25%", top: "45.5%" }}
                className={`ui-transition pointer-events-none absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFB45B] font-mono text-xs font-extrabold text-[#101625] shadow-lg ring-4 ring-[#101625]/20 ${
                  pinStep === "pin" ? "scale-100 opacity-100" : "scale-50 opacity-0"
                }`}
              >
                2
              </div>

              {/* Dynamic Telemetry Strip Bottom */}
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F4F0E8]/20 bg-[#101625]/95 px-3.5 py-2 font-mono text-[11px] text-[#F4F0E8] shadow-lg backdrop-blur-sm">
                <span className="text-[#FFB45B]">{activeStepData.codeRef}</span>
                <span>{activeStepData.calloutValue}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
