import type { Metadata, Viewport } from "next";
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
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#4A0E17",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000")
  ),
  title: "K.B. Hariharasudhan & A. Nithya Sree | Wedding Invitation — 14 December 2026",
  description:
    "With the blessings of our beloved families, we cordially invite you to celebrate the wedding of K.B. Hariharasudhan & A. Nithya Sree on 14 December 2026 at Aarav Wedding Hall, Coimbatore.",
  keywords: [
    "K.B. Hariharasudhan",
    "A. Nithya Sree",
    "South Indian Wedding Invitation",
    "Coimbatore Wedding",
    "Aarav Wedding Hall",
    "14 December 2026",
  ],
  openGraph: {
    title: "The Wedding Celebration of K.B. Hariharasudhan & A. Nithya Sree",
    description:
      "Join us on Sunday, 13 December 2026 (Reception) & Monday, 14 December 2026 (Wedding Ceremony) at Aarav Wedding Hall, Coimbatore.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/gallery-4.jpg",
        width: 1200,
        height: 800,
        alt: "K.B. Hariharasudhan & A. Nithya Sree Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "K.B. Hariharasudhan & A. Nithya Sree | 14 December 2026",
    description:
      "You are cordially invited to celebrate our wedding at Aarav Wedding Hall, Coimbatore.",
    images: ["/images/gallery-4.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${greatVibes.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF4E8] text-[#2B1618] font-sans selection:bg-[#4A0E17] selection:text-[#FAF4E8] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
