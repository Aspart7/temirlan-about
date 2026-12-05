"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  FileDown,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Printer,
  Send,
  Share2,
} from "lucide-react";
import {
  getCvPath,
  getDefaultCvLang,
  PUBLIC_PORTFOLIO_ORIGIN,
  type CvLang,
  type Locale,
  type LocaleContent,
} from "@/data/profile";
import { generateQrMatrix } from "@/lib/qr";

interface RecruiterBriefViewProps {
  content: LocaleContent;
  locale: Locale;
  onSwitchToPortfolio: (targetSectionId?: string) => void;
  onCopyBriefLink: () => Promise<boolean> | void;
  onCopyEmail: () => Promise<boolean> | void;
}

/**
 * Editorial 30-second Resume View (?view=brief):
 * - Clean top block: portrait, name, role, 2 concise lines, Download CV + Message
 * - Featured Hero Project (FunnelLens) followed by Decentrathon (team + contribution) & Auditor
 * - Calm Experience, Education, Languages, Verified Certificates
 * - QR code & multi-col compact grid active only in @media print (1-page A4 output)
 */
export function RecruiterBriefView({
  content,
  locale,
  onSwitchToPortfolio,
  onCopyBriefLink,
  onCopyEmail,
}: RecruiterBriefViewProps) {
  const [cvLangOverride, setCvLangOverride] = useState<CvLang | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [linkCopiedJustNow, setLinkCopiedJustNow] = useState(false);
  const [emailCopiedJustNow, setEmailCopiedJustNow] = useState(false);

  const cvLang: CvLang = cvLangOverride ?? getDefaultCvLang(locale);
  const cvHref = getCvPath(cvLang);
  const { brief, timelineSection, goalsAndAbout } = content;

  const qrMatrix = useMemo(
    () => generateQrMatrix(`${PUBLIC_PORTFOLIO_ORIGIN}/?lang=${locale}`),
    [locale]
  );

  const toggleDetails = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyShare = async () => {
    const res = await onCopyBriefLink();
    if (res !== false) {
      setLinkCopiedJustNow(true);
      window.setTimeout(() => setLinkCopiedJustNow(false), 1800);
    }
  };

  const handleCopyEmail = async () => {
    const res = await onCopyEmail();
    if (res !== false) {
      setEmailCopiedJustNow(true);
      window.setTimeout(() => setEmailCopiedJustNow(false), 1800);
    }
  };

  const [featuredProject, ...secondaryProjects] = brief.keyProjects;
  const educationItems = timelineSection.items.filter((item) => item.kind === "education");

  return (
    <div className="slice-layer-1 print-stack mx-auto max-w-[1040px] space-y-4 px-4 py-4 sm:px-6 sm:py-6">
      {/* Editorial Top Resume Header: Name, Role, 2-Line Summary, Download CV & Message */}
      <section className="print-card min-w-0 rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm sm:p-6">
        <div className="print-header-row flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex min-w-0 items-start gap-3 sm:gap-4">
            <div
              style={{ viewTransitionName: "candidate-portrait" } as React.CSSProperties}
              className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden rounded-xl border border-[#141824]/15 bg-[#FAF6EE] sm:w-20"
            >
              <Image
                src="/avatar.jpg"
                alt="Temirlan Rakhym"
                width={180}
                height={225}
                className="h-full w-full object-cover object-top"
                priority
              />
            </div>

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB45B]/55 bg-[#FFF6E8] px-2.5 py-0.5 text-[11px] font-medium text-[#7A4100]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  <span>{brief.statusBadge}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#4B5264]">
                  <MapPin className="h-3 w-3 text-[#9A5200]" />
                  <span>{brief.location}</span>
                </span>
              </div>

              <h1
                style={{ viewTransitionName: "candidate-name" } as React.CSSProperties}
                className="font-display text-2xl font-bold tracking-tight text-[#141824] sm:text-3xl"
              >
                {brief.name}
              </h1>
              <p className="text-xs font-semibold text-[#9A5200] sm:text-sm">{brief.roleTitle}</p>
              <p className="max-w-xl text-xs leading-relaxed text-[#374151] sm:text-sm">
                {brief.intro}
              </p>

              {/* Print-only plain contact row */}
              <p className="print-only font-mono text-[9.5px] text-[#374151]">
                +7 707 733 77 38 · tamerlanrakhim135@gmail.com · t.me/yobxes · github.com/Aspart7
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 self-start">
            {/* Primary Screen Actions ONLY: Download CV + Message (no print/share clutter at top) */}
            <div className="print-hide flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 rounded-xl border border-[#141824]/15 bg-[#FAF6EE] p-0.5">
                <a
                  href={cvHref}
                  download={cvLang === "en" ? "Temirlan_Rakhym_CV_EN.pdf" : "Temirlan_Rakhym_CV_RU.pdf"}
                  className="ui-transition inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#FFB45B] px-3 py-1.5 text-xs font-bold text-[#141824] hover:bg-[#ffc37a]"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>
                    {brief.downloadCvBtn} ({cvLang.toUpperCase()})
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setCvLangOverride("ru")}
                  aria-pressed={cvLang === "ru"}
                  className={`min-h-[34px] rounded-md px-2 font-mono text-[10px] font-bold ${
                    cvLang === "ru" ? "bg-[#141824] text-[#FAF6EE]" : "text-[#4B5264]"
                  }`}
                >
                  RU
                </button>
                <button
                  type="button"
                  onClick={() => setCvLangOverride("en")}
                  aria-pressed={cvLang === "en"}
                  className={`min-h-[34px] rounded-md px-2 font-mono text-[10px] font-bold ${
                    cvLang === "en" ? "bg-[#141824] text-[#FAF6EE]" : "text-[#4B5264]"
                  }`}
                >
                  EN
                </button>
              </div>

              <a
                href="https://t.me/yobxes"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-transition inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#141824]/20 bg-white px-3.5 py-1.5 text-xs font-bold text-[#141824] hover:border-[#9A5200] hover:bg-[#FAF6EE]"
              >
                <Send className="h-3.5 w-3.5 text-[#9A5200]" />
                <span>{brief.contactBtn}</span>
              </a>
            </div>

            {/* Print-Only Vector QR Code (Hidden on screen & mobile; rendered in A4 PDF) */}
            <div
              data-testid="brief-qr-code"
              className="print-qr-only hidden shrink-0 flex-col items-center rounded-xl border border-[#141824]/15 bg-[#FAF6EE] p-1.5"
            >
              <svg
                viewBox={`0 0 ${qrMatrix.length} ${qrMatrix.length}`}
                className="h-14 w-14"
                role="img"
                aria-label={`${brief.qrCaption} (${locale.toUpperCase()})`}
              >
                <rect width={qrMatrix.length} height={qrMatrix.length} fill="#FFFFFF" />
                {qrMatrix.map((row, rIdx) =>
                  row.map((dark, cIdx) =>
                    dark ? (
                      <rect
                        key={`${rIdx}-${cIdx}`}
                        x={cIdx}
                        y={rIdx}
                        width={1}
                        height={1}
                        fill="#141824"
                      />
                    ) : null
                  )
                )}
              </svg>
              <span className="mt-0.5 font-mono text-[8.5px] font-semibold text-[#4B5264]">
                {brief.qrCaption}
              </span>
            </div>
          </div>
        </div>

        {/* 3 Separate Proof Examples Above Fold */}
        <div
          data-testid="brief-top-facts"
          className="mt-3 grid grid-cols-1 gap-2 border-t border-[#141824]/10 pt-3 sm:grid-cols-3"
        >
          {brief.topFacts.map((fact) =>
            fact.href.startsWith("#") ? (
              <button
                key={fact.label}
                type="button"
                onClick={() => onSwitchToPortfolio(fact.href.slice(1))}
                className="ui-transition flex min-w-0 items-center justify-between gap-2 rounded-xl border border-[#141824]/12 bg-[#FAF6EE] px-3 py-2 text-left hover:border-[#9A5200]"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-wide text-[#9A5200]">
                    {fact.label}
                  </p>
                  <p className="line-clamp-2 text-xs font-bold leading-snug text-[#141824]">{fact.value}</p>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#9A5200]" />
              </button>
            ) : (
              <a
                key={fact.label}
                href={fact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-transition flex min-w-0 items-center justify-between gap-2 rounded-xl border border-[#141824]/12 bg-[#FAF6EE] px-3 py-2 hover:border-[#9A5200]"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-wide text-[#9A5200]">
                    {fact.label}
                  </p>
                  <p className="line-clamp-2 text-xs font-bold leading-snug text-[#141824]">{fact.value}</p>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#9A5200]" />
              </a>
            )
          )}
        </div>
      </section>

      {/* Editorial Resume Body: Featured Project First, then Other Projects + Experience, Education, Certs */}
      <div className="print-bento min-w-0 space-y-4">
        {/* Main Project Section */}
        <section
          id="brief-projects"
          className="print-card print-full-span min-w-0 rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm sm:p-5"
        >
          {featuredProject && (
            <div className="space-y-2 border-b border-[#141824]/10 pb-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#9A5200]">
                  {brief.sectionTitles.featuredProject}
                </span>
                <span className="rounded-full border border-[#FFB45B]/55 bg-[#FFF6E8] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#7A4100]">
                  {featuredProject.badge}
                </span>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#141824] sm:text-xl">
                  {featuredProject.title}
                </h2>
                <span className="font-mono text-[11px] text-[#4B5264]">{featuredProject.period}</span>
              </div>

              <p className="text-xs leading-relaxed text-[#1F2937] sm:text-sm">
                {featuredProject.oneLineContribution}
              </p>

              {featuredProject.modules && featuredProject.modules.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5" data-testid="featured-project-modules">
                  {featuredProject.modules.map((mod) => (
                    <span
                      key={mod}
                      className="rounded-lg border border-[#141824]/12 bg-[#FAF6EE] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#141824]"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              )}

              <div className="print-hide flex flex-wrap items-center gap-3 pt-1 text-xs">
                <a
                  href={featuredProject.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#9A5200] hover:underline"
                >
                  <span>{featuredProject.proofLabel}</span>
                </a>
                {featuredProject.secondaryProofUrl && featuredProject.secondaryProofLabel && (
                  <a
                    href={featuredProject.secondaryProofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[#4B5264] hover:text-[#141824]"
                  >
                    <span>{featuredProject.secondaryProofLabel}</span>
                  </a>
                )}
                {featuredProject.details.length > 0 && (
                  <button
                    type="button"
                    data-testid="featured-project-details-toggle"
                    onClick={() => toggleDetails(featuredProject.id)}
                    className="inline-flex items-center gap-0.5 text-[#4B5264] hover:text-[#141824]"
                  >
                    <span>
                      {expandedIds[featuredProject.id]
                        ? brief.sectionTitles.detailsClose
                        : brief.sectionTitles.detailsOpen}
                    </span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform ${
                        expandedIds[featuredProject.id] ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onSwitchToPortfolio("hero-stage")}
                  className="inline-flex items-center gap-1 font-semibold text-[#141824] hover:text-[#9A5200]"
                >
                  <span>{brief.projectsBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {expandedIds[featuredProject.id] && featuredProject.details.length > 0 && (
                <div
                  data-testid="featured-project-details"
                  className="print-hide mt-2 space-y-1 rounded-lg border border-[#141824]/10 bg-[#FAF6EE] px-3 py-2 text-xs text-[#374151]"
                >
                  {featuredProject.details.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Secondary Verified Projects */}
          <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
            {secondaryProjects.map((project) => {
              const isExpanded = Boolean(expandedIds[project.id]);
              const isHashProof = project.proofUrl.startsWith("#");

              return (
                <article
                  key={project.id}
                  className="min-w-0 rounded-xl border border-[#141824]/10 bg-[#FAF6EE]/60 p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="font-display text-sm font-bold text-[#141824]">
                      {project.title}
                    </h3>
                    <span className="shrink-0 rounded-full border border-[#FFB45B]/55 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7A4100]">
                      {project.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-snug text-[#1F2937]">
                    {project.oneLineContribution}
                  </p>
                  <div className="print-hide mt-2 flex flex-wrap items-center gap-3 text-[11px]">
                    {isHashProof ? (
                      <button
                        type="button"
                        onClick={() => onSwitchToPortfolio(project.proofUrl.slice(1))}
                        className="inline-flex items-center gap-0.5 font-semibold text-[#9A5200] hover:underline"
                      >
                        <span>{project.proofLabel}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    ) : (
                      <a
                        href={project.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#9A5200] hover:underline"
                      >
                        {project.proofLabel}
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleDetails(project.id)}
                      className="inline-flex items-center gap-0.5 text-[#4B5264] hover:text-[#141824]"
                    >
                      <span>
                        {isExpanded
                          ? brief.sectionTitles.detailsClose
                          : brief.sectionTitles.detailsOpen}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-3 w-3" />
                      ) : (
                        <ChevronDown className="h-3 w-3" />
                      )}
                    </button>
                  </div>
                  {isExpanded && (
                    <p className="mt-1.5 rounded bg-white px-2.5 py-1.5 text-[11px] text-[#374151]">
                      {project.details[0]}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Two-Column Resume Lower Body: Left = Experience & Stack, Right = Education, Languages & Certs */}
        <div className="print-two-col grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="min-w-0 space-y-4 md:col-span-6">
            <section
              id="brief-experience"
              className="print-card min-w-0 rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm"
            >
              <h2 className="font-display text-sm font-bold text-[#141824] sm:text-base">
                {brief.sectionTitles.experience}
              </h2>
              <div className="mt-2.5 space-y-2.5">
                {brief.experience.map((exp) => (
                  <div key={exp.id} className="min-w-0 text-xs leading-snug">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                      <span className="min-w-0 break-words font-bold text-[#141824]">
                        {exp.title} <span className="font-normal text-[#9A5200]">· {exp.org}</span>
                      </span>
                      <span className="font-mono text-[10.5px] text-[#4B5264]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 break-words text-[#374151]">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="brief-skills"
              className="print-card min-w-0 rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm"
            >
              <h2 className="font-display text-sm font-bold text-[#141824] sm:text-base">
                {brief.sectionTitles.skills}
              </h2>
              <div className="mt-2.5 space-y-2 border-t border-[#141824]/10 pt-2.5">
                {brief.skillGroups.map((group) => (
                  <div key={group.title} className="min-w-0 text-xs leading-snug text-[#374151]">
                    <p className="break-words">
                      <span className="font-bold text-[#141824]">{group.title}:</span> {group.items}
                    </p>
                    <p className="mt-0.5 font-mono text-[10.5px] text-[#4B5264]">
                      {brief.sectionTitles.provenLabel} {group.provenIn}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="brief-readiness"
              className="print-hide min-w-0 rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm"
            >
              <h2 className="font-display text-sm font-bold text-[#141824] sm:text-base">
                {brief.readiness.title}
              </h2>
              <dl className="mt-2.5 space-y-2 border-t border-[#141824]/10 pt-2.5 text-xs leading-snug">
                {brief.readiness.rows.map((row) => (
                  <div key={row.label} className="min-w-0">
                    <dt className="font-mono text-[10.5px] font-bold uppercase tracking-wide text-[#9A5200]">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 break-words text-[#1F2937]">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 border-t border-[#141824]/10 pt-2.5">
                <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#4B5264]">
                  {brief.readiness.reposTitle}
                </p>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {[
                    { name: "pre-release-auditor", url: "https://github.com/Aspart7/pre-release-auditor" },
                    { name: "temirlan-about", url: "https://github.com/Aspart7/temirlan-about" },
                    { name: "telegram-audit-archiver", url: "https://github.com/Aspart7/telegram-audit-archiver" },
                    { name: "funnellens", url: "https://github.com/Aspart7/funnellens" },
                  ].map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ui-transition inline-flex items-center gap-1 rounded-lg border border-[#141824]/14 bg-[#FAF6EE] px-2.5 py-1 font-semibold text-[#141824] hover:border-[#9A5200] hover:text-[#9A5200]"
                    >
                      <span>{repo.name}</span>
                      <ArrowUpRight className="h-3 w-3 text-[#9A5200]" />
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div className="min-w-0 space-y-4 md:col-span-6">
            <section
              id="brief-education"
              className="print-card min-w-0 rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm"
            >
              <h2 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#141824] sm:text-base">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#9A5200]" />
                <span>{brief.sectionTitles.education}</span>
              </h2>
              <div className="mt-2.5 space-y-2">
                {educationItems.map((edu) => (
                  <div key={edu.title} className="min-w-0 text-xs leading-snug">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                      <span className="min-w-0 break-words font-bold text-[#141824]">{edu.title}</span>
                      <span className="font-mono text-[10.5px] text-[#4B5264]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="break-words text-[#9A5200]">{edu.org}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 border-t border-[#141824]/10 pt-2.5">
                <h3 className="font-display text-xs font-bold text-[#141824]">
                  {brief.sectionTitles.languages}
                </h3>
                <ul className="print-lang-grid mt-1.5 grid grid-cols-1 gap-x-3 gap-y-1 text-xs sm:grid-cols-2">
                  {goalsAndAbout.languages.map((lang) => (
                    <li key={lang.name} className="flex min-w-0 flex-wrap items-baseline justify-between gap-1">
                      <span className="font-medium text-[#141824]">{lang.name}</span>
                      <span className="font-mono text-[10.5px] text-[#4B5264]">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section
              id="brief-certificates"
              className="print-card min-w-0 rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm"
            >
              <h2 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#141824] sm:text-base">
                <Award className="h-4 w-4 shrink-0 text-[#9A5200]" />
                <span>{brief.sectionTitles.certificates}</span>
              </h2>
              <div className="mt-2.5 space-y-1.5">
                {timelineSection.certs.map((cert) => (
                  <a
                    key={cert.url}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-transition print-cert-row flex flex-col items-start gap-1.5 rounded-lg border border-[#141824]/10 bg-[#FAF6EE]/70 px-3 py-2 text-xs hover:border-[#FFB45B] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 break-words">
                      <p className="break-words font-semibold leading-snug text-[#141824]">
                        {cert.title}
                      </p>
                      <p className="break-words text-[10.5px] text-[#4B5264]">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10.5px] font-bold text-[#9A5200]">
                      {timelineSection.verifyLabel} ↗
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Compact Secondary Utility Bar at Bottom (Email, Share, Print A4, GitHub, Switch) */}
      <section className="print-hide rounded-2xl border border-[#141824]/12 bg-white px-4 py-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="ui-transition inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#141824]/15 bg-[#FAF6EE] px-3 py-1 text-xs font-semibold text-[#141824] hover:border-[#9A5200]"
            >
              {emailCopiedJustNow ? (
                <Check className="h-3.5 w-3.5 text-emerald-700" />
              ) : (
                <Mail className="h-3.5 w-3.5 text-[#9A5200]" />
              )}
              <span>{brief.copiedEmailBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShare}
              className="ui-transition inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#141824]/15 bg-[#FAF6EE] px-3 py-1 text-xs font-semibold text-[#141824] hover:border-[#9A5200]"
            >
              {linkCopiedJustNow ? (
                <Check className="h-3.5 w-3.5 text-emerald-700" />
              ) : (
                <Share2 className="h-3.5 w-3.5 text-[#9A5200]" />
              )}
              <span>{brief.copyLinkBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="ui-transition inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#141824]/15 bg-[#FAF6EE] px-3 py-1 text-xs font-semibold text-[#141824] hover:border-[#9A5200]"
            >
              <Printer className="h-3.5 w-3.5 text-[#9A5200]" />
              <span>{brief.printPdfBtn}</span>
            </button>

            <a
              href="https://github.com/Aspart7"
              target="_blank"
              rel="noopener noreferrer"
              className="ui-transition inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-[#141824]/15 bg-[#FAF6EE] px-3 py-1 font-mono text-xs text-[#141824] hover:border-[#9A5200]"
            >
              <Github className="h-3.5 w-3.5 text-[#9A5200]" />
              <span>@Aspart7</span>
            </a>
          </div>

          <span className="text-[11px] text-[#4B5264]">{brief.cvPdfNote}</span>
        </div>
      </section>
    </div>
  );
}
