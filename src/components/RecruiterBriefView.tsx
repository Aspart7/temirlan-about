"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileDown,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Printer,
  Send,
} from "lucide-react";
import {
  getCvPath,
  getDefaultCvLang,
  type CvLang,
  type Locale,
  type LocaleContent,
} from "@/data/profile";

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

  const cvLang: CvLang = cvLangOverride ?? getDefaultCvLang(locale);
  const cvHref = getCvPath(cvLang);
  const { brief, timelineSection, goalsAndAbout } = content;

  const toggleDetails = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = () => {
    onCopyBriefLink();
    setLinkCopiedJustNow(true);
    window.setTimeout(() => setLinkCopiedJustNow(false), 1800);
  };

  const educationItems = timelineSection.items.filter((item) => item.kind === "education");

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:space-y-8 sm:px-6 sm:py-8 print-stack">
      {/* Above-the-fold HR Summary Header Card */}
      <section className="print-card rounded-3xl border border-[#141824]/12 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="order-2 flex-1 space-y-2.5 sm:order-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFB45B]/55 bg-[#FFF6E8] px-3 py-1 text-xs font-medium text-[#7A4100]">
              <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
              <span>{brief.statusBadge}</span>
            </span>

            <h1 className="font-display text-3xl font-bold tracking-tight text-[#141824] sm:text-4xl">
              {brief.name}
            </h1>

            <p className="text-sm font-semibold text-[#9A5200] sm:text-base">
              {brief.roleTitle}
            </p>

            <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
              {brief.intro}
            </p>

            <p className="inline-flex items-center gap-1.5 text-xs text-[#4B5264]">
              <MapPin className="h-3.5 w-3.5 text-[#9A5200]" />
              <span>{brief.location}</span>
              <span className="print-only">
                {" · "}tamerlanrakhim135@gmail.com · t.me/yobxes · github.com/Aspart7
              </span>
            </p>
          </div>

          <div className="order-1 shrink-0 sm:order-2">
            <div className="relative aspect-[4/5] w-24 overflow-hidden rounded-2xl border border-[#141824]/15 bg-[#FAF6EE] sm:w-28">
              <Image
                src="/avatar.jpg"
                alt="Temirlan Rakhym"
                width={224}
                height={280}
                className="h-full w-full object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>

        {/* Action Row: Download CV (with explicit RU/EN), Print/Save PDF, Contact, View Projects, Copy Link */}
        <div className="print-hide mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#141824]/10 pt-5">
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#141824]/15 bg-[#FAF6EE] p-1">
            <a
              href={cvHref}
              download={cvLang === "en" ? "Temirlan_Rakhym_CV_EN.pdf" : "Temirlan_Rakhym_CV_RU.pdf"}
              className="ui-transition inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#FFB45B] px-3.5 py-2 text-xs font-bold text-[#141824] hover:bg-[#ffc37a]"
            >
              <FileDown className="h-4 w-4" />
              <span>
                {brief.downloadCvBtn} (PDF · {cvLang.toUpperCase()})
              </span>
            </a>

            <div className="inline-flex items-center gap-1 px-1" role="group" aria-label={brief.cvLangLabel}>
              <button
                type="button"
                onClick={() => setCvLangOverride("ru")}
                aria-pressed={cvLang === "ru"}
                className={`ui-transition min-h-[34px] rounded-md px-2 py-1 font-mono text-xs font-semibold ${
                  cvLang === "ru"
                    ? "bg-[#141824] text-[#FAF6EE]"
                    : "text-[#4B5264] hover:bg-[#141824]/10"
                }`}
              >
                RU
              </button>
              <button
                type="button"
                onClick={() => setCvLangOverride("en")}
                aria-pressed={cvLang === "en"}
                className={`ui-transition min-h-[34px] rounded-md px-2 py-1 font-mono text-xs font-semibold ${
                  cvLang === "en"
                    ? "bg-[#141824] text-[#FAF6EE]"
                    : "text-[#4B5264] hover:bg-[#141824]/10"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="ui-transition inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
          >
            <Printer className="h-3.5 w-3.5 text-[#9A5200]" />
            <span>{brief.printPdfBtn}</span>
          </button>

          <a
            href="#hr-contact"
            className="ui-transition inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
          >
            <Send className="h-3.5 w-3.5 text-[#9A5200]" />
            <span>{brief.contactBtn}</span>
          </a>

          <button
            type="button"
            onClick={() => onSwitchToPortfolio("funnellens-demo")}
            className="ui-transition inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
          >
            <span>{brief.projectsBtn}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#9A5200]" />
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="ui-transition inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
          >
            {linkCopiedJustNow ? (
              <Check className="h-3.5 w-3.5 text-emerald-700" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[#4B5264]" />
            )}
            <span>{brief.copyLinkBtn}</span>
          </button>
        </div>

        {/* Direct Links Bar + Honest Note About PDF vs Web Print */}
        <div className="print-hide mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <a
            href="https://t.me/yobxes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-[#9A5200] hover:underline"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Telegram @yobxes</span>
          </a>
          <span className="text-[#141824]/20">·</span>
          <a
            href="mailto:tamerlanrakhim135@gmail.com"
            className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-[#141824] hover:text-[#9A5200] hover:underline"
          >
            <Mail className="h-3.5 w-3.5 text-[#9A5200]" />
            <span>tamerlanrakhim135@gmail.com</span>
          </a>
          <span className="text-[#141824]/20">·</span>
          <a
            href="https://github.com/Aspart7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-[#141824] hover:text-[#9A5200] hover:underline"
          >
            <Github className="h-3.5 w-3.5 text-[#9A5200]" />
            <span>github.com/Aspart7</span>
          </a>
        </div>

        <p className="print-hide mt-2.5 text-xs text-[#4B5264]">{brief.cvPdfNote}</p>
      </section>

      {/* Key 3 Projects Right Below */}
      <section id="brief-projects" className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#141824]">
          {brief.sectionTitles.keyProjects}
        </h2>

        <div className="grid gap-3.5">
          {brief.keyProjects.map((project) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            const isHashProof = project.proofUrl.startsWith("#");

            return (
              <article
                key={project.id}
                className="print-card rounded-2xl border border-[#141824]/12 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#141824]">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-[#4B5264]">{project.period}</p>
                  </div>
                  <span className="self-start rounded-full border border-[#FFB45B]/55 bg-[#FFF6E8] px-3 py-1 font-mono text-xs font-semibold text-[#7A4100]">
                    {project.badge}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#1F2937]">
                  {project.oneLineContribution}
                </p>

                {project.teamContext && (
                  <p className="mt-1.5 text-xs font-medium text-[#4B5264]">
                    {project.teamContext}
                  </p>
                )}

                <div className="print-hide mt-3 flex flex-wrap items-center gap-3 text-xs">
                  {isHashProof ? (
                    <button
                      type="button"
                      onClick={() => onSwitchToPortfolio(project.proofUrl.slice(1))}
                      className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-[#9A5200] hover:underline"
                    >
                      <span>{project.proofLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <a
                      href={project.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-[#9A5200] hover:underline"
                    >
                      <span>{project.proofLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.secondaryProofUrl && project.secondaryProofLabel && (
                    <a
                      href={project.secondaryProofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 font-mono text-[#4B5264] hover:text-[#141824] hover:underline"
                    >
                      <span>{project.secondaryProofLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleDetails(project.id)}
                    aria-expanded={isExpanded}
                    className="ml-auto inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 py-1 font-medium text-[#4B5264] hover:bg-[#FAF6EE] hover:text-[#141824]"
                  >
                    <span>
                      {isExpanded
                        ? brief.sectionTitles.detailsClose
                        : brief.sectionTitles.detailsOpen}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <ul className="mt-3 space-y-1.5 border-t border-[#141824]/10 pt-3 text-xs leading-relaxed text-[#374151]">
                    {project.details.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A5200]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Experience & Audit Bot + Skills */}
      <section id="brief-experience" className="grid gap-6 md:grid-cols-12">
        <div className="space-y-3 md:col-span-6">
          <h2 className="font-display text-xl font-bold text-[#141824]">
            {brief.sectionTitles.experience}
          </h2>
          <div className="space-y-3">
            {brief.experience.map((exp) => {
              const isExpanded = Boolean(expandedIds[exp.id]);
              return (
                <article
                  key={exp.id}
                  className="print-card rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#141824]">
                      {exp.title}
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-[#4B5264]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#9A5200]">{exp.org}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#374151] sm:text-sm">
                    {exp.summary}
                  </p>
                  <div className="print-hide mt-2.5 flex items-center gap-3 text-xs">
                    {exp.proofUrl && exp.proofLabel && (
                      <a
                        href={exp.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#9A5200] hover:underline"
                      >
                        <span>{exp.proofLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleDetails(exp.id)}
                      aria-expanded={isExpanded}
                      className="ml-auto inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2 py-1 font-medium text-[#4B5264] hover:bg-[#FAF6EE] hover:text-[#141824]"
                    >
                      <span>
                        {isExpanded
                          ? brief.sectionTitles.detailsClose
                          : brief.sectionTitles.detailsOpen}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  {isExpanded && (
                    <ul className="mt-2.5 space-y-1 border-t border-[#141824]/10 pt-2.5 text-xs text-[#374151]">
                      {exp.details.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div id="brief-skills" className="space-y-3 md:col-span-6">
          <h2 className="font-display text-xl font-bold text-[#141824]">
            {brief.sectionTitles.skills}
          </h2>
          <div className="print-card space-y-3 rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm">
            {brief.skillGroups.map((group) => (
              <div
                key={group.title}
                className="border-b border-[#141824]/10 pb-3 last:border-b-0 last:pb-0"
              >
                <p className="text-sm font-bold text-[#141824]">{group.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#374151]">{group.items}</p>
                <p className="mt-1 font-mono text-[11px] text-[#9A5200]">
                  {brief.sectionTitles.provenLabel} {group.provenIn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education + Languages */}
      <section id="brief-education" className="grid gap-6 md:grid-cols-12">
        <div className="space-y-3 md:col-span-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#141824]">
            <GraduationCap className="h-5 w-5 text-[#9A5200]" />
            <span>{brief.sectionTitles.education}</span>
          </h2>
          <div className="print-card space-y-3 rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm">
            {educationItems.map((edu) => (
              <div
                key={edu.title}
                className="border-b border-[#141824]/10 pb-3 last:border-b-0 last:pb-0"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-bold text-[#141824]">{edu.title}</p>
                  <span className="shrink-0 font-mono text-xs text-[#4B5264]">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs font-medium text-[#9A5200]">{edu.org}</p>
                <p className="mt-1 text-xs text-[#4B5264]">{edu.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 md:col-span-5">
          <h2 className="font-display text-xl font-bold text-[#141824]">
            {brief.sectionTitles.languages}
          </h2>
          <div className="print-card rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm">
            <ul className="space-y-2.5">
              {goalsAndAbout.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-center justify-between border-b border-[#141824]/10 pb-2 text-xs last:border-b-0 last:pb-0 sm:text-sm"
                >
                  <span className="font-semibold text-[#141824]">{lang.name}</span>
                  <span className="font-mono text-xs text-[#4B5264]">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Verifiable Certificates */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#141824]">
          <Award className="h-5 w-5 text-[#9A5200]" />
          <span>{brief.sectionTitles.certificates}</span>
        </h2>
        <div className="print-card grid gap-2.5 rounded-2xl border border-[#141824]/12 bg-white p-4 shadow-sm sm:grid-cols-2">
          {timelineSection.certs.map((cert) => (
            <a
              key={cert.url}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-transition group flex min-h-[52px] items-center justify-between gap-2 rounded-xl border border-[#141824]/12 bg-[#FAF6EE]/65 p-3 hover:border-[#FFB45B]"
            >
              <div>
                <p className="text-xs font-semibold text-[#141824] group-hover:text-[#9A5200]">
                  {cert.title}
                </p>
                <p className="text-[11px] text-[#4B5264]">
                  {cert.issuer} · {cert.date}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#9A5200]">
                {timelineSection.verifyLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Contact & Switch Back to Portfolio */}
      <section
        id="hr-contact"
        className="print-card print-hide flex flex-col justify-between gap-4 rounded-2xl border border-[#141824]/12 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
      >
        <div>
          <h2 className="font-display text-lg font-bold text-[#141824]">
            {brief.sectionTitles.contact}
          </h2>
          <p className="mt-0.5 text-xs text-[#4B5264]">{brief.contactSub}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="https://t.me/yobxes"
            target="_blank"
            rel="noopener noreferrer"
            className="ui-transition inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#FFB45B] px-4 py-2 text-xs font-bold text-[#141824] hover:bg-[#ffc37a]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>@yobxes</span>
          </a>
          <a
            href="mailto:tamerlanrakhim135@gmail.com"
            className="ui-transition inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#141824]/18 bg-[#FAF6EE] px-3.5 py-2 font-mono text-xs text-[#141824] hover:border-[#9A5200]"
          >
            <Mail className="h-3.5 w-3.5 text-[#9A5200]" />
            <span>Email</span>
          </a>
          <button
            type="button"
            onClick={() => onSwitchToPortfolio()}
            className="ui-transition inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#141824]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#141824] hover:bg-[#FAF6EE]"
          >
            <span>{brief.portfolioSwitchBtn}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#9A5200]" />
          </button>
        </div>
      </section>
    </div>
  );
}
