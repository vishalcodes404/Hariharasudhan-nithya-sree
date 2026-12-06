import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import {
  Cinzel,
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF4E8",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000")
  ),
  title: "Hari & Nithya | Wedding Invitation — 13 & 14 December 2026",
  description:
    "With the blessings of our beloved families, we cordially invite you to celebrate the wedding of Hari & Nithya on 13 & 14 December 2026 at Aarav Wedding Hall, Coimbatore.",
  keywords: [
    "Hari",
    "Nithya",
    "South Indian Wedding Invitation",
    "Coimbatore Wedding",
    "Aarav Wedding Hall",
    "13 & 14 December 2026",
  ],
  openGraph: {
    title: "The Wedding Celebration of Hari & Nithya",
    description:
      "Join us on Sunday, 13 December 2026 (Reception) & Monday, 14 December 2026 (Wedding) at Aarav Wedding Hall, Coimbatore.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/mandap-hero.jpg",
        width: 760,
        height: 1018,
        alt: "Hari & Nithya Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hari & Nithya | 13 & 14 December 2026",
    description:
      "You are cordially invited to celebrate our wedding at Aarav Wedding Hall, Coimbatore.",
    images: ["/images/mandap-hero.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${greatVibes.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-[100dvh] bg-[#FAF4E8] text-[#2B1618] font-sans selection:bg-[#4A0E17] selection:text-[#FAF4E8] overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
