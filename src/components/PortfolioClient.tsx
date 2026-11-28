"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Copy,
  Github,
  Mail,
  MapPin,
  Search,
  Send,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  LOCALES,
  PROFILE_CONTENT,
  type Locale,
  type ViewMode,
} from "@/data/profile";
import { CommandPalette } from "@/components/CommandPalette";
import { DecentrathonChart } from "@/components/DecentrathonChart";
import { FunnelLensFormDemo } from "@/components/FunnelLensFormDemo";
import { RecruiterBriefView } from "@/components/RecruiterBriefView";

interface PortfolioClientProps {
  initialLocale: Locale;
  initialView: ViewMode;
}

function readUrlState(): { locale: Locale; view: ViewMode } {
  const params = new URLSearchParams(window.location.search);
  const rawLang = params.get("lang");
  const rawView = params.get("view");
  const locale: Locale =
    rawLang === "en" || rawLang === "kk" || rawLang === "zh" || rawLang === "ru"
      ? rawLang
      : "ru";
  const view: ViewMode =
    rawView === "brief" || rawView === "hr" ? "brief" : "portfolio";
  return { locale, view };
}

export function PortfolioClient({ initialLocale, initialView }: PortfolioClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [view, setView] = useState<ViewMode>(initialView);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [securityTab, setSecurityTab] = useState<"vulnerable" | "hardened">("vulnerable");

  const content = PROFILE_CONTENT[locale];
  const isBrief = view === "brief";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.body.dataset.view = view;
  }, [locale, view]);

  useEffect(() => {
    const onPopState = () => {
      const next = readUrlState();
      setLocale(next.locale);
      setView(next.view);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const syncUrlState = useCallback((nextLocale: Locale, nextView: ViewMode) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLocale);
    if (nextView === "brief") {
      url.searchParams.set("view", "brief");
    } else {
      url.searchParams.delete("view");
    }
    window.history.pushState({ locale: nextLocale, view: nextView }, "", url.toString());
  }, []);

  const handleSelectLocale = useCallback(
    (nextLocale: Locale) => {
      setLocale(nextLocale);
      syncUrlState(nextLocale, view);
    },
    [syncUrlState, view]
  );

  const handleSelectView = useCallback(
    (nextView: ViewMode, sectionId?: string) => {
      setView(nextView);
      syncUrlState(locale, nextView);
      window.setTimeout(() => {
        if (sectionId) {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 45);
    },
    [locale, syncUrlState]
  );

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  }, []);

  const copyEmail = useCallback(() => {
    void navigator.clipboard?.writeText("tamerlanrakhim135@gmail.com");
    showToast(content.hero.copiedEmail);
  }, [content.hero.copiedEmail, showToast]);

  const copyBriefLink = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", locale);
    url.searchParams.set("view", "brief");
    void navigator.clipboard?.writeText(url.toString());
    showToast(content.brief.copiedLink);
  }, [content.brief.copiedLink, locale, showToast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      className={`print-root min-h-screen transition-colors duration-200 ${
        isBrief
          ? "bg-[#FAF6EE] text-[#141824]"
          : "bg-[#101625] bg-editorial-depth text-[#F4F0E8]"
      }`}
    >
      {/* Single Sticky Navigation Row */}
      <header
        className={`print-hide sticky top-0 z-40 h-14 border-b backdrop-blur-md ${
          isBrief
            ? "border-[#141824]/12 bg-[#FAF6EE]/95"
            : "border-[#F4F0E8]/10 bg-[#101625]/92"
        }`}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
          {/* Left: Monogram */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`flex shrink-0 items-center gap-2 font-mono text-sm font-semibold ${
              isBrief ? "text-[#141824]" : "text-[#F4F0E8]"
            }`}
          >
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold ${
                isBrief
                  ? "border-[#FFB45B] bg-[#FFB45B] text-[#141824]"
                  : "border-[#FFB45B]/50 bg-[#161E31] text-[#FFB45B]"
              }`}
            >
              TR
            </span>
            <span className="hidden md:inline">temirlan.dev</span>
          </a>

          {/* Desktop Section Anchors */}
          <nav
            className={`hidden items-center gap-5 text-xs font-medium xl:flex ${
              isBrief ? "text-[#4B5264]" : "text-[#B5B1A7]"
            }`}
          >
            {isBrief ? (
              <>
                <a href="#brief-projects" className="hover:text-[#9A5200]">
                  {content.nav.briefKeyProjects}
                </a>
                <a href="#brief-experience" className="hover:text-[#9A5200]">
                  {content.nav.briefExperience}
                </a>
                <a href="#brief-skills" className="hover:text-[#9A5200]">
                  {content.nav.briefSkills}
                </a>
                <a href="#brief-education" className="hover:text-[#9A5200]">
                  {content.nav.briefEducation}
                </a>
              </>
            ) : (
              <>
                <a href="#funnellens-demo" className="hover:text-[#FFB45B]">
                  {content.nav.funnellens}
                </a>
                <a href="#decentrathon" className="hover:text-[#FFB45B]">
                  {content.nav.decentrathon}
                </a>
                <a href="#security-auditor" className="hover:text-[#FFB45B]">
                  {content.nav.security}
                </a>
                <a href="#timeline" className="hover:text-[#FFB45B]">
                  {content.nav.timeline}
                </a>
              </>
            )}
          </nav>

          {/* Right Controls: Mode Switcher + Language Selector + Search (Ctrl+K) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Prominent Portfolio / Recruiter Mode Switch */}
            <div
              className={`flex items-center rounded-xl border p-0.5 ${
                isBrief
                  ? "border-[#141824]/15 bg-white"
                  : "border-[#F4F0E8]/15 bg-[#161E31]"
              }`}
              role="group"
              aria-label={content.modeSwitch.ariaLabel}
            >
              <button
                type="button"
                onClick={() => handleSelectView("portfolio")}
                aria-pressed={view === "portfolio"}
                className={`ui-transition min-h-[34px] rounded-lg px-2 py-1 text-[11px] font-semibold sm:px-2.5 sm:text-xs ${
                  view === "portfolio"
                    ? "bg-[#FFB45B] text-[#101625] shadow-sm"
                    : isBrief
                      ? "text-[#4B5264] hover:text-[#141824]"
                      : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                }`}
              >
                <span className="sm:hidden">{content.modeSwitch.portfolioShort}</span>
                <span className="hidden sm:inline">{content.modeSwitch.portfolioLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectView("brief")}
                aria-pressed={view === "brief"}
                className={`ui-transition min-h-[34px] rounded-lg px-2 py-1 text-[11px] font-semibold sm:px-2.5 sm:text-xs ${
                  view === "brief"
                    ? "bg-[#FFB45B] text-[#141824] shadow-sm"
                    : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                }`}
              >
                <span className="sm:hidden">{content.modeSwitch.briefShort}</span>
                <span className="hidden sm:inline">{content.modeSwitch.briefLabel}</span>
              </button>
            </div>

            {/* 4-Language Switcher */}
            <div
              className={`flex items-center rounded-xl border p-0.5 ${
                isBrief
                  ? "border-[#141824]/15 bg-white"
                  : "border-[#F4F0E8]/15 bg-[#161E31]"
              }`}
              role="group"
              aria-label="Language switcher"
            >
              {LOCALES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleSelectLocale(item.code)}
                  aria-pressed={locale === item.code}
                  className={`ui-transition min-h-[34px] min-w-[28px] rounded-lg px-1.5 py-1 font-mono text-[10px] font-bold sm:min-w-[32px] sm:px-2 sm:text-[11px] ${
                    locale === item.code
                      ? isBrief
                        ? "bg-[#141824] text-[#FAF6EE]"
                        : "bg-[#FFB45B] text-[#101625]"
                      : isBrief
                        ? "text-[#4B5264] hover:text-[#141824]"
                        : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Search / Ctrl+K Button Visible on Both Mobile and Desktop */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label={content.nav.cmdHint}
              className={`ui-transition inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold ${
                isBrief
                  ? "border-[#141824]/15 bg-white text-[#141824] hover:border-[#9A5200]"
                  : "border-[#F4F0E8]/15 bg-[#161E31] text-[#F4F0E8] hover:border-[#FFB45B]/50"
              }`}
            >
              <Search className={`h-3.5 w-3.5 ${isBrief ? "text-[#9A5200]" : "text-[#FFB45B]"}`} />
              <span className="hidden md:inline">{content.nav.cmdHint}</span>
              <kbd
                className={`hidden rounded px-1.5 py-0.5 font-mono text-[10px] lg:inline ${
                  isBrief ? "bg-[#FAF6EE] text-[#4B5264]" : "bg-[#101625] text-[#B5B1A7]"
                }`}
              >
                Ctrl+K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content By Active View */}
      <main id="top">
        {isBrief ? (
          <RecruiterBriefView
            content={content}
            locale={locale}
            onSwitchToPortfolio={(sectionId) => handleSelectView("portfolio", sectionId)}
            onCopyBriefLink={copyBriefLink}
          />
        ) : (
          <div className="mx-auto max-w-6xl space-y-12 px-4 py-6 sm:space-y-14 sm:px-6 sm:py-8">
            {/* Dark Expressive Hero + Layer Depth */}
            <section className="relative grid grid-cols-1 gap-6 rounded-3xl border border-[#F4F0E8]/10 bg-[#101625]/70 p-4 sm:grid-cols-12 sm:items-center sm:p-6 lg:gap-10 lg:p-8">
              <div
                aria-hidden="true"
                className="bg-coord-grid pointer-events-none absolute inset-0 rounded-3xl opacity-55"
              />
              <div className="relative z-10 order-2 space-y-4 sm:order-1 sm:col-span-8 lg:col-span-9">
                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                    {content.hero.eyebrow}
                  </p>
                  <h1 className="font-display text-3xl font-bold tracking-tight text-[#F4F0E8] sm:text-5xl lg:text-[54px] lg:leading-[1.05]">
                    {content.hero.name}
                  </h1>
                  <p className="max-w-2xl text-base leading-relaxed text-[#E3DFD6] sm:text-lg">
                    {content.hero.intro}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#funnellens-demo"
                    className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFB45B] px-5 py-2.5 text-sm font-bold text-[#101625] shadow-md hover:bg-[#ffc37a]"
                  >
                    <span>{content.hero.ctaPrimary}</span>
                    <ArrowDown className="h-4 w-4" />
                  </a>

                  <a
                    href="https://t.me/yobxes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F4F0E8]/20 bg-[#161E31] px-4 py-2.5 text-sm font-semibold text-[#F4F0E8] hover:border-[#FFB45B]/50 hover:bg-[#1C263D]"
                  >
                    <Send className="h-4 w-4 text-[#FFB45B]" />
                    <span>{content.hero.ctaTelegram}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleSelectView("brief")}
                    className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FFB45B]/35 bg-[#161E31]/80 px-4 py-2.5 text-sm font-semibold text-[#FFB45B] hover:bg-[#FFB45B]/10"
                  >
                    <Briefcase className="h-4 w-4" />
                    <span>{content.hero.ctaBrief}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-[#B5B1A7]">
                  <a
                    href="https://github.com/Aspart7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono hover:text-[#FFB45B]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>{content.hero.ctaGithub}</span>
                  </a>
                  <span className="text-[#F4F0E8]/20">·</span>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 font-mono hover:text-[#FFB45B]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{content.hero.ctaCopyEmail}</span>
                    <Copy className="h-3 w-3 opacity-70" />
                  </button>
                  <span className="hidden text-[#F4F0E8]/20 sm:inline">·</span>
                  <span className="hidden items-center gap-1 sm:inline-flex">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{content.hero.location}</span>
                  </span>
                </div>
              </div>

              <div className="relative z-10 order-1 flex items-center gap-4 sm:order-2 sm:col-span-4 sm:justify-end lg:col-span-3">
                <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-2xl border border-[#FFB45B]/35 bg-[#161E31] shadow-xl sm:w-36 md:w-40 lg:w-48">
                  <Image
                    src="/avatar.jpg"
                    alt="Temirlan Rakhym portrait"
                    width={410}
                    height={512}
                    className="h-full w-full object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </section>

            {/* Primary Interactive Graphic + 3-Step DOM Breakdown */}
            <FunnelLensFormDemo demo={content.funnelDemo} locale={locale} />

            {/* Decentrathon 6.0 Baseline Visual Comparison */}
            <DecentrathonChart data={content.decentrathon} />

            {/* Web Security Headers Auditor — Real Report Toggle */}
            <section
              id="security-auditor"
              className="rounded-3xl border border-[#F4F0E8]/14 bg-[#161E31] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-xl space-y-2.5">
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{content.securityAuditor.eyebrow}</span>
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#F4F0E8]">
                    {content.securityAuditor.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#B5B1A7]">
                    {content.securityAuditor.summary}
                  </p>
                  <a
                    href="https://github.com/Aspart7/web-security-auditor"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 pt-1 font-mono text-xs font-semibold text-[#FFB45B] hover:underline"
                  >
                    <span>{content.securityAuditor.repoLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Live /vulnerable vs /hardened CLI Output */}
                <div className="w-full overflow-hidden rounded-2xl border border-[#F4F0E8]/15 bg-[#0B0F1A] font-mono text-[11px] lg:max-w-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F0E8]/10 bg-[#101625] px-4 py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[#B5B1A7]">
                      <Terminal className="h-3.5 w-3.5 text-[#FFB45B]" />
                      <span>web_auditor.py</span>
                    </span>

                    <div className="inline-flex rounded-lg border border-[#F4F0E8]/15 bg-[#161E31] p-0.5" role="tablist">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={securityTab === "vulnerable"}
                        onClick={() => setSecurityTab("vulnerable")}
                        className={`ui-transition rounded-md px-2.5 py-1 text-[10px] font-semibold ${
                          securityTab === "vulnerable"
                            ? "bg-rose-500/20 text-rose-300"
                            : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                        }`}
                      >
                        {content.securityAuditor.tabVulnerable}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={securityTab === "hardened"}
                        onClick={() => setSecurityTab("hardened")}
                        className={`ui-transition rounded-md px-2.5 py-1 text-[10px] font-semibold ${
                          securityTab === "hardened"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                        }`}
                      >
                        {content.securityAuditor.tabHardened}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5 p-4 leading-relaxed text-[#E3DFD6]">
                    <p
                      className={
                        securityTab === "vulnerable" ? "text-rose-400" : "text-emerald-400"
                      }
                    >
                      {securityTab === "vulnerable"
                        ? content.securityAuditor.vulnerableCaption
                        : content.securityAuditor.hardenedCaption}
                    </p>
                    {(securityTab === "vulnerable"
                      ? content.securityAuditor.vulnerableLines
                      : content.securityAuditor.hardenedLines
                    ).map((line, idx) => (
                      <p key={idx} className={idx === 0 ? "text-[#F4F0E8]" : "text-[#B5B1A7]"}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Calm Chronology: Experience, Telegram Audit Archiver & Education */}
            <section
              id="timeline"
              className="rounded-3xl border border-[#F4F0E8]/14 bg-[#161E31] p-6 sm:p-8"
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                {content.timelineSection.eyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#F4F0E8]">
                {content.timelineSection.title}
              </h2>

              <ol className="relative mt-6 space-y-5 border-l border-[#F4F0E8]/15 pl-6">
                {content.timelineSection.items.map((entry) => (
                  <li key={`${entry.period}-${entry.title}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#FFB45B] bg-[#101625]"
                    />
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#101625] px-2 py-0.5 font-mono text-[11px] text-[#FFB45B]">
                          {entry.kindLabel}
                        </span>
                        <h3 className="font-display text-base font-bold text-[#F4F0E8] sm:text-lg">
                          {entry.title}
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-[#B5B1A7]">{entry.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#D8D3C9]">{entry.org}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B5B1A7] sm:text-sm">
                      {entry.summary}
                    </p>
                    {entry.repoUrl && entry.repoLabel && (
                      <a
                        href={entry.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#FFB45B] hover:underline"
                      >
                        <span>{entry.repoLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </li>
                ))}
              </ol>

              {/* Verifiable Certificates */}
              <div className="mt-7 border-t border-[#F4F0E8]/10 pt-6">
                <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-bold text-[#F4F0E8]">
                  <Award className="h-4 w-4 text-[#FFB45B]" />
                  <span>{content.timelineSection.certsTitle}</span>
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {content.timelineSection.certs.map((cert) => (
                    <a
                      key={cert.url}
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ui-transition group flex min-h-[54px] items-center justify-between gap-3 rounded-xl border border-[#F4F0E8]/10 bg-[#101625] p-3.5 hover:border-[#FFB45B]/50"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#F4F0E8] group-hover:text-[#FFB45B] sm:text-sm">
                          {cert.title}
                        </p>
                        <p className="text-[11px] text-[#B5B1A7]">
                          {cert.issuer} · {cert.date}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#FFB45B]">
                        {content.timelineSection.verifyLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            {/* Goals, Living Detail, Languages & Contacts */}
            <section
              id="learning"
              className="grid gap-6 rounded-3xl border border-[#F4F0E8]/14 bg-[#161E31] p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-7">
                <h2 className="font-display text-2xl font-bold text-[#F4F0E8]">
                  {content.goalsAndAbout.goalsTitle}
                </h2>
                <p className="text-sm leading-relaxed text-[#E3DFD6]">
                  {content.goalsAndAbout.whyTeam}
                </p>
                <ul className="space-y-2">
                  {content.goalsAndAbout.goals.map((g) => (
                    <li
                      key={g}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#B5B1A7] sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFB45B]" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-xl border border-[#F4F0E8]/10 bg-[#101625] p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                    {content.goalsAndAbout.livingDetailLabel}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#E3DFD6] sm:text-sm">
                    {content.goalsAndAbout.livingDetailText}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-5 rounded-2xl border border-[#F4F0E8]/10 bg-[#101625] p-5 lg:col-span-5">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B5B1A7]">
                    {content.goalsAndAbout.languagesTitle}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {content.goalsAndAbout.languages.map((lang) => (
                      <li
                        key={lang.name}
                        className="flex items-center justify-between border-b border-[#F4F0E8]/10 pb-2 text-xs last:border-b-0 last:pb-0 sm:text-sm"
                      >
                        <span className="font-semibold text-[#F4F0E8]">{lang.name}</span>
                        <span className="font-mono text-xs text-[#B5B1A7]">{lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-[#F4F0E8]/10 pt-4">
                  <div>
                    <p className="font-display text-base font-bold text-[#F4F0E8]">
                      {content.goalsAndAbout.contactTitle}
                    </p>
                    <p className="text-xs text-[#B5B1A7]">
                      {content.goalsAndAbout.contactSub}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="https://t.me/yobxes"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFB45B] px-4 py-2 text-xs font-bold text-[#101625] hover:bg-[#ffc37a]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>@yobxes</span>
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F4F0E8]/15 bg-[#161E31] px-3.5 py-2 font-mono text-xs text-[#F4F0E8] hover:border-[#FFB45B]/50"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#FFB45B]" />
                      <span>Email</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      <footer
        className={`print-hide border-t py-6 text-center font-mono text-xs ${
          isBrief
            ? "border-[#141824]/10 text-[#4B5264]"
            : "border-[#F4F0E8]/10 text-[#8E8B82]"
        }`}
      >
        {content.footer}
      </footer>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        content={content}
        locale={locale}
        view={view}
        onSelectLocale={handleSelectLocale}
        onSelectView={handleSelectView}
        onCopyEmail={copyEmail}
        onCopyBriefLink={copyBriefLink}
      />

      {toast && (
        <div
          role="status"
          className={`print-hide fixed bottom-5 right-5 z-50 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-2xl ${
            isBrief
              ? "border-[#141824]/15 bg-[#141824] text-[#FAF6EE]"
              : "border-[#FFB45B]/40 bg-[#161E31] text-[#F4F0E8]"
          }`}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
