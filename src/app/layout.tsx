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
      "Два режима на одной странице: инженерные кейсы («Проверка сайта перед релизом», FunnelLens, Decentrathon, HTTP Auditor) и быстрый режим «Для рекрутера» с PDF и проверяемыми сертификатами.",
  },
  en: {
    title: "Temirlan Rakhym — AI Product & Security Portfolio",
    description:
      "Dual-mode engineering showcase: interactive Pre-Release Site Auditor & FunnelLens case studies, plus a fast Recruiter Brief view with downloadable CV PDFs and verified certificates.",
  },
  kk: {
    title: "Темірлан Рахым — Портфолио және түйіндеме",
    description:
      "Бір бетте екі режим: «Релиз алдындағы сайт аудиторы» мен FunnelLens кейстері және PDF пен расталған сертификаттары бар рекрутер брифингі.",
  },
  zh: {
    title: "Temirlan Rakhym — AI 产品与安全作品集",
    description:
      "双模式工程作品集：包含「发布前网站审计器」与 FunnelLens 交互式案例，以及附带 PDF 简历和可核验证书的招聘简报视图。",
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
