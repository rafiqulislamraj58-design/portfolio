
import type { Metadata, Viewport } from "next";

import {
  Anton,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

import { SmoothScroll } from "@/components/SmoothScroll";

// ============================================
// SITE CONFIGURATION
// ============================================

const SITE_URL = "https://portfolio-woad-beta-31.vercel.app";
const SITE_NAME = "Rafiqul Islam Raj";

const SITE_DESCRIPTION =
  "Rafiqul Islam Raj is a Full-Stack Developer from Bangladesh focused on backend engineering, modern web applications, and AI-powered experiences. Explore projects, technical skills, and development work.";

const SITE_KEYWORDS = [
  "Rafiqul Islam Raj",
  "Rafiqul Islam",
  "Full-Stack Developer",
  "Web Developer Bangladesh",
  "Backend Developer Bangladesh",
  "Next.js Developer",
  "React Developer",
  "Node.js Developer",
  "Express.js Developer",
  "MongoDB Developer",
  "Generative AI",
  "Software Developer Portfolio",
];

// ============================================
// FONT CONFIGURATION
// ============================================

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

// ============================================
// SEO METADATA
// ============================================

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: `${SITE_NAME} — Full-Stack Developer`,
    template: `%s | ${SITE_NAME}`,
  },

  description: SITE_DESCRIPTION,

  applicationName: SITE_NAME,

  authors: [
    {
      name: SITE_NAME,
      url: SITE_URL,
    },
  ],

  creator: SITE_NAME,
  publisher: SITE_NAME,

  keywords: SITE_KEYWORDS,

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "0d1nJatZoveTvoUKBpkT7s3wCDwlwAn11qPQqBudbTI", // Keep your actual Google verification code here.
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Full-Stack Developer`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Full-Stack Developer Portfolio`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Full-Stack Developer`,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
};

// ============================================
// VIEWPORT CONFIGURATION
// ============================================

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
  colorScheme: "dark light",
};

// ============================================
// ROOT LAYOUT
// ============================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${anton.variable}
        ${instrumentSerif.variable}
        ${plusJakarta.variable}
        ${jetbrainsMono.variable}
      `}
    >
      <body
        className="
          min-h-screen
          overflow-x-hidden
          bg-[var(--bg-paper)]
          font-[family-name:var(--font-sans)]
          antialiased
          selection:bg-[var(--accent)]
          selection:text-white
        "
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
