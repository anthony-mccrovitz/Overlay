import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TickerBar } from "@/components/TickerBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AutoRefresh } from "@/components/AutoRefresh";
import { PausedBanner } from "@/components/PausedBanner";
import { readFeed } from "@/lib/feed";
import { lastPickDate, picksPaused } from "@/lib/status";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://overlay-gray.vercel.app";

// Static pages carry the paused banner too, so let them re-check hourly instead
// of freezing whatever was true at the last deploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Overlay — ML Sports Betting Edge Detection",
    template: "%s | Overlay",
  },
  description:
    "Three-model ensemble (XGBoost + LightGBM + CatBoost) finds positive EV in NBA, MLB, and NHL lines. Public ledger, SHA-256 timestamped picks, free tools.",
  keywords: [
    "sports betting model",
    "MLB totals model",
    "NBA totals picks",
    "positive EV betting",
    "sports betting edge",
    "closing line value",
    "no vig calculator",
    "NRFI picks",
    "sports betting ML model",
    "quantitative sports betting",
  ],
  authors: [{ name: "Anthony McCrovitz" }],
  openGraph: {
    type: "website",
    siteName: "Overlay",
    title: "Overlay — ML Sports Betting Edge Detection",
    description:
      "A three-model ensemble (XGBoost + LightGBM + CatBoost) finds positive EV in NBA & MLB lines. Every pick SHA-256 timestamped before tip-off and tracked in a public ledger. No touts, no parlays, no hype.",
    url: BASE_URL,
  },
  twitter: {
    card: "summary_large_image",
    site: "@ChefTonyAIBets",
    creator: "@ChefTonyAIBets",
    title: "Overlay — ML Sports Betting Edge Detection",
    description:
      "Three models have to agree before a pick posts. Every result timestamped and tracked in public. NBA & MLB, plus a World Cup 2026 model.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0B0D",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const feed = await readFeed();
  const paused = picksPaused(feed);
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        <AutoRefresh intervalMs={2 * 60 * 1000} />
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
          <TickerBar items={feed?.ticker || []} paused={paused} />
          <Header paused={paused} />
          {paused && <PausedBanner lastPick={lastPickDate(feed)} />}
          <main style={{ flex: 1, width: "100%" }}>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
