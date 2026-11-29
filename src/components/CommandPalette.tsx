"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FileDown,
  Globe,
  Layers,
  Printer,
  Search,
  X,
} from "lucide-react";
import {
  buildDeepLinkReportUrl,
  buildPreReleaseDemoUrl,
  getCvPath,
  LOCALES,
  type Locale,
  type LocaleContent,
  type ViewMode,
} from "@/data/profile";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  content: LocaleContent;
  locale: Locale;
  view: ViewMode;
  onSelectLocale: (next: Locale) => void;
  onSelectView: (next: ViewMode, sectionId?: string) => void;
  onCopyEmail: () => void;
  onCopyBriefLink: () => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  kind: "mode" | "section" | "resume" | "contact" | "locale";
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  content,
  locale,
  view,
  onSelectLocale,
  onSelectView,
  onCopyEmail,
  onCopyBriefLink,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [highlightedIdx, setHighlightedIdx] = useState(0);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setHighlightedIdx(0);
    }
  }, [open]);

  const actions = useMemo<CommandAction[]>(() => {
    const { palette } = content;

    const triggerDownload = (lang: "ru" | "en") => {
      const a = document.createElement("a");
      a.href = getCvPath(lang);
      a.download = lang === "en" ? "Temirlan_Rakhym_CV_EN.pdf" : "Temirlan_Rakhym_CV_RU.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      onClose();
    };

    const modeItems: CommandAction[] = [
      {
        id: "mode-portfolio",
        group: palette.groups.mode,
        label: `${palette.items.switchPortfolio}${view === "portfolio" ? " ✓" : ""}`,
        kind: "mode",
        run: () => {
          onSelectView("portfolio");
          onClose();
        },
      },
      {
        id: "mode-brief",
        group: palette.groups.mode,
        label: `${palette.items.switchBrief}${view === "brief" ? " ✓" : ""}`,
        kind: "mode",
        run: () => {
          onSelectView("brief");
          onClose();
        },
      },
    ];

    const projectItems: CommandAction[] = [
      {
        id: "proj-funnellens",
        group: palette.groups.projects,
        label: palette.items.jumpFunnellens,
        kind: "section",
        run: () => {
          onSelectView("portfolio", "hero-stage");
          onClose();
        },
      },
      {
        id: "proj-prerelease-live",
        group: palette.groups.projects,
        label: content.preReleaseDemo.openFullReportLabel,
        kind: "contact",
        run: () => {
          window.open(buildPreReleaseDemoUrl("logic", "original", locale), "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "proj-activity",
        group: palette.groups.projects,
        label: palette.items.jumpActivity,
        kind: "section",
        run: () => {
          onSelectView("portfolio", "engineering-activity");
          onClose();
        },
      },
      {
        id: "proj-dom-pipeline",
        group: palette.groups.projects,
        label: palette.items.jumpDomPipeline,
        kind: "section",
        run: () => {
          onSelectView("portfolio", "dom-mapping");
          onClose();
        },
      },
      {
        id: "proj-full-report",
        group: palette.groups.projects,
        label: palette.items.openFullReport,
        kind: "contact",
        run: () => {
          window.open(buildDeepLinkReportUrl(locale), "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "proj-decentrathon",
        group: palette.groups.projects,
        label: palette.items.jumpDecentrathon,
        kind: "section",
        run: () => {
          onSelectView("portfolio", "decentrathon");
          onClose();
        },
      },
      {
        id: "proj-security",
        group: palette.groups.projects,
        label: palette.items.jumpSecurity,
        kind: "section",
        run: () => {
          onSelectView("portfolio", "security-auditor");
          onClose();
        },
      },
      {
        id: "proj-timeline",
        group: palette.groups.projects,
        label: palette.items.jumpTimeline,
        kind: "section",
        run: () => {
          onSelectView("portfolio", "timeline");
          onClose();
        },
      },
    ];

    const resumeItems: CommandAction[] = [
      {
        id: "cv-download-ru",
        group: palette.groups.resume,
        label: palette.items.downloadCvRu,
        kind: "resume",
        run: () => triggerDownload("ru"),
      },
      {
        id: "cv-download-en",
        group: palette.groups.resume,
        label: palette.items.downloadCvEn,
        kind: "resume",
        run: () => triggerDownload("en"),
      },
      {
        id: "cv-print",
        group: palette.groups.resume,
        label: palette.items.printPdf,
        kind: "resume",
        run: () => {
          onSelectView("brief");
          onClose();
          window.setTimeout(() => window.print(), 240);
        },
      },
      {
        id: "cv-copy-link",
        group: palette.groups.resume,
        label: palette.items.copyBriefLink,
        kind: "resume",
        run: () => {
          onCopyBriefLink();
          onClose();
        },
      },
      {
        id: "cv-brief-projects",
        group: palette.groups.resume,
        label: palette.items.jumpBriefProjects,
        kind: "section",
        run: () => {
          onSelectView("brief", "brief-projects");
          onClose();
        },
      },
      {
        id: "cv-brief-experience",
        group: palette.groups.resume,
        label: palette.items.jumpBriefExperience,
        kind: "section",
        run: () => {
          onSelectView("brief", "brief-experience");
          onClose();
        },
      },
      {
        id: "cv-brief-education",
        group: palette.groups.resume,
        label: palette.items.jumpBriefEducation,
        kind: "section",
        run: () => {
          onSelectView("brief", "brief-education");
          onClose();
        },
      },
    ];

    const contactItems: CommandAction[] = [
      {
        id: "cnt-tg",
        group: palette.groups.contacts,
        label: palette.items.openTelegram,
        kind: "contact",
        run: () => {
          window.open("https://t.me/yobxes", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "cnt-mailto",
        group: palette.groups.contacts,
        label: palette.items.sendEmail,
        kind: "contact",
        run: () => {
          window.location.href = "mailto:tamerlanrakhim135@gmail.com";
          onClose();
        },
      },
      {
        id: "cnt-copy-email",
        group: palette.groups.contacts,
        label: palette.items.copyEmail,
        kind: "resume",
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "cnt-gh",
        group: palette.groups.contacts,
        label: palette.items.openGithub,
        kind: "contact",
        run: () => {
          window.open("https://github.com/Aspart7", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    const localeItems: CommandAction[] = LOCALES.map((item) => ({
      id: `lang-${item.code}`,
      group: palette.groups.languages,
      label: `${item.native} (${item.label})${item.code === locale ? " ✓" : ""}`,
      kind: "locale",
      run: () => {
        onSelectLocale(item.code);
        onClose();
      },
    }));

    return [...modeItems, ...projectItems, ...resumeItems, ...contactItems, ...localeItems];
  }, [content, locale, onClose, onCopyBriefLink, onCopyEmail, onSelectLocale, onSelectView, view]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setHighlightedIdx(0);
  }, [query]);

  if (!open) return null;

  const isBrief = view === "brief";

  return (
    <div
      className="print-hide fixed inset-0 z-50 flex items-start justify-center bg-[#060912]/70 px-4 pt-16 backdrop-blur-sm sm:pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={content.palette.dialogLabel}
    >
      <div
        className={`palette-pop w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl ${
          isBrief
            ? "border-[#141824]/15 bg-white text-[#141824]"
            : "border-[#F4F0E8]/15 bg-[#151D30] text-[#F4F0E8]"
        }`}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (filtered.length === 0) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setHighlightedIdx((prev) => (prev + 1) % filtered.length);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlightedIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
          } else if (e.key === "Enter" && filtered[highlightedIdx]) {
            e.preventDefault();
            filtered[highlightedIdx].run();
          }
        }}
      >
        <div
          className={`flex items-center gap-3 border-b px-4 py-3 ${
            isBrief ? "border-[#141824]/10" : "border-[#F4F0E8]/10"
          }`}
        >
          <Search className={`h-4 w-4 ${isBrief ? "text-[#4B5264]" : "text-[#B5B1A7]"}`} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={content.palette.placeholder}
            className={`w-full bg-transparent text-sm focus:outline-none ${
              isBrief
                ? "text-[#141824] placeholder:text-[#6B7280]"
                : "text-[#F4F0E8] placeholder:text-[#8E8B82]"
            }`}
          />
          <button
            type="button"
            onClick={onClose}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${
              isBrief
                ? "text-[#4B5264] hover:bg-[#FAF6EE] hover:text-[#141824]"
                : "text-[#B5B1A7] hover:bg-[#1C2740] hover:text-[#F4F0E8]"
            }`}
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p
              className={`px-3 py-6 text-center text-sm ${
                isBrief ? "text-[#4B5264]" : "text-[#B5B1A7]"
              }`}
            >
              {content.palette.empty}
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === highlightedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHighlightedIdx(idx)}
                  onClick={item.run}
                  style={{
                    animationDelay: `${Math.min(idx * 18, 120)}ms`,
                  }}
                  className={`ui-transition slice-layer-1 flex min-h-[42px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm active:scale-[0.99] ${
                    isBrief
                      ? active
                        ? "bg-[#FFF6E8] text-[#9A5200]"
                        : "text-[#141824] hover:bg-[#FAF6EE]"
                      : active
                        ? "bg-[#FFB45B]/15 text-[#FFB45B]"
                        : "text-[#F4F0E8] hover:bg-[#FFB45B]/15 hover:text-[#FFB45B]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {item.kind === "mode" ? (
                      <Layers className="h-4 w-4 shrink-0 text-[#FFB45B]" />
                    ) : item.kind === "locale" ? (
                      <Globe className="h-4 w-4 shrink-0 text-[#FFB45B]" />
                    ) : item.id === "cv-download-ru" || item.id === "cv-download-en" ? (
                      <FileDown className="h-4 w-4 shrink-0 text-[#FFB45B]" />
                    ) : item.id === "cv-print" ? (
                      <Printer className="h-4 w-4 shrink-0 text-[#FFB45B]" />
                    ) : item.kind === "contact" ? (
                      <ExternalLink className="h-4 w-4 shrink-0 opacity-75" />
                    ) : item.kind === "resume" ? (
                      <Copy className="h-4 w-4 shrink-0 opacity-75" />
                    ) : (
                      <ArrowRight className="h-4 w-4 shrink-0 opacity-75" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span
                    className={`shrink-0 font-mono text-[11px] font-medium ${
                      isBrief ? "text-[#6B7280]" : "text-[#8E8B82]"
                    }`}
                  >
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div
          className={`flex items-center justify-between border-t px-4 py-2 text-[11px] ${
            isBrief
              ? "border-[#141824]/10 bg-[#FAF6EE] text-[#4B5264]"
              : "border-[#F4F0E8]/10 bg-[#0D1321] text-[#B5B1A7]"
          }`}
        >
          <span>Temirlan Rakhym</span>
          <span className="font-mono">↑↓ · Enter · {content.palette.closeHint}</span>
        </div>
      </div>
    </div>
  );
}
