"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Check,
  Copy,
  Mail,
  Phone,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import { spotlight, SPOTLIGHT_STYLE } from "@/lib/spotlight";

const SCOPES = [
  "Full-Stack Web App",
  "AI Feature / Workflow",
  "UI + Brand + Landing Page",
  "MVP Sprint",
] as const;

// ==========================================
// BRAND ICONS (inline, no extra dependency)
// ==========================================

function LinkedinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

// ==========================================
// TYPES
// ==========================================

type Social = {
  label: string;
  handle: string;
  href: string;
  icon: ReactNode;
};

const DEFAULT_SOCIALS: Social[] = [
  {
    label: "LinkedIn",
    handle: "/in/rafiqul-islam-raj",
    href: "https://www.linkedin.com/in/rafiqul-islam-raj",
    icon: <LinkedinIcon />,
  },
  {
    label: "GitHub",
    handle: "/rafiqulislamraj58-design",
    href: "https://github.com/rafiqulislamraj58-design",
    icon: <GithubIcon />,
  },
  {
    label: "Facebook",
    handle: "Rafiqul Islam Raj",
    href: "https://www.facebook.com/profile.php?id=61578250228453",
    icon: <FacebookIcon />,
  },
];

interface ContactFooterProps {
  email?: string;
  phone?: string;
  location?: string;
  name?: string;
  volume?: string;
  socials?: Social[];
}

