import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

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

const SITE_DESCRIPTION =
  "Два режима на одной странице: авторское портфолио с живым разбором FunnelLens и структурированный брифинг для рекрутера с PDF и прямыми доказательствами.";

export const metadata: Metadata = {
  title: "Темирлан Рахым — Портфолио и резюме",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <head>
        <meta name="description" content={SITE_DESCRIPTION} />
      </head>
      <body className="min-h-screen font-sans antialiased selection:bg-[#FFB45B]/25 selection:text-current">
        {children}
      </body>
    </html>
  );
}
