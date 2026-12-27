import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) }
    : {}),
  title: `${portfolio.name} | ${portfolio.role}`,
  description: portfolio.tagline,
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/" } : undefined,
  openGraph: {
    title: `${portfolio.name} | ${portfolio.role}`,
    description: portfolio.tagline,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${portfolio.name} | ${portfolio.role}`,
    description: portfolio.tagline,
  },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#030303" };

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><MotionProvider>{children}</MotionProvider></body>
    </html>
  );
}
