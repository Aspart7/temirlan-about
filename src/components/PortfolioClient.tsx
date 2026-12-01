"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Award, Check, Mail, Search, Send, Sparkles } from "lucide-react";
import {
  LOCALES,
  PROFILE_CONTENT,
  PUBLIC_PORTFOLIO_ORIGIN,
  type Locale,
  type ViewMode,
} from "@/data/profile";
import { DecentrathonChart } from "@/components/DecentrathonChart";
import { DomPipelineWorkbench } from "@/components/DomPipelineWorkbench";
import { EngineeringActivityFeed } from "@/components/EngineeringActivityFeed";
import { HeroInterfaceSlice } from "@/components/HeroInterfaceSlice";
import { SecurityAuditorScreen } from "@/components/SecurityAuditorScreen";

const CommandPalette = dynamic(
  () => import("@/components/CommandPalette").then((mod) => mod.CommandPalette),
  { ssr: false }
);
const RecruiterBriefView = dynamic(
  () => import("@/components/RecruiterBriefView").then((mod) => mod.RecruiterBriefView),
  { ssr: true }
);
import {
  useActiveSection,
  useInViewOnce,
  useReducedMotionControl,
} from "@/hooks/useMotionGuards";
import type { EngineeringActivityResult } from "@/lib/github-activity";

interface PortfolioClientProps {
  initialLocale: Locale;
  initialView: ViewMode;
  initialActivity: EngineeringActivityResult;
  simulateGithubError?: boolean;
}

const PORTFOLIO_SECTION_IDS = [
  "hero-stage",
  "dom-mapping",
  "decentrathon",
  "security-auditor",
  "timeline",
  "engineering-activity",
  "contacts",
] as const;

const BRIEF_SECTION_IDS = [
  "brief-projects",
  "brief-experience",
  "brief-skills",
  "brief-education",
] as const;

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

