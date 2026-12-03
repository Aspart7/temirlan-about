import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { PUBLIC_PORTFOLIO_ORIGIN, type Locale } from "@/data/profile";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-mono",
  display: "swap",
});

const META_BY_LOCALE: Record<Locale, { title: string; description: string }> = {
  ru: {
    title: "Темирлан Рахым — Портфолио и резюме",
    description:
      "Два режима на одной странице: единый 3-в-1 аудитор сайтов перед релизом (Chromium 1280×800, OWASP Grade A+, E2E), кейс Decentrathon 6.0 (Team Toak) и A4-бриф для рекрутера с проверяемыми сертификатами.",
  },
  en: {
    title: "Temirlan Rakhym — AI Product & Security Portfolio",
    description:
      "Dual-mode engineering showcase: unified 3-in-1 Pre-Release Site Auditor (Chromium 1280×800, OWASP Grade A+, E2E), Decentrathon 6.0 (Team Toak), and a 1-page A4 Recruiter Brief with verified certificates.",
  },
  kk: {
    title: "Темірлан Рахым — Портфолио және түйіндеме",
    description:
      "Бір бетте екі режим: біртұтас 3-і-1 «Релиз алдындағы сайт аудиторы» (Chromium 1280×800, OWASP Grade A+, E2E), Decentrathon 6.0 (Team Toak) кейсі және расталған сертификаттары бар A4 рекрутер брифингі.",
  },
  zh: {
    title: "Temirlan Rakhym — AI 产品与安全作品集",
    description:
      "双模式工程作品集：集成三合一发布前网站审计器（Chromium 1280×800、OWASP A+ 评级、E2E）、Decentrathon 6.0（Team Toak）案例与一页 A4 招聘简报及可核验证书。",
  },
};

function readSsrLocale(raw: string | null): Locale {
  if (raw === "en" || raw === "kk" || raw === "zh" || raw === "ru") {
    return raw;
  }
  return "ru";
}

export async function generateMetadata(): Promise<Metadata> {
  const hdrs = await headers();
  const locale = readSsrLocale(hdrs.get("x-portfolio-lang"));
  const meta = META_BY_LOCALE[locale];
  return {
    metadataBase: new URL(PUBLIC_PORTFOLIO_ORIGIN),
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: PUBLIC_PORTFOLIO_ORIGIN,
      siteName: "Temirlan Rakhym",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hdrs = await headers();
  const locale = readSsrLocale(hdrs.get("x-portfolio-lang"));

  return (
    <html lang={locale} className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans antialiased selection:bg-[#FFB45B]/25 selection:text-current">
        {children}
      </body>
    </html>
  );
}
