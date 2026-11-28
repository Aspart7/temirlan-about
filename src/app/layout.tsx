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

export const metadata: Metadata = {
  title: "Темирлан Рахым — AI-инструменты для веба",
  description:
    "Портфолио Темирлана Рахыма: интерактивный разбор FunnelLens, результаты Decentrathon 6.0, аудит HTTP-безопасности, образование и цели в SkyWhisper и MonoLotus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans antialiased selection:bg-[#FFB45B]/25 selection:text-[#F4F0E8]">
        {children}
      </body>
    </html>
  );
}
