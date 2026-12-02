"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, ShieldAlert, ShieldCheck, Terminal } from "lucide-react";
import {
  buildLiveSelfAuditUrl,
  LIVE_PROOF_LABELS,
  type Locale,
  type LocaleContent,
} from "@/data/profile";
import { useInViewOnce, usePrefersReducedMotion } from "@/hooks/useMotionGuards";
import { MOTION_DURATIONS } from "@/lib/motion/tokens";

interface SecurityAuditorScreenProps {
  data: LocaleContent["securityAuditor"];
  locale: Locale;
}

const RESOLVED_ON_HARDENED = new Set(["CORS-POLICY", "HDR-CSP", "COOKIE-1-HTTPONLY"]);

export function SecurityAuditorScreen({ data, locale }: SecurityAuditorScreenProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const entered = useInViewOnce(sectionRef);
  const reducedMotion = usePrefersReducedMotion();

  const [target, setTarget] = useState<"vulnerable" | "hardened">("vulnerable");
  const [selectedId, setSelectedId] = useState<string>("CORS-POLICY");
  const [typedCmd, setTypedCmd] = useState<string>(
    '$ curl -sX POST pre-release-auditor.vercel.app/api/audit/url -d \'{"url":"phishingbox.com"}\''
  );
  const [gaugeScore, setGaugeScore] = useState<number>(0);
  const prevScoreRef = useRef<number>(0);

  const fullCmd =
    target === "hardened"
      ? '$ curl -sX POST pre-release-auditor.vercel.app/api/audit/url -d \'{"url":"temirlan-about.vercel.app"}\''
      : '$ curl -sX POST pre-release-auditor.vercel.app/api/audit/url -d \'{"url":"phishingbox.com"}\'';
  const targetScore = target === "hardened" ? 100 : 0;

  // Auto-typing CLI command (<= 900ms, instant when reduced-motion is enabled)
  useEffect(() => {
    if (!entered) return;
    if (reducedMotion) {
      setTypedCmd(fullCmd);
      return;
    }

    let idx = 8;
    setTypedCmd(fullCmd.slice(0, idx));
    const stepMs = Math.max(12, Math.floor(720 / Math.max(1, fullCmd.length - idx)));

    const id = window.setInterval(() => {
      idx += 2;
      if (idx >= fullCmd.length) {
        setTypedCmd(fullCmd);
        window.clearInterval(id);
      } else {
        setTypedCmd(fullCmd.slice(0, idx));
      }
    }, stepMs);

    return () => window.clearInterval(id);
  }, [entered, fullCmd, reducedMotion]);

  // Smooth SVG score gauge sweep from previous score to targetScore (instant when reduced-motion)
  useEffect(() => {
    if (reducedMotion) {
      prevScoreRef.current = targetScore;
      setGaugeScore(targetScore);
      return;
    }

    const startVal = prevScoreRef.current;
    if (startVal === targetScore) {
      setGaugeScore(targetScore);
      return;
    }

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / MOTION_DURATIONS.lg);
      const ease = 1 - Math.pow(1 - t, 3);
      const current = Math.round(startVal + (targetScore - startVal) * ease);
      prevScoreRef.current = current;
      setGaugeScore(current);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        prevScoreRef.current = targetScore;
        setGaugeScore(targetScore);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion, targetScore]);

  const activeRows = target === "vulnerable" ? data.vulnerableFindings : data.hardenedChecks;
  const selectedRow = activeRows.find((r) => r.id === selectedId) ?? activeRows[0];

  const handleSwitchTarget = (next: "vulnerable" | "hardened") => {
    setTarget(next);
    const nextRows = next === "vulnerable" ? data.vulnerableFindings : data.hardenedChecks;
    if (nextRows[0]) {
      setSelectedId(nextRows[0].id);
    }
  };

  // SVG gauge geometry
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (gaugeScore / 100) * circumference;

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

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
            <a
              href={buildLiveSelfAuditUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="security-live-scan-cta"
              className="ui-transition inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl bg-[#FFB45B] px-4 py-2 font-mono text-xs font-bold text-[#101625] shadow-md hover:-translate-y-0.5 hover:bg-[#ffc37a]"
            >
              <span>{LIVE_PROOF_LABELS[locale].liveSecurityBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/Aspart7/web-security-auditor"
              target="_blank"
              rel="noopener noreferrer"
              className="ui-transition inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl border border-[#FFB45B]/35 bg-[#0D1321] px-4 py-2 font-mono text-xs font-semibold text-[#FFB45B] hover:-translate-y-0.5 hover:bg-[#FFB45B]/10"
            >
              <span>{data.repoLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="relative mt-7 overflow-hidden rounded-2xl border border-[#F4F0E8]/18 bg-[#090E19] shadow-2xl">
          {/* Subtle animated scanner sweep line across terminal bar */}
          {!reducedMotion && entered && (
            <div
              aria-hidden="true"
              className="terminal-scan-beam pointer-events-none absolute top-0 z-10 h-[2px] w-40 bg-gradient-to-r from-transparent via-[#FFB45B] to-transparent"
            />
          )}

          {/* Top Terminal Bar + Target Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F0E8]/12 bg-[#0F1626] px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5 font-mono text-xs">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  target === "hardened"
                    ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                    : "amber-pin-pulse bg-[#FFB45B]"
                }`}
              />
              <Terminal className="h-4 w-4 shrink-0 text-[#FFB45B]" />
              <span data-testid="auditor-cli-command" className="break-all text-[#F4F0E8] sm:break-normal">
                {typedCmd}
              </span>
            </div>

            <div
              className="inline-flex max-w-full flex-wrap rounded-xl border border-[#F4F0E8]/15 bg-[#151D30] p-1"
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
                {data.tabHardened} (100/100 · A+)
              </button>
            </div>
          </div>

          {/* Score Gauge Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F0E8]/10 bg-[#0C1220] px-4 py-3">
            <div className="flex items-center gap-3.5">
              <div className="relative flex h-16 w-16 items-center justify-center">
                <svg
                  className={`h-16 w-16 -rotate-90 transition-all duration-500 ${
                    target === "hardened"
                      ? "drop-shadow-[0_0_12px_rgba(52,211,153,0.45)]"
                      : "drop-shadow-[0_0_8px_rgba(251,113,133,0.3)]"
                  }`}
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r={radius + 4}
                    fill="none"
                    stroke="rgba(255, 180, 91, 0.14)"
                    strokeDasharray="3 5"
                    strokeWidth="1"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    fill="none"
                    stroke="rgba(244, 240, 232, 0.12)"
                    strokeWidth="5"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    fill="none"
                    stroke={target === "hardened" ? "#34D399" : "#FB7185"}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                    style={{ transition: "stroke 300ms ease" }}
                  />
                </svg>
                <span
                  data-testid="auditor-gauge-score"
                  className={`absolute font-mono text-sm font-bold tabular-nums ${
                    target === "hardened" ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  {gaugeScore}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span
                    data-testid="auditor-gauge-grade"
                    className={`rounded-md px-2 py-0.5 font-mono text-xs font-extrabold ${
                      target === "hardened"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-rose-500/20 text-rose-300"
                    }`}
                  >
                    Grade {target === "hardened" ? "A+" : "F"}
                  </span>
                  <span className="font-mono text-xs text-[#F4F0E8]">
                    {target === "vulnerable" ? data.scoreVulnerable : data.scoreHardened}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#B5B1A7]">
                  {target === "vulnerable" ? data.vulnerableCaption : data.hardenedCaption}
                </p>
              </div>
            </div>

            {/* Three Hardened Resolution Chips Crossing Out Resolved Checks When Switched to /hardened */}
            <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
              {Array.from(RESOLVED_ON_HARDENED).map((ruleId) => {
                const resolved = target === "hardened";
                return (
                  <span
                    key={ruleId}
                    className={`ui-transition rounded-md border px-2 py-1 ${
                      resolved
                        ? "border-emerald-500/35 bg-emerald-500/15 text-emerald-300 line-through"
                        : "border-rose-500/35 bg-rose-500/15 text-rose-300"
                    }`}
                  >
                    {ruleId}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Rows List (Always Visible on Mobile & Desktop) */}
            <div className="min-w-0 divide-y divide-[#F4F0E8]/10 border-b border-[#F4F0E8]/10 lg:col-span-6 lg:border-b-0 lg:border-r">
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
                    key={`${target}-${row.id}`}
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
