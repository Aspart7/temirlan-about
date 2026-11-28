"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Copy, ExternalLink, Globe, Search, X } from "lucide-react";
import {
  buildDeepLinkReportUrl,
  LOCALES,
  type Locale,
  type LocaleContent,
} from "@/data/profile";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  content: LocaleContent;
  locale: Locale;
  onSelectLocale: (next: Locale) => void;
  onCopyEmail: () => void;
  onCopyTelegram: () => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  kind: "section" | "locale" | "action";
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  content,
  locale,
  onSelectLocale,
  onCopyEmail,
  onCopyTelegram,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (hash: string) => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      onClose();
    };

    const sectionItems: CommandAction[] = [
      {
        id: "sec-funnellens",
        group: content.palette.sectionsGroup,
        label: content.nav.funnellens,
        kind: "section",
        run: () => jump("funnellens-demo"),
      },
      {
        id: "sec-decentrathon",
        group: content.palette.sectionsGroup,
        label: content.nav.decentrathon,
        kind: "section",
        run: () => jump("decentrathon"),
      },
      {
        id: "sec-projects",
        group: content.palette.sectionsGroup,
        label: content.nav.projects,
        kind: "section",
        run: () => jump("projects"),
      },
      {
        id: "sec-education",
        group: content.palette.sectionsGroup,
        label: content.nav.education,
        kind: "section",
        run: () => jump("education"),
      },
    ];

    const localeItems: CommandAction[] = LOCALES.map((item) => ({
      id: `lang-${item.code}`,
      group: content.palette.languagesGroup,
      label: `${item.native} (${item.label})${item.code === locale ? " ✓" : ""}`,
      kind: "locale",
      run: () => {
        onSelectLocale(item.code);
        onClose();
      },
    }));

    const quickActions: CommandAction[] = [
      {
        id: "act-email",
        group: content.palette.actionsGroup,
        label: content.palette.copyEmail,
        kind: "action",
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "act-tg",
        group: content.palette.actionsGroup,
        label: content.palette.copyTelegram,
        kind: "action",
        run: () => {
          onCopyTelegram();
          onClose();
        },
      },
      {
        id: "act-fl",
        group: content.palette.actionsGroup,
        label: content.palette.openFullReport,
        kind: "action",
        run: () => {
          window.open(buildDeepLinkReportUrl(locale), "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-gh",
        group: content.palette.actionsGroup,
        label: content.palette.openGithub,
        kind: "action",
        run: () => {
          window.open("https://github.com/Aspart7", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    return [...sectionItems, ...localeItems, ...quickActions];
  }, [content, locale, onClose, onCopyEmail, onCopyTelegram, onSelectLocale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#060912]/70 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#F4F0E8]/15 bg-[#161E31] text-[#F4F0E8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#F4F0E8]/10 px-4 py-3">
          <Search className="h-4 w-4 text-[#B5B1A7]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={content.palette.placeholder}
            className="w-full bg-transparent text-sm text-[#F4F0E8] placeholder:text-[#8E8B82] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#B5B1A7] hover:bg-[#1C263D] hover:text-[#F4F0E8]"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-[#B5B1A7]">
              {content.palette.empty}
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.run}
                className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[#F4F0E8] transition hover:bg-[#FFB45B]/15 hover:text-[#FFB45B]"
              >
                <span className="flex items-center gap-2.5">
                  {item.kind === "locale" ? (
                    <Globe className="h-4 w-4 text-[#FFB45B]" />
                  ) : item.id === "act-gh" || item.id === "act-fl" ? (
                    <ExternalLink className="h-4 w-4 text-[#B5B1A7]" />
                  ) : item.kind === "action" ? (
                    <Copy className="h-4 w-4 text-[#B5B1A7]" />
                  ) : (
                    <ArrowRight className="h-4 w-4 text-[#B5B1A7]" />
                  )}
                  <span>{item.label}</span>
                </span>
                <span className="font-mono text-[11px] font-medium text-[#8E8B82]">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#F4F0E8]/10 bg-[#101625] px-4 py-2 text-[11px] text-[#B5B1A7]">
          <span>Temirlan Rakhym</span>
          <span className="font-mono">{content.palette.closeHint}</span>
        </div>
      </div>
    </div>
  );
}
