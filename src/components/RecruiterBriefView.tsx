"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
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
  type CvLang,
  type Locale,
  type LocaleContent,
} from "@/data/profile";
import { generateQrMatrix } from "@/lib/qr";

interface RecruiterBriefViewProps {
  content: LocaleContent;
  locale: Locale;
  onSwitchToPortfolio: (targetSectionId?: string) => void;
  onCopyBriefLink: () => void;
}

export function RecruiterBriefView({
  content,
  locale,
  onSwitchToPortfolio,
  onCopyBriefLink,
}: RecruiterBriefViewProps) {
  const [cvLangOverride, setCvLangOverride] = useState<CvLang | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [linkCopiedJustNow, setLinkCopiedJustNow] = useState(false);
  const [emailCopiedJustNow, setEmailCopiedJustNow] = useState(false);

  const cvLang: CvLang = cvLangOverride ?? getDefaultCvLang(locale);
  const cvHref = getCvPath(cvLang);
  const { brief, timelineSection, goalsAndAbout } = content;

  const qrMatrix = useMemo(
    () => generateQrMatrix(`https://temirlan-about.vercel.app/?lang=${locale}`),
    [locale]
  );

  const toggleDetails = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyShare = () => {
    onCopyBriefLink();
    setLinkCopiedJustNow(true);
    window.setTimeout(() => setLinkCopiedJustNow(false), 1800);
  };

  const handleCopyEmail = () => {
    void navigator.clipboard?.writeText("tamerlanrakhim135@gmail.com");
    setEmailCopiedJustNow(true);
    window.setTimeout(() => setEmailCopiedJustNow(false), 1800);
  };

  const educationItems = timelineSection.items.filter((item) => item.kind === "education");

  return (
    <div className="slice-layer-1 print-stack mx-auto max-w-[1320px] space-y-4 px-4 py-4 sm:px-6 sm:py-5">
      {/* Row 1: Single-Screen Header Card With Portrait, Role, Actions, Direct Links & Inline QR */}
      <section className="print-card rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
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
                <span className="inline-flex items-center gap-1 text-xs text-[#4B5264]">
                  <MapPin className="h-3.5 w-3.5 text-[#9A5200]" />
                  <span>{brief.location}</span>
                </span>
              </div>

              <h1
                style={{ viewTransitionName: "candidate-name" } as React.CSSProperties}
                className="font-display text-2xl font-bold tracking-tight text-[#141824] sm:text-3xl"
              >
                {brief.name}
              </h1>

              <p className="text-xs font-semibold text-[#9A5200] sm:text-sm">
                {brief.roleTitle}
              </p>

              <p className="max-w-2xl text-xs leading-relaxed text-[#374151] sm:text-sm">
                {brief.intro}
              </p>

              <p className="print-only font-mono text-[10px] text-[#374151]">
                tamerlanrakhim135@gmail.com · t.me/yobxes · github.com/Aspart7
              </p>
            </div>
          </div>

          {/* Right Action Cluster + Scannable Vector QR Code (Visible on Screen & A4 Print) */}
          <div className="flex shrink-0 items-center gap-3 self-start lg:self-center">
            <div className="print-hide flex flex-wrap gap-1.5 lg:max-w-[400px] lg:justify-end">
              <div className="inline-flex items-center gap-1 rounded-xl border border-[#141824]/15 bg-[#FAF6EE] p-0.5">
                <a
                  href={cvHref}
                  download={cvLang === "en" ? "Temirlan_Rakhym_CV_EN.pdf" : "Temirlan_Rakhym_CV_RU.pdf"}
                  className="ui-transition inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#FFB45B] px-3 py-1.5 text-xs font-bold text-[#141824] hover:bg-[#ffc37a]"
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
                  className={`min-h-[32px] rounded-md px-2 font-mono text-[11px] font-bold ${
                    cvLang === "ru" ? "bg-[#141824] text-[#FAF6EE]" : "text-[#4B5264]"
                  }`}
                >
                  RU
                </button>
                <button
                  type="button"
                  onClick={() => setCvLangOverride("en")}
                  aria-pressed={cvLang === "en"}
                  className={`min-h-[32px] rounded-md px-2 font-mono text-[11px] font-bold ${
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
                className="ui-transition inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-3 py-1.5 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
              >
                <Send className="h-3.5 w-3.5 text-[#9A5200]" />
                <span>{brief.contactBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="ui-transition inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-3 py-1.5 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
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
                className="ui-transition inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-3 py-1.5 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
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
                className="ui-transition inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-3 py-1.5 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
              >
                <Printer className="h-3.5 w-3.5 text-[#9A5200]" />
                <span>{brief.printPdfBtn}</span>
              </button>

              <a
                href="https://github.com/Aspart7"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-transition inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-[#141824]/18 bg-white px-3 py-1.5 font-mono text-xs text-[#141824] hover:bg-[#FAF6EE]"
              >
                <Github className="h-3.5 w-3.5 text-[#9A5200]" />
                <span>@Aspart7</span>
              </a>
            </div>

            {/* Crisp Scannable Vector QR Code to Portfolio in Selected Locale */}
            <div
              data-testid="brief-qr-code"
              className="print-qr-only flex shrink-0 flex-col items-center rounded-xl border border-[#141824]/15 bg-[#FAF6EE] p-1.5"
            >
              <svg
                viewBox={`0 0 ${qrMatrix.length} ${qrMatrix.length}`}
                className="h-14 w-14 sm:h-16 sm:w-16"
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
              <span className="mt-1 font-mono text-[9px] font-semibold text-[#4B5264]">
                {brief.qrCaption}
              </span>
            </div>
          </div>
        </div>

        {/* One-Line Key Metrics Ribbon */}
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#141824]/10 pt-3">
          {brief.kpiStrip.map((kpi) => (
            <span
              key={kpi}
              className="rounded-lg border border-[#141824]/12 bg-[#FAF6EE] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#141824]"
            >
              {kpi}
            </span>
          ))}
          <span className="print-hide ml-auto text-[11px] text-[#4B5264]">{brief.cvPdfNote}</span>
        </div>
      </section>

      {/* Row 2: Two-Column Executive Layout Designed to Fit cleanly on 1440×900 AND 1 Page A4 */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* LEFT COLUMN: Vacancy Fit Matrix + Education & Languages */}
        <div className="space-y-4 lg:col-span-6">
          <section
            id="brief-skills"
            className="print-card rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm"
          >
            <h2 className="font-display text-base font-bold text-[#141824]">
              {brief.fitMatrixTitle}
            </h2>
            <div className="mt-2.5 divide-y divide-[#141824]/10">
              {brief.fitMatrixRows.map((row) => (
                <div
                  key={row.requirement}
                  className="flex flex-col justify-between gap-1 py-2 text-xs first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#141824]">{row.requirement}</p>
                    <p className="text-[11px] text-[#4B5264]">{row.note}</p>
                  </div>
                  <a
                    href={row.proofHref}
                    target={row.proofHref.startsWith("http") ? "_blank" : undefined}
                    rel={row.proofHref.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold text-[#9A5200] hover:underline"
                  >
                    <span>{row.proofLabel}</span>
                    <ArrowUpRight className="print-hide h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>
          </section>

          <section
            id="brief-education"
            className="print-card rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm"
          >
            <div className="grid gap-4 sm:grid-cols-12">
              <div className="space-y-2 sm:col-span-7">
                <h2 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#141824]">
                  <GraduationCap className="h-4 w-4 text-[#9A5200]" />
                  <span>{brief.sectionTitles.education}</span>
                </h2>
                <div className="space-y-2">
                  {educationItems.map((edu) => (
                    <div key={edu.title} className="text-xs">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-bold text-[#141824]">{edu.title}</span>
                        <span className="shrink-0 font-mono text-[10px] text-[#4B5264]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#9A5200]">{edu.org}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-[#141824]/10 pt-3 sm:col-span-5 sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
                <h2 className="font-display text-sm font-bold text-[#141824]">
                  {brief.sectionTitles.languages}
                </h2>
                <ul className="space-y-1 text-xs">
                  {goalsAndAbout.languages.map((lang) => (
                    <li key={lang.name} className="flex items-center justify-between">
                      <span className="font-medium text-[#141824]">{lang.name}</span>
                      <span className="font-mono text-[11px] text-[#4B5264]">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="print-card rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm">
            <h2 className="font-display text-sm font-bold text-[#141824]">
              {brief.sectionTitles.skills}
            </h2>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {brief.skillGroups.map((group) => (
                <div key={group.title} className="text-[11px]">
                  <p className="font-bold text-[#141824]">{group.title}</p>
                  <p className="mt-0.5 text-[#374151]">{group.items}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#9A5200]">{group.provenIn}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Three Key Projects + Experience & 4 Verifiable Certificates (Zero Repeats) */}
        <div className="space-y-4 lg:col-span-6">
          <section id="brief-projects" className="space-y-2.5">
            <h2 className="font-display text-base font-bold text-[#141824]">
              {brief.sectionTitles.keyProjects}
            </h2>
            {brief.keyProjects.map((project) => {
              const isExpanded = Boolean(expandedIds[project.id]);
              const isHashProof = project.proofUrl.startsWith("#");

              return (
                <article
                  key={project.id}
                  className="print-card rounded-2xl border border-[#141824]/12 bg-white p-3.5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#141824]">
                        {project.title}
                      </h3>
                      <p className="font-mono text-[10px] text-[#4B5264]">{project.period}</p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#FFB45B]/55 bg-[#FFF6E8] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#7A4100]">
                      {project.badge}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#1F2937]">
                    {project.oneLineContribution}
                  </p>

                  <div className="print-hide mt-2 flex flex-wrap items-center gap-3 text-[11px]">
                    {isHashProof ? (
                      <button
                        type="button"
                        onClick={() => onSwitchToPortfolio(project.proofUrl.slice(1))}
                        className="inline-flex items-center gap-1 font-semibold text-[#9A5200] hover:underline"
                      >
                        <span>{project.proofLabel}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    ) : (
                      <a
                        href={project.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#9A5200] hover:underline"
                      >
                        <span>{project.proofLabel}</span>
                      </a>
                    )}

                    {project.secondaryProofUrl && project.secondaryProofLabel && (
                      <a
                        href={project.secondaryProofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#4B5264] hover:text-[#141824] hover:underline"
                      >
                        {project.secondaryProofLabel}
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleDetails(project.id)}
                      aria-expanded={isExpanded}
                      className="ml-auto inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-medium text-[#4B5264] hover:bg-[#FAF6EE]"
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
                    <ul className="mt-2 space-y-1 border-t border-[#141824]/10 pt-2 text-[11px] text-[#374151]">
                      {project.details.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </section>

          <section
            id="brief-experience"
            className="print-card rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm"
          >
            <h2 className="font-display text-sm font-bold text-[#141824]">
              {brief.sectionTitles.experience}
            </h2>
            <div className="mt-2 space-y-2.5">
              {brief.experience.map((exp) => (
                <div key={exp.id} className="text-xs">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-[#141824]">
                      {exp.title}{" "}
                      <span className="font-normal text-[#9A5200]">· {exp.org}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-[#4B5264]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#374151]">{exp.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="print-card rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm">
            <h2 className="font-display text-sm font-bold text-[#141824]">
              {brief.sectionTitles.certificates}
            </h2>
            <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {timelineSection.certs.map((cert) => (
                <a
                  key={cert.url}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-transition flex items-center justify-between gap-2 rounded-lg border border-[#141824]/10 bg-[#FAF6EE]/70 px-2.5 py-1.5 text-[11px] hover:border-[#FFB45B]"
                >
                  <span className="truncate font-semibold text-[#141824]">{cert.title}</span>
                  <span className="shrink-0 font-mono text-[10px] font-bold text-[#9A5200]">
                    {timelineSection.verifyLabel} ↗
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
