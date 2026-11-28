"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, ShieldAlert, ShieldCheck, Terminal } from "lucide-react";
import type { LocaleContent } from "@/data/profile";
import { useInViewOnce } from "@/hooks/useMotionGuards";

interface SecurityAuditorScreenProps {
  data: LocaleContent["securityAuditor"];
}

export function SecurityAuditorScreen({ data }: SecurityAuditorScreenProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const entered = useInViewOnce(sectionRef);
  const [target, setTarget] = useState<"vulnerable" | "hardened">("vulnerable");
  const [selectedId, setSelectedId] = useState<string>("CORS-POLICY");

  const activeRows = target === "vulnerable" ? data.vulnerableFindings : data.hardenedChecks;
  const selectedRow = activeRows.find((r) => r.id === selectedId) ?? activeRows[0];

  const handleSwitchTarget = (next: "vulnerable" | "hardened") => {
    setTarget(next);
    const nextRows = next === "vulnerable" ? data.vulnerableFindings : data.hardenedChecks;
    if (nextRows[0]) {
      setSelectedId(nextRows[0].id);
    }
  };

  return (
    <section
      id="security-auditor"
      ref={sectionRef}
      className="border-b border-[#F4F0E8]/10 bg-[#121A2D]"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-[#F4F0E8]/10 pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{data.eyebrow}</span>
            </p>
            <h2 className="font-display text-2xl font-bold text-[#F4F0E8] sm:text-3xl">
              {data.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#B5B1A7]">{data.summary}</p>
          </div>

          <a
            href="https://github.com/Aspart7/web-security-auditor"
            target="_blank"
            rel="noopener noreferrer"
            className="ui-transition inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#FFB45B]/35 bg-[#0D1321] px-4 py-2 font-mono text-xs font-semibold text-[#FFB45B] hover:-translate-y-0.5 hover:bg-[#FFB45B]/10"
          >
            <span>{data.repoLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Interactive Report Working Screen: Selectable Audit Rows (Left) + Recommendation Inspector (Right) */}
        <div
          className={`mt-7 overflow-hidden rounded-2xl border border-[#F4F0E8]/18 bg-[#090E19] shadow-2xl transition-all duration-500 ${
            entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {/* Top Terminal Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F0E8]/12 bg-[#0F1626] px-4 py-3">
            <div className="flex items-center gap-2.5 font-mono text-xs">
              <Terminal className="h-4 w-4 text-[#FFB45B]" />
              <span className="text-[#F4F0E8]">
                $ py web_auditor.py http://127.0.0.1:8080/{target}
              </span>
            </div>

            <div
              className="inline-flex rounded-xl border border-[#F4F0E8]/15 bg-[#151D30] p-1"
              role="tablist"
              aria-label={data.title}
            >
              <button
                type="button"
                role="tab"
                aria-selected={target === "vulnerable"}
                onClick={() => handleSwitchTarget("vulnerable")}
                className={`ui-transition min-h-[34px] rounded-lg px-3 py-1 font-mono text-xs font-semibold ${
                  target === "vulnerable"
                    ? "bg-rose-500/25 text-rose-300"
                    : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                }`}
              >
                {data.tabVulnerable} (0/100 · F)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={target === "hardened"}
                onClick={() => handleSwitchTarget("hardened")}
                className={`ui-transition min-h-[34px] rounded-lg px-3 py-1 font-mono text-xs font-semibold ${
                  target === "hardened"
                    ? "bg-emerald-500/25 text-emerald-300"
                    : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                }`}
              >
                {data.tabHardened} (96/100 · A+)
              </button>
            </div>
          </div>

          {/* Score Banner */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F0E8]/10 px-4 py-2 font-mono text-[11px]">
            <span className={target === "vulnerable" ? "text-rose-400" : "text-emerald-400"}>
              {target === "vulnerable" ? data.scoreVulnerable : data.scoreHardened}
            </span>
            <span className="text-[#B5B1A7]">
              {target === "vulnerable" ? data.vulnerableCaption : data.hardenedCaption}
            </span>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Clickable Rows List */}
            <div className="divide-y divide-[#F4F0E8]/10 border-b border-[#F4F0E8]/10 lg:col-span-6 lg:border-b-0 lg:border-r">
              <div className="px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-[#B5B1A7]">
                {data.selectRowHint}
              </div>
              {activeRows.map((row) => {
                const active = selectedRow?.id === row.id;
                const badgeCls =
                  row.status === "PASS"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : row.severity === "Critical"
                      ? "bg-rose-500/20 text-rose-300"
                      : row.severity === "High"
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-sky-500/15 text-sky-300";

                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => setSelectedId(row.id)}
                    aria-pressed={active}
                    className={`ui-transition flex min-h-[54px] w-full items-center justify-between gap-3 border-l-4 px-4 py-3 text-left ${
                      active
                        ? "border-l-[#FFB45B] bg-[#162038] text-[#F4F0E8]"
                        : "border-l-transparent text-[#D8D3C9] hover:bg-[#10182B]"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate font-mono text-xs font-bold text-[#FFB45B]">
                        [{row.id}]
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#F4F0E8]">{row.title}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-bold ${badgeCls}`}
                    >
                      {row.status === "PASS" ? "PASS" : row.severity}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Inspector Panel for Highlighted Row */}
            {selectedRow && (
              <div key={selectedRow.id} className="slice-layer-1 space-y-4 p-5 lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#FFB45B]">
                    {selectedRow.status === "PASS" ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <ShieldAlert className="h-4 w-4 text-[#FFB45B]" />
                    )}
                    <span>{selectedRow.id}</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#B5B1A7]">
                    {data.owaspLabel}: {selectedRow.owaspRef}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#B5B1A7]">
                    {data.evidenceLabel}
                  </p>
                  <p className="mt-1 rounded-xl border border-[#F4F0E8]/10 bg-[#0F1626] p-3 font-mono text-xs leading-relaxed text-[#E3DFD6]">
                    {selectedRow.evidence}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFB45B]">
                    {data.remediationLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#F4F0E8]">
                    {selectedRow.remediation}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#B5B1A7]">
                    {data.fixHeaderLabel}
                  </p>
                  <pre className="mt-1 whitespace-pre-wrap break-words rounded-xl border border-emerald-500/30 bg-[#0D1C19] p-3 font-mono text-xs text-emerald-300">
                    {selectedRow.fixHeader}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
