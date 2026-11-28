"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Command,
  Copy,
  Cpu,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { LOCALES, PROFILE_CONTENT, type Locale } from "@/data/profile";
import { CommandPalette } from "@/components/CommandPalette";
import { FunnelLensFormDemo } from "@/components/FunnelLensFormDemo";

interface PortfolioClientProps {
  initialLocale: Locale;
}

export function PortfolioClient({ initialLocale }: PortfolioClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const content = PROFILE_CONTENT[locale];

  const handleSelectLocale = useCallback((next: Locale) => {
    setLocale(next);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      window.history.replaceState({}, "", url.toString());
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  }, []);

  const copyEmail = useCallback(() => {
    void navigator.clipboard?.writeText("tamerlanrakhim135@gmail.com");
    showToast(content.hero.copiedEmail);
  }, [content.hero.copiedEmail, showToast]);

  const copyTelegram = useCallback(() => {
    void navigator.clipboard?.writeText("@yobxes");
    showToast(content.hero.copiedTelegram);
  }, [content.hero.copiedTelegram, showToast]);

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
    <div className="min-h-screen bg-[#101625] text-[#F4F0E8]">
      {/* Single Compact Navigation Row (No second mobile strip) */}
      <header className="sticky top-0 z-40 h-14 border-b border-[#F4F0E8]/10 bg-[#101625]/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 font-mono text-sm font-semibold text-[#F4F0E8]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#FFB45B]/50 bg-[#161E31] text-xs font-bold text-[#FFB45B]">
              TR
            </span>
            <span className="hidden sm:inline">temirlan.dev</span>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-[#B5B1A7] lg:flex">
            <a href="#funnellens-demo" className="transition hover:text-[#FFB45B]">
              {content.nav.funnellens}
            </a>
            <a href="#decentrathon" className="transition hover:text-[#FFB45B]">
              {content.nav.decentrathon}
            </a>
            <a href="#projects" className="transition hover:text-[#FFB45B]">
              {content.nav.projects}
            </a>
            <a href="#education" className="transition hover:text-[#FFB45B]">
              {content.nav.education}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-xl border border-[#F4F0E8]/15 bg-[#161E31] p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              {LOCALES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleSelectLocale(item.code)}
                  aria-pressed={locale === item.code}
                  className={`min-h-[34px] min-w-[34px] rounded-lg px-2 py-1 font-mono text-[11px] font-bold transition ${
                    locale === item.code
                      ? "bg-[#FFB45B] text-[#101625]"
                      : "text-[#B5B1A7] hover:text-[#F4F0E8]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#F4F0E8]/15 bg-[#161E31] px-2.5 py-1.5 text-xs font-semibold text-[#F4F0E8] transition hover:border-[#FFB45B]/50"
            >
              <Command className="h-3.5 w-3.5 text-[#FFB45B]" />
              <span className="hidden sm:inline">{content.nav.cmdHint}</span>
              <kbd className="hidden rounded bg-[#101625] px-1.5 py-0.5 font-mono text-[10px] text-[#B5B1A7] sm:inline">
                Ctrl+K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl space-y-12 px-4 py-6 sm:space-y-14 sm:px-6 sm:py-8">
        {/* Compact Asymmetric Dark Editorial Hero — Engineered so FunnelLens sits visibly in the viewport */}
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center lg:gap-10">
          <div className="order-2 space-y-4 sm:order-1 sm:col-span-8 lg:col-span-9">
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
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFB45B] px-5 py-2.5 text-sm font-bold text-[#101625] shadow-md transition hover:bg-[#ffc37a]"
              >
                <span>{content.hero.ctaPrimary}</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="https://t.me/yobxes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F4F0E8]/20 bg-[#161E31] px-4 py-2.5 text-sm font-semibold text-[#F4F0E8] transition hover:border-[#FFB45B]/50 hover:bg-[#1C263D]"
              >
                <Send className="h-4 w-4 text-[#FFB45B]" />
                <span>{content.hero.ctaTelegram}</span>
              </a>
            </div>

            {/* Secondary metadata links kept quiet */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-[#B5B1A7]">
              <a
                href="https://github.com/Aspart7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono transition hover:text-[#FFB45B]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{content.hero.ctaGithub}</span>
              </a>
              <span className="text-[#F4F0E8]/20">·</span>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 font-mono transition hover:text-[#FFB45B]"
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

          {/* Native 4:5 Portrait Frame matching 819x1024 avatar.jpg */}
          <div className="order-1 flex items-center gap-4 sm:order-2 sm:col-span-4 sm:justify-end lg:col-span-3">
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

        {/* Interactive FunnelLens Phone-Field Fragment + Engineering Decision */}
        <FunnelLensFormDemo demo={content.funnelDemo} locale={locale} />

        {/* Decentrathon 6.0 Spotlight — Real Team Result + My Direct T4 Contribution */}
        <section
          id="decentrathon"
          className="rounded-3xl border border-[#F4F0E8]/12 bg-[#161E31] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
              <Cpu className="h-3.5 w-3.5" />
              <span>{content.decentrathon.eyebrow}</span>
            </span>
            <span className="rounded-lg border border-[#F4F0E8]/15 bg-[#101625] px-2.5 py-1 font-mono text-xs text-[#B5B1A7]">
              {content.decentrathon.period}
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F0E8] sm:text-3xl">
            {content.decentrathon.title}
          </h2>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Explicit Team Result Numbers */}
            <div className="space-y-3 rounded-2xl border border-[#F4F0E8]/10 bg-[#101625] p-5 lg:col-span-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B5B1A7]">
                {content.decentrathon.teamBadge}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <p className="font-display text-3xl font-bold text-[#FFB45B] sm:text-4xl">
                    {content.decentrathon.speedValue}
                  </p>
                  <p className="mt-1 text-xs text-[#E3DFD6] sm:text-sm">
                    {content.decentrathon.speedLabel}
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-[#FFB45B] sm:text-4xl">
                    {content.decentrathon.vramValue}
                  </p>
                  <p className="mt-1 text-xs text-[#E3DFD6] sm:text-sm">
                    {content.decentrathon.vramLabel}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Individual Contribution */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#FFB45B]/30 bg-[#101625] p-5 lg:col-span-6">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFB45B]">
                  {content.decentrathon.myRoleTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F4F0E8]">
                  {content.decentrathon.myRoleBody}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {content.decentrathon.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#F4F0E8]/12 bg-[#161E31] px-2 py-0.5 font-mono text-[11px] text-[#B5B1A7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Web Security Headers Auditor — Real CLI Sample Output + Other Compact Projects */}
        <section id="projects" className="space-y-6">
          <div className="rounded-3xl border border-[#F4F0E8]/12 bg-[#161E31] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div className="max-w-xl space-y-2">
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

              {/* Real Verbatim Terminal Excerpt from web-security-auditor/examples/vulnerable_report.json & README */}
              <div className="w-full overflow-hidden rounded-2xl border border-[#F4F0E8]/15 bg-[#0B0F1A] font-mono text-[11px] lg:max-w-xl">
                <div className="flex items-center justify-between border-b border-[#F4F0E8]/10 bg-[#101625] px-4 py-2 text-[#B5B1A7]">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-[#FFB45B]" />
                    <span>py web_auditor.py http://127.0.0.1:8080/vulnerable</span>
                  </span>
                </div>
                <div className="space-y-1.5 p-4 leading-relaxed text-[#E3DFD6]">
                  <p className="text-rose-400">
                    {content.securityAuditor.vulnerableCaption}
                  </p>
                  <p className="text-[#B5B1A7]">
                    [Critical] CORS-POLICY: Arbitrary Origin reflected w/ Credentials: true
                  </p>
                  <p className="text-[#B5B1A7]">
                    [High] HDR-CSP: Content-Security-Policy header is missing
                  </p>
                  <p className="text-[#B5B1A7]">
                    [High] COOKIE-1-HTTPONLY: sessionid missing HttpOnly &amp; Secure
                  </p>
                  <p className="pt-1 text-emerald-400">
                    {content.securityAuditor.hardenedCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Two Compact Secondary Cards */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B5B1A7]">
              {content.compactProjects.title}
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {content.compactProjects.items.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#F4F0E8]/12 bg-[#161E31] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#FFB45B]">
                        {item.tag}
                      </span>
                      <span className="font-mono text-[11px] text-[#B5B1A7]">
                        {item.period}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-[#F4F0E8]">
                      {item.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-[#B5B1A7] sm:text-sm">
                      {item.summary}
                    </p>
                  </div>
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#FFB45B] hover:underline"
                    >
                      <span>{item.repoLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certificates */}
        <section id="education" className="space-y-6">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#F4F0E8]">
            <GraduationCap className="h-6 w-6 text-[#FFB45B]" />
            <span>{content.educationSection.title}</span>
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {content.educationSection.items.map((edu) => (
              <div
                key={edu.school}
                className="flex flex-col justify-between rounded-2xl border border-[#F4F0E8]/12 bg-[#161E31] p-5"
              >
                <div className="space-y-2">
                  <span className="inline-block rounded bg-[#101625] px-2.5 py-0.5 font-mono text-[11px] text-[#B5B1A7]">
                    {edu.period}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#F4F0E8]">
                    {edu.school}
                  </h3>
                  <p className="text-xs font-semibold text-[#FFB45B] sm:text-sm">
                    {edu.degree}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#B5B1A7]">
                  {edu.note}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#F4F0E8]/12 bg-[#161E31] p-5">
            <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-bold text-[#F4F0E8]">
              <Award className="h-4 w-4 text-[#FFB45B]" />
              <span>{content.educationSection.certsTitle}</span>
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {content.educationSection.certs.map((cert) => (
                <a
                  key={cert.url}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[54px] items-center justify-between gap-3 rounded-xl border border-[#F4F0E8]/10 bg-[#101625] p-3.5 transition hover:border-[#FFB45B]/50"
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
                    {content.educationSection.verifyLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SkyWhisper & MonoLotus Goals + Living Detail + Contact */}
        <section
          id="learning"
          className="grid gap-6 rounded-3xl border border-[#F4F0E8]/12 bg-[#161E31] p-6 sm:p-8 lg:grid-cols-12"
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFB45B] px-4 py-2 text-xs font-bold text-[#101625] transition hover:bg-[#ffc37a]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>@yobxes</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F4F0E8]/15 bg-[#161E31] px-3.5 py-2 font-mono text-xs text-[#F4F0E8] hover:border-[#FFB45B]/50"
                >
                  <Mail className="h-3.5 w-3.5 text-[#FFB45B]" />
                  <span>Copy Email</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#F4F0E8]/10 py-6 text-center font-mono text-xs text-[#8E8B82]">
        {content.footer}
      </footer>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        content={content}
        locale={locale}
        onSelectLocale={handleSelectLocale}
        onCopyEmail={copyEmail}
        onCopyTelegram={copyTelegram}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-xl border border-[#FFB45B]/40 bg-[#161E31] px-4 py-2.5 text-xs font-semibold text-[#F4F0E8] shadow-2xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
