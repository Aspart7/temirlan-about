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
    <div className="slice-layer-1 print-stack mx-auto max-w-[1380px] space-y-3 px-4 py-3 sm:px-6 sm:py-4">
      {/* Compact Header Summary Card */}
      <section className="print-card rounded-2xl border border-[#141824]/12 bg-white p-3.5 shadow-sm sm:p-4">
        <div className="print-header-row flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3.5">
            <div
              style={{ viewTransitionName: "candidate-portrait" } as React.CSSProperties}
              className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-xl border border-[#141824]/15 bg-[#FAF6EE] sm:w-16"
            >
              <Image
                src="/avatar.jpg"
                alt="Temirlan Rakhym"
                width={160}
                height={200}
                className="h-full w-full object-cover object-top"
                priority
              />
            </div>

            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB45B]/55 bg-[#FFF6E8] px-2 py-0.5 text-[11px] font-medium text-[#7A4100]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  <span>{brief.statusBadge}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#4B5264]">
                  <MapPin className="h-3 w-3 text-[#9A5200]" />
                  <span>{brief.location}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <h1
                  style={{ viewTransitionName: "candidate-name" } as React.CSSProperties}
                  className="font-display text-2xl font-bold tracking-tight text-[#141824]"
                >
                  {brief.name}
                </h1>
                <p className="text-xs font-semibold text-[#9A5200] sm:text-sm">
                  {brief.roleTitle}
                </p>
              </div>

              <p className="max-w-2xl text-xs leading-snug text-[#374151]">{brief.intro}</p>

              <p className="print-only font-mono text-[9.5px] text-[#374151]">
                tamerlanrakhim135@gmail.com · t.me/yobxes · github.com/Aspart7
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 self-start lg:self-center">
            <div className="print-hide flex flex-wrap gap-1.5 lg:max-w-[440px] lg:justify-end">
              <div className="inline-flex items-center gap-1 rounded-xl border border-[#141824]/15 bg-[#FAF6EE] p-0.5">
                <a
                  href={cvHref}
                  download={cvLang === "en" ? "Temirlan_Rakhym_CV_EN.pdf" : "Temirlan_Rakhym_CV_RU.pdf"}
                  className="ui-transition inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#FFB45B] px-2.5 py-1 text-xs font-bold text-[#141824] hover:bg-[#ffc37a]"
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
                  className={`min-h-[30px] rounded-md px-2 font-mono text-[10px] font-bold ${
                    cvLang === "ru" ? "bg-[#141824] text-[#FAF6EE]" : "text-[#4B5264]"
                  }`}
                >
                  RU
                </button>
                <button
                  type="button"
                  onClick={() => setCvLangOverride("en")}
                  aria-pressed={cvLang === "en"}
                  className={`min-h-[30px] rounded-md px-2 font-mono text-[10px] font-bold ${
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
                className="ui-transition inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-2.5 py-1 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
              >
                <Send className="h-3.5 w-3.5 text-[#9A5200]" />
                <span>{brief.contactBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="ui-transition inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-2.5 py-1 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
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
                className="ui-transition inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-2.5 py-1 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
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
                className="ui-transition inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-2.5 py-1 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
              >
                <Printer className="h-3.5 w-3.5 text-[#9A5200]" />
                <span>{brief.printPdfBtn}</span>
              </button>

              <a
                href="https://github.com/Aspart7"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-transition inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-[#141824]/18 bg-white px-2.5 py-1 font-mono text-xs text-[#141824] hover:bg-[#FAF6EE]"
              >
                <Github className="h-3.5 w-3.5 text-[#9A5200]" />
                <span>@Aspart7</span>
              </a>
            </div>

            {/* Scannable Vector QR Code to Portfolio */}
            <div
              data-testid="brief-qr-code"
              className="print-qr-only flex shrink-0 flex-col items-center rounded-xl border border-[#141824]/15 bg-[#FAF6EE] p-1.5"
            >
              <svg
                viewBox={`0 0 ${qrMatrix.length} ${qrMatrix.length}`}
                className="h-12 w-12 sm:h-14 sm:w-14"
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

        {/* One-Line KPI Strip */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-[#141824]/10 pt-2">
          {brief.kpiStrip.map((kpi) => (
            <span
              key={kpi}
              className="rounded-md border border-[#141824]/12 bg-[#FAF6EE] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#141824]"
            >
              {kpi}
            </span>
          ))}
          <span className="print-hide ml-auto text-[10.5px] text-[#4B5264]">{brief.cvPdfNote}</span>
        </div>
      </section>

      {/* Single-Screen 3-Column Executive Bento on Desktop (fits within 1440×900 AND 1 Page A4) */}
      <div className="print-bento grid gap-3 lg:grid-cols-12">
        {/* COL 1: Role Fit Matrix */}
        <section
          id="brief-skills"
          className="print-card flex flex-col justify-between rounded-2xl border border-[#141824]/12 bg-white p-3.5 shadow-sm lg:col-span-4"
        >
          <div>
            <h2 className="font-display text-sm font-bold text-[#141824]">
              {brief.fitMatrixTitle}
            </h2>
            <div className="mt-2 divide-y divide-[#141824]/10">
              {brief.fitMatrixRows.map((row) => (
                <div key={row.requirement} className="py-2 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-xs">
                    <p className="font-semibold leading-snug text-[#141824]">{row.requirement}</p>
                    <a
                      href={row.proofHref}
                      target={row.proofHref.startsWith("http") ? "_blank" : undefined}
                      rel={row.proofHref.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex max-w-full shrink-0 items-center gap-0.5 font-mono text-[10.5px] font-bold text-[#9A5200] hover:underline"
                    >
                      <span>{row.proofLabel}</span>
                      <ArrowUpRight className="print-hide h-3 w-3" />
                    </a>
                  </div>
                  <p className="mt-0.5 text-[10.5px] text-[#4B5264]">{row.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 border-t border-[#141824]/10 pt-2.5">
            <h3 className="font-display text-xs font-bold text-[#141824]">
              {brief.sectionTitles.skills}
            </h3>
            <div className="mt-1.5 space-y-1.5">
              {brief.skillGroups.map((group) => (
                <p key={group.title} className="text-[11px] leading-snug text-[#374151]">
                  <span className="font-bold text-[#141824]">{group.title}:</span> {group.items}{" "}
                  <span className="font-mono text-[10px] text-[#9A5200]">({group.provenIn})</span>
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* COL 2: Three Key Projects + Practical Experience */}
        <div className="space-y-3 lg:col-span-4">
          <section
            id="brief-projects"
            className="print-card rounded-2xl border border-[#141824]/12 bg-white p-3.5 shadow-sm"
          >
            <h2 className="font-display text-sm font-bold text-[#141824]">
              {brief.sectionTitles.keyProjects}
            </h2>
            <div className="mt-2 divide-y divide-[#141824]/10">
              {brief.keyProjects.map((project) => {
                const isExpanded = Boolean(expandedIds[project.id]);
                const isHashProof = project.proofUrl.startsWith("#");

                return (
                  <article key={project.id} className="py-2 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xs font-bold text-[#141824] sm:text-sm">
                        {project.title}
                      </h3>
                      <span className="shrink-0 rounded-full border border-[#FFB45B]/55 bg-[#FFF6E8] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7A4100]">
                        {project.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#1F2937]">
                      {project.oneLineContribution}
                    </p>
                    <div className="print-hide mt-1 flex flex-wrap items-center gap-2.5 text-[10.5px]">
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
                      {project.secondaryProofUrl && project.secondaryProofLabel && (
                        <a
                          href={project.secondaryProofUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[#4B5264] hover:underline"
                        >
                          {project.secondaryProofLabel}
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleDetails(project.id)}
                        aria-expanded={isExpanded}
                        className="ml-auto inline-flex items-center gap-0.5 text-[#4B5264] hover:text-[#141824]"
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
                      <p className="mt-1 rounded bg-[#FAF6EE] px-2 py-1 text-[10.5px] text-[#374151]">
                        {project.details[0]}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          <section
            id="brief-experience"
            className="print-card rounded-2xl border border-[#141824]/12 bg-white p-3.5 shadow-sm"
          >
            <h2 className="font-display text-sm font-bold text-[#141824]">
              {brief.sectionTitles.experience}
            </h2>
            <div className="mt-2 space-y-2">
              {brief.experience.map((exp) => (
                <div key={exp.id} className="text-[11px] leading-snug">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-[#141824]">
                      {exp.title}{" "}
                      <span className="font-normal text-[#9A5200]">· {exp.org}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-[#4B5264]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[#374151]">{exp.summary}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* COL 3: Education + Languages + Verified Certificates */}
        <div className="print-col-span-2 space-y-3 lg:col-span-4">
          <section
            id="brief-education"
            className="print-card rounded-2xl border border-[#141824]/12 bg-white p-3.5 shadow-sm"
          >
            <h2 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#141824]">
              <GraduationCap className="h-4 w-4 text-[#9A5200]" />
              <span>{brief.sectionTitles.education}</span>
            </h2>
            <div className="mt-2 space-y-1.5">
              {educationItems.map((edu) => (
                <div key={edu.title} className="text-[11px] leading-snug">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-[#141824]">{edu.title}</span>
                    <span className="shrink-0 font-mono text-[10px] text-[#4B5264]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[#9A5200]">{edu.org}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 border-t border-[#141824]/10 pt-2.5">
              <h3 className="font-display text-xs font-bold text-[#141824]">
                {brief.sectionTitles.languages}
              </h3>
              <ul className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
                {goalsAndAbout.languages.map((lang) => (
                  <li key={lang.name} className="flex items-center justify-between gap-1">
                    <span className="font-medium text-[#141824]">{lang.name}</span>
                    <span className="font-mono text-[10px] text-[#4B5264]">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="print-card rounded-2xl border border-[#141824]/12 bg-white p-3.5 shadow-sm">
            <h2 className="font-display text-sm font-bold text-[#141824]">
              {brief.sectionTitles.certificates}
            </h2>
            <div className="mt-2 space-y-1.5">
              {timelineSection.certs.map((cert) => (
                <a
                  key={cert.url}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-transition flex items-center justify-between gap-2 rounded-lg border border-[#141824]/10 bg-[#FAF6EE]/70 px-2.5 py-1.5 text-[11px] hover:border-[#FFB45B]"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#141824]">{cert.title}</p>
                    <p className="text-[10px] text-[#4B5264]">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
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