export function ContactFooter({
  email = "rafiqulislamraj58@gmail.com",
  phone = "01942309024",
  location = "GAZIPUR · DHAKA",
  name = "RAFIQUL ISLAM RAJ",
  volume = "VOL. 01",
  socials = DEFAULT_SOCIALS,
}: ContactFooterProps) {
  const [selectedScope, setSelectedScope] = useState<string>(SCOPES[0]);
  const [copiedType, setCopiedType] = useState<"email" | "phone" | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (value: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedType(type);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedType(null), 2000);
    } catch {
      setCopiedType(null);
    }
  };

  // Bangladesh: 880 + number without the leading 0
  const whatsappNumber = `88${phone.replace(/\D/g, "")}`;

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi ${name}, I'd like to discuss a "${selectedScope}" project.`
  )}`;

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    `Project Inquiry: ${selectedScope}`
  )}&body=${encodeURIComponent(
    `Hi ${name},\n\nI want to discuss a "${selectedScope}" build.\n\nProject details:\nTimeline:\n`
  )}`;

  return (
    <>
      <footer
        id="contact"
        className="relative scroll-mt-16 overflow-hidden bg-black text-white"
      >
        {/* BACKGROUND */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "linear-gradient(to bottom, black, transparent 90%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 90%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-20 h-[460px] w-[460px] rounded-full bg-violet-600/25 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full border border-dashed border-violet-500/40"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/70 to-transparent"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          {/* EYEBROW */}

          <div className="flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />

            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-violet-400">
              CHAPTER 06 // NEXT CHAPTER
            </p>
          </div>

          <h2 className="mt-4 max-w-4xl font-[family-name:var(--font-anton)] text-4xl uppercase leading-[0.96] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            HAVE A PRODUCT TO SHIP?{" "}
            <span className="bg-gradient-to-r from-violet-400 via-violet-500 to-violet-300 bg-clip-text text-transparent">
              LET&apos;S BUILD IT.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
            Pick what you need below and reach out directly via email, phone,
            WhatsApp or any of my profiles.
          </p>

          {/* SCOPE SELECTOR */}

          <div
            role="group"
            aria-label="Project type"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {SCOPES.map((scope) => {
              const active = selectedScope === scope;

              return (
                <button
                  key={scope}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedScope(scope)}
                  className={`border px-3.5 py-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    active
                      ? "border-violet-500 bg-violet-600 font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.45)]"
                      : "border-white/25 bg-transparent text-white/75 hover:-translate-y-0.5 hover:border-violet-400 hover:text-white"
                  }`}
                >
                  {scope}
                </button>
              );
            })}
          </div>

          {/* PRIMARY ACTIONS */}

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={mailtoHref}
              className="group inline-flex items-center gap-2 border border-violet-500 bg-violet-600 px-5 py-3.5 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500 hover:shadow-[0_10px_40px_rgba(139,92,246,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <Mail className="h-4 w-4" />
              Send Inquiry ({selectedScope})
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-emerald-500 bg-emerald-600 px-4 py-3.5 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-500 hover:shadow-[0_10px_35px_rgba(16,185,129,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => handleCopy(email, "email")}
              className="inline-flex items-center gap-2 border border-white/30 px-4 py-3.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              {copiedType === "email" ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Copied Email
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Email
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy(phone, "phone")}
              className="inline-flex items-center gap-2 border border-white/30 px-4 py-3.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              {copiedType === "phone" ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Copied {phone}
                </>
              ) : (
                <>
                  <Phone className="h-4 w-4" />
                  Copy {phone}
                </>
              )}
            </button>
          </div>

          {/* DIRECT CONTACT STRIP */}

          <div
            onPointerMove={spotlight}
            className="group relative mt-10 grid grid-cols-1 gap-5 overflow-hidden border border-white/15 bg-white/[0.03] p-5 font-[family-name:var(--font-mono)] text-xs backdrop-blur-sm sm:grid-cols-3 sm:p-6"
          >
            <div
              aria-hidden="true"
              style={SPOTLIGHT_STYLE}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="relative">
              <p className="text-[10px] uppercase tracking-widest text-white/45">FULL NAME</p>
              <p className="mt-1 text-sm font-medium text-white">{name}</p>
            </div>

            <div className="relative min-w-0">
              <p className="text-[10px] uppercase tracking-widest text-white/45">DIRECT EMAIL</p>
              <a
                href={`mailto:${email}`}
                className="mt-1 inline-block break-all text-sm font-medium text-violet-400 transition-colors hover:text-violet-300 hover:underline"
              >
                {email}
              </a>
            </div>

            <div className="relative">
              <p className="text-[10px] uppercase tracking-widest text-white/45">PHONE / WHATSAPP</p>
              <a
                href={`tel:${phone}`}
                className="mt-1 inline-block text-sm font-medium text-white transition-colors hover:text-violet-400"
              >
                {phone}
              </a>
            </div>
          </div>

          {/* SOCIAL LINKS */}

          <div className="mt-6">
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/45">
              FIND ME ONLINE
            </p>

            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} profile (opens in a new tab)`}
                    onPointerMove={spotlight}
                    className="group relative flex items-center justify-between gap-4 overflow-hidden border border-white/15 bg-white/[0.03] px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/70 hover:shadow-[0_20px_50px_-20px_rgba(139,92,246,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <div
                      aria-hidden="true"
                      style={SPOTLIGHT_STYLE}
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <span className="relative flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-black text-white transition-all duration-300 group-hover:border-violet-400 group-hover:bg-violet-600">
                        {social.icon}
                      </span>

                      <span className="min-w-0">
                        <span className="block font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-white">
                          {social.label}
                        </span>
                        <span className="block truncate font-[family-name:var(--font-mono)] text-[10px] text-white/50">
                          {social.handle}
                        </span>
                      </span>
                    </span>

                    <ArrowUpRight className="relative h-4 w-4 shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLOPHON */}

          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 font-[family-name:var(--font-mono)] text-xs text-white/65 sm:grid-cols-3">
            <div>
              <p className="uppercase tracking-widest text-white/40">AUTHOR &amp; BASE</p>
              <p className="mt-1 text-white">{name}</p>
              <p>{location}</p>
            </div>

            <div>
              <p className="uppercase tracking-widest text-white/40">COLOPHON</p>
              <p className="mt-1">Next.js · Tailwind · GSAP · Lenis · Framer Motion</p>
              <p>Anton · Instrument Serif · JetBrains Mono</p>
            </div>

            <div className="sm:text-right">
              <p className="uppercase tracking-widest text-white/40">EDITION</p>
              <p className="mt-1 text-white">{volume} — BUILDER EDITION</p>
              <a
                href="#opening"
                className="mt-1 inline-block text-violet-400 transition-colors hover:text-violet-300 hover:underline"
              >
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* FIXED SIDE WHATSAPP BUTTON */}

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center border border-emerald-400/60 bg-emerald-600 text-white shadow-[0_10px_40px_rgba(16,185,129,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-500 hover:shadow-[0_14px_50px_rgba(16,185,129,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider transition-all duration-300 group-hover:max-w-[130px] group-hover:pl-3.5 group-hover:pr-1">
          WhatsApp
        </span>

        <span className="flex h-12 w-12 items-center justify-center">
          <MessageCircle className="h-5 w-5" />
        </span>
      </a>
    </>
  );
}