export function PortfolioClient({
  initialLocale,
  initialView,
  initialActivity,
  simulateGithubError = false,
}: PortfolioClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [view, setView] = useState<ViewMode>(initialView);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [manualCopyText, setManualCopyText] = useState<string | null>(null);
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);
  const [headerCompact, setHeaderCompact] = useState(false);
  const [crossfading, setCrossfading] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [timelineDraw, setTimelineDraw] = useState(0);
  const [morphIdx, setMorphIdx] = useState(0);

  const timelineRef = useRef<HTMLElement | null>(null);
  const learningRef = useRef<HTMLDivElement | null>(null);
  const paletteTriggerRef = useRef<HTMLButtonElement | null>(null);
  const paletteOpenerRef = useRef<HTMLElement | null>(null);
  const timelineEntered = useInViewOnce(timelineRef);
  const learningEntered = useInViewOnce(learningRef);

  const openPalette = useCallback(() => {
    paletteOpenerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : paletteTriggerRef.current;
    setPaletteOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
    const opener = paletteOpenerRef.current ?? paletteTriggerRef.current;
    requestAnimationFrame(() => {
      opener?.focus();
    });
  }, []);

  const { reduced, userOverride, toggleReducedMotion } = useReducedMotionControl();
  const content = PROFILE_CONTENT[locale];
  const isBrief = view === "brief";

  const trackedSections = useMemo(
    () => (isBrief ? BRIEF_SECTION_IDS : PORTFOLIO_SECTION_IDS),
    [isBrief]
  );
  const activeSection = useActiveSection(trackedSections);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.body.dataset.view = view;
  }, [locale, view]);

  useEffect(() => {
    const onScroll = () => setHeaderCompact(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (reduced) {
      setTimelineDraw(1);
      return;
    }
    const onScrollTimeline = () => {
      const el = timelineRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.85 - r.top) / Math.max(240, r.height * 0.72)));
      setTimelineDraw(progress);
    };
    onScrollTimeline();
    window.addEventListener("scroll", onScrollTimeline, { passive: true });
    return () => window.removeEventListener("scroll", onScrollTimeline);
  }, [reduced]);

  useEffect(() => {
    if (!learningEntered || reduced) {
      setMorphIdx(0);
      return;
    }
    const listLen = content.goalsAndAbout.whyTeamMorphList.length;
    if (listLen <= 1) return;
    let step = 0;
    const id = window.setInterval(() => {
      step += 1;
      setMorphIdx(Math.min(step, listLen - 1));
      if (step >= listLen - 1) {
        window.clearInterval(id);
      }
    }, 240);
    return () => window.clearInterval(id);
  }, [learningEntered, reduced, content.goalsAndAbout.whyTeamMorphList.length]);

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
      const commitSwitch = () => {
        if (!sectionId) {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
        setView(nextView);
        syncUrlState(locale, nextView);
      };

      const docWithVT = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (!reduced && typeof docWithVT.startViewTransition === "function") {
        docWithVT.startViewTransition(() => {
          commitSwitch();
        });
      } else {
        if (!reduced) {
          setCrossfading(true);
          window.setTimeout(() => setCrossfading(false), 210);
        }
        commitSwitch();
      }

      window.setTimeout(() => {
        if (sectionId) {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: "auto" });
      }, 60);
    },
    [locale, reduced, syncUrlState]
  );

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  }, []);

  const tryCopyText = useCallback(async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        setManualCopyText(null);
        return true;
      }
    } catch {
      // Clipboard denied or unavailable; surface manual selection input
    }
    setManualCopyText(text);
    return false;
  }, []);

  const copyEmail = useCallback(async (): Promise<boolean> => {
    const ok = await tryCopyText("tamerlanrakhim135@gmail.com");
    if (ok) {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
      showToast(content.hero.copiedEmail);
    }
    return ok;
  }, [content.hero.copiedEmail, showToast, tryCopyText]);

  const copyBriefLink = useCallback(async (): Promise<boolean> => {
    const url = new URL("/", PUBLIC_PORTFOLIO_ORIGIN);
    url.searchParams.set("lang", locale);
    url.searchParams.set("view", "brief");
    const ok = await tryCopyText(url.toString());
    if (ok) {
      showToast(content.brief.copiedLink);
    }
    return ok;
  }, [content.brief.copiedLink, locale, showToast, tryCopyText]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (paletteOpen) {
          closePalette();
        } else {
          openPalette();
        }
      } else if (e.key === "Escape" && paletteOpen) {
        closePalette();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, openPalette, closePalette]);

  const navItems = isBrief
    ? [
        { id: "brief-projects", label: content.nav.briefKeyProjects },
        { id: "brief-experience", label: content.nav.briefExperience },
        { id: "brief-skills", label: content.nav.briefSkills },
        { id: "brief-education", label: content.nav.briefEducation },
      ]
    : [
        { id: "hero-stage", label: content.nav.projects },
        { id: "timeline", label: content.nav.experience },
        { id: "contacts", label: content.nav.contacts },
      ];

  return (
    <div
      className={`print-root min-h-screen overflow-x-clip transition-colors duration-200 ${
        isBrief ? "bg-[#FAF6EE] text-[#141824]" : "bg-[#0D1321] text-[#F4F0E8]"
      }`}
    >
      {/* Dynamic Sticky Header Compressing on Scroll With Sliding Active Section Indicator */}
      <header
        className={`print-hide sticky top-0 z-40 border-b backdrop-blur-md transition-[height,background-color] duration-200 ${
          headerCompact ? "h-12" : "h-14"
        } ${
          isBrief
            ? "border-[#141824]/12 bg-[#FAF6EE]/95"
            : "border-[#F4F0E8]/10 bg-[#0D1321]/95"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1380px] items-center justify-between gap-1.5 px-3 sm:gap-3 sm:px-8 lg:px-10">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
            }}
            className={`flex shrink-0 items-center gap-2 font-mono text-sm font-semibold ${
              isBrief ? "text-[#141824]" : "text-[#F4F0E8]"
            }`}
          >
            <span
              className={`ui-transition inline-flex items-center justify-center rounded-lg border text-xs font-bold ${
                headerCompact ? "h-7 w-7" : "h-8 w-8"
              } ${
                isBrief
                  ? "border-[#FFB45B] bg-[#FFB45B] text-[#141824]"
                  : "border-[#FFB45B]/50 bg-[#151D30] text-[#FFB45B]"
              }`}
            >
              TR
            </span>
            <span className="hidden lg:inline">temirlan.dev</span>
          </a>

          <nav
            className={`hidden items-center gap-5 text-xs font-medium md:flex ${
              isBrief ? "text-[#4B5264]" : "text-[#B5B1A7]"
            }`}
          >
            {navItems.map((item) => {
              const active =
                activeSection === item.id ||
                (!isBrief &&
                  item.id === "hero-stage" &&
                  (activeSection === "dom-mapping" ||
                    activeSection === "decentrathon" ||
                    activeSection === "security-auditor"));
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`ui-transition relative py-2 ${
                    active
                      ? isBrief
                        ? "font-semibold text-[#9A5200]"
                        : "font-semibold text-[#FFB45B]"
                      : isBrief
                        ? "hover:text-[#9A5200]"
                        : "hover:text-[#FFB45B]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`ui-transition absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                      isBrief ? "bg-[#9A5200]" : "bg-[#FFB45B]"
                    } ${active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Prominent Mode Switcher */}
            <div
              className={`flex items-center rounded-xl border p-0.5 ${
                isBrief
                  ? "border-[#141824]/15 bg-white"
                  : "border-[#F4F0E8]/15 bg-[#151D30]"
              }`}
              role="group"
              aria-label={content.modeSwitch.ariaLabel}
            >
              <button
                type="button"
                onClick={() => handleSelectView("portfolio")}
                aria-pressed={view === "portfolio"}
                className={`ui-transition min-h-[32px] rounded-lg px-2 py-1 text-[11px] font-semibold sm:px-2.5 sm:text-xs ${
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
                className={`ui-transition min-h-[32px] rounded-lg px-2 py-1 text-[11px] font-semibold sm:px-2.5 sm:text-xs ${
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
                  : "border-[#F4F0E8]/15 bg-[#151D30]"
              }`}
              role="group"
              aria-label={content.nav.langSwitcherLabel}
            >
              {LOCALES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleSelectLocale(item.code)}
                  aria-pressed={locale === item.code}
                  className={`ui-transition min-h-[32px] min-w-[26px] rounded-lg px-1.5 py-1 font-mono text-[10px] font-bold sm:min-w-[30px] sm:px-2 sm:text-[11px] ${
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

            {/* Reduce Motion Header Toggle */}
            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={userOverride}
              title={userOverride ? content.nav.reduceMotionActive : content.nav.reduceMotion}
              aria-label={userOverride ? content.nav.reduceMotionActive : content.nav.reduceMotion}
              className={`ui-transition hidden min-h-[34px] shrink-0 items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-semibold md:inline-flex ${
                userOverride
                  ? "border-[#FFB45B] bg-[#FFB45B]/20 text-[#FFB45B]"
                  : isBrief
                    ? "border-[#141824]/15 bg-white text-[#4B5264] hover:text-[#141824]"
                    : "border-[#F4F0E8]/15 bg-[#151D30] text-[#B5B1A7] hover:text-[#F4F0E8]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">
                {userOverride ? content.nav.reduceMotionActive : content.nav.reduceMotion}
              </span>
            </button>

            {/* Search / Ctrl+K Trigger */}
            <button
              ref={paletteTriggerRef}
              type="button"
              data-testid="palette-trigger"
              onClick={openPalette}
              aria-label={content.nav.cmdHint}
              className={`ui-transition inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-xl border px-2 py-1 text-xs font-semibold active:scale-[0.97] sm:px-2.5 ${
                isBrief
                  ? "border-[#141824]/15 bg-white text-[#141824] hover:border-[#9A5200]"
                  : "border-[#F4F0E8]/15 bg-[#151D30] text-[#F4F0E8] hover:border-[#FFB45B]/50"
              }`}
            >
              <Search className={`h-3.5 w-3.5 ${isBrief ? "text-[#9A5200]" : "text-[#FFB45B]"}`} />
              <span className="hidden md:inline">{content.nav.cmdHint}</span>
              <kbd
                className={`hidden rounded px-1.5 py-0.5 font-mono text-[10px] lg:inline ${
                  isBrief ? "bg-[#FAF6EE] text-[#4B5264]" : "bg-[#0D1321] text-[#B5B1A7]"
                }`}
              >
                Ctrl+K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className={crossfading ? "view-crossfade" : undefined}>
        {isBrief ? (
          <RecruiterBriefView
            content={content}
            locale={locale}
            onSwitchToPortfolio={(sectionId) => {
              const resolved =
                sectionId === "funnellens-demo" ? "hero-stage" : sectionId;
              handleSelectView("portfolio", resolved);
            }}
            onCopyBriefLink={copyBriefLink}
            onCopyEmail={copyEmail}
          />
        ) : (
          <div>
            <HeroInterfaceSlice
              hero={content.hero}
              preRelease={content.preReleaseDemo}
              locale={locale}
              onCopyEmail={copyEmail}
              onSwitchToBrief={() => handleSelectView("brief")}
            />

            <DomPipelineWorkbench demo={content.funnelDemo} locale={locale} />

            <DecentrathonChart data={content.decentrathon} locale={locale} />

            <SecurityAuditorScreen data={content.securityAuditor} locale={locale} />

            <section
              id="timeline"
              ref={timelineRef}
              className="mx-auto max-w-[1380px] space-y-12 px-4 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                  {content.timelineSection.eyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#F4F0E8] sm:text-3xl">
                  {content.timelineSection.title}
                </h2>

                <div className="mt-7 grid gap-8 lg:grid-cols-12">
                  <div className="relative lg:col-span-7">
                    {/* Scroll-Drawn Vertical SVG Timeline Spine */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 4 400"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute bottom-4 left-0 top-4 h-[calc(100%-2rem)] w-1"
                    >
                      <line
                        x1="2"
                        y1="0"
                        x2="2"
                        y2="400"
                        stroke="rgba(244,240,232,0.14)"
                        strokeWidth="2"
                      />
                      <line
                        x1="2"
                        y1="0"
                        x2="2"
                        y2="400"
                        stroke="#FFB45B"
                        strokeWidth="2.5"
                        strokeDasharray="400"
                        strokeDashoffset={400 * (1 - (reduced ? 1 : timelineDraw))}
                      />
                    </svg>

                    <ol className="relative space-y-4 pl-6">
                      {content.timelineSection.items.map((entry, idx) => {
                        const active = activeTimelineIdx === idx;
                        return (
                          <li
                            key={`${entry.period}-${entry.title}`}
                            onMouseEnter={() => setActiveTimelineIdx(idx)}
                            onClick={() => setActiveTimelineIdx(idx)}
                            className={`ui-transition relative cursor-pointer rounded-2xl border p-4 ${
                              active
                                ? "border-[#FFB45B]/50 bg-[#151D30] shadow-lg"
                                : "border-[#F4F0E8]/10 bg-[#151D30]/55 hover:border-[#F4F0E8]/25"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`ui-transition absolute -left-[29px] top-5 h-3 w-3 rounded-full border-2 ${
                                active
                                  ? "scale-125 border-[#FFB45B] bg-[#FFB45B]"
                                  : "border-[#FFB45B]/60 bg-[#0D1321]"
                              }`}
                            />
                            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-md bg-[#0D1321] px-2 py-0.5 font-mono text-[11px] text-[#FFB45B]">
                                  {entry.kindLabel}
                                </span>
                                <h3 className="font-display text-base font-bold text-[#F4F0E8]">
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
                        );
                      })}
                    </ol>
                  </div>

                  <div className="space-y-4 lg:col-span-5">
                    <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#F4F0E8]">
                      <Award className="h-5 w-5 text-[#FFB45B]" />
                      <span>{content.timelineSection.certsTitle}</span>
                    </h3>
                    <div className="grid gap-3">
                      {content.timelineSection.certs.map((cert) => (
                        <a
                          key={cert.url}
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onPointerMove={(e) => {
                            if (reduced || e.pointerType === "touch") return;
                            const r = e.currentTarget.getBoundingClientRect();
                            const ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
                            const rx = -((e.clientY - r.top) / r.height - 0.5) * 4;
                            e.currentTarget.style.transform = `perspective(500px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
                          }}
                          onPointerLeave={(e) => {
                            e.currentTarget.style.transform = "";
                          }}
                          className="ui-transition group flex min-h-[58px] flex-col items-start justify-between gap-2 rounded-xl border border-[#F4F0E8]/12 bg-[#151D30] p-3.5 hover:border-[#FFB45B]/55 active:scale-[0.99] sm:flex-row sm:items-center sm:gap-3"
                        >
                          <div className="min-w-0 break-words">
                            <p className="break-words text-xs font-semibold text-[#F4F0E8] group-hover:text-[#FFB45B] sm:text-sm">
                              {cert.title}
                            </p>
                            <p className="text-[11px] text-[#B5B1A7]">
                              {cert.issuer} · {cert.date}
                            </p>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-[#FFB45B]">
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 16 16"
                              className="h-3.5 w-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                              fill="none"
                            >
                              <path
                                d="M3 8.5L6.5 12L13 4.5"
                                stroke="#34D399"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeDasharray="18"
                                className="[stroke-dashoffset:18] transition-[stroke-dashoffset] duration-300 group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]"
                              />
                            </svg>
                            <span>{content.timelineSection.verifyLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div
                id="learning"
                ref={learningRef}
                className="grid gap-6 rounded-3xl border border-[#F4F0E8]/12 bg-[#151D30] p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className="space-y-4 lg:col-span-7">
                  <h2 className="font-display text-2xl font-bold text-[#F4F0E8]">
                    {content.goalsAndAbout.goalsTitle}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#E3DFD6]">
                    {content.goalsAndAbout.whyTeamPrefix}{" "}
                    <span
                      key={morphIdx}
                      data-testid="morph-20plus-languages"
                      className="slice-layer-1 inline-block rounded bg-[#FFB45B]/15 px-1.5 py-0.5 font-semibold text-[#FFB45B]"
                    >
                      {content.goalsAndAbout.whyTeamMorphList[morphIdx] ??
                        content.goalsAndAbout.whyTeamMorphList[0]}
                    </span>{" "}
                    {content.goalsAndAbout.whyTeamSuffix}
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

                  <div className="rounded-xl border border-[#F4F0E8]/10 bg-[#0D1321] p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                      {content.goalsAndAbout.livingDetailLabel}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#E3DFD6] sm:text-sm">
                      {content.goalsAndAbout.livingDetailText}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between space-y-5 rounded-2xl border border-[#F4F0E8]/10 bg-[#0D1321] p-5 lg:col-span-5">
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

                  <div id="contacts" className="space-y-3 border-t border-[#F4F0E8]/10 pt-4">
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
                        className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFB45B] px-4 py-2 text-xs font-bold text-[#101625] hover:-translate-y-0.5 hover:bg-[#ffc37a] active:scale-[0.98]"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>@yobxes</span>
                      </a>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="ui-transition inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F4F0E8]/15 bg-[#151D30] px-3.5 py-2 font-mono text-xs text-[#F4F0E8] hover:-translate-y-0.5 hover:border-[#FFB45B]/50 active:scale-[0.98]"
                      >
                        {emailCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Mail className="h-3.5 w-3.5 text-[#FFB45B]" />
                        )}
                        <span>Email</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <EngineeringActivityFeed
              data={content.activity}
              initialActivity={initialActivity}
              locale={locale}
              simulateError={simulateGithubError}
            />
          </div>
        )}
      </main>

      <footer
        className={`print-hide border-t text-center font-mono text-xs ${
          isBrief
            ? "border-[#141824]/10 py-3 text-[#4B5264]"
            : "border-[#F4F0E8]/10 py-6 text-[#8E8B82]"
        }`}
      >
        {content.footer}
      </footer>

      {paletteOpen && (
        <CommandPalette
          open={paletteOpen}
          onClose={closePalette}
          content={content}
          locale={locale}
          view={view}
          onSelectLocale={handleSelectLocale}
          onSelectView={handleSelectView}
          onCopyEmail={copyEmail}
          onCopyBriefLink={copyBriefLink}
        />
      )}

      {manualCopyText && (
        <div
          role="dialog"
          aria-label={content.nav.manualCopyLabel}
          data-testid="manual-copy-fallback"
          className={`print-hide fixed bottom-5 left-5 right-5 z-50 mx-auto flex max-w-md items-center gap-2 rounded-xl border p-3 shadow-2xl ${
            isBrief
              ? "border-[#141824]/20 bg-white text-[#141824]"
              : "border-[#FFB45B]/45 bg-[#151D30] text-[#F4F0E8]"
          }`}
        >
          <input
            type="text"
            readOnly
            value={manualCopyText}
            aria-label={content.nav.manualCopyLabel}
            onFocus={(e) => e.currentTarget.select()}
            className={`min-w-0 flex-1 rounded-lg border px-2.5 py-1.5 font-mono text-xs ${
              isBrief
                ? "border-[#141824]/15 bg-[#FAF6EE] text-[#141824]"
                : "border-[#F4F0E8]/20 bg-[#0D1321] text-[#F4F0E8]"
            }`}
          />
          <button
            type="button"
            onClick={() => setManualCopyText(null)}
            aria-label={content.nav.manualCopyCloseLabel}
            className="min-h-[32px] shrink-0 rounded-lg border border-current/20 px-2.5 py-1 text-xs font-semibold"
          >
            ✕
          </button>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className={`print-hide fixed bottom-5 right-5 z-50 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-2xl ${
            isBrief
              ? "border-[#141824]/15 bg-[#141824] text-[#FAF6EE]"
              : "border-[#FFB45B]/40 bg-[#151D30] text-[#F4F0E8]"
          }`}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
