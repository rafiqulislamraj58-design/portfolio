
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
// SITE METADATA
// ============================================

const siteName = "Rafiqul Islam Raj";

const siteDescription =
  "Full-Stack Developer focused on backend engineering, modern web applications, and AI-powered experiences. Explore selected projects, technical skills, and development work.";

export const metadata: Metadata = {
  title: {
    default: `${siteName} — Full-Stack Developer`,
    template: `%s | ${siteName}`,
  
  },
  verification: {
  google: "0d1nJatZoveTvoUKBpkT7s3wCDwlwAn11qPQqBudbTI",
},

  description: siteDescription,

  applicationName: siteName,

  keywords: [
    "Rafiqul Islam Raj",
    "Full-Stack Developer",
    "Web Developer Bangladesh",
    "Backend Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MongoDB",
    "Generative AI",
    "Software Engineer Portfolio",
  ],

  authors: [
    {
      name: siteName,
    },
  ],

  creator: siteName,

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName,
    title: `${siteName} — Full-Stack Developer`,
    description: siteDescription,
  },

  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Full-Stack Developer`,
    description: siteDescription,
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
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
