"use client";

import { useState } from "react";
import { Check, Copy, Mail, Phone, ArrowUpRight, MessageCircle } from "lucide-react";

const SCOPES = [
  "Full-Stack Web App",
  "AI Feature / Workflow",
  "UI + Brand + Landing Page",
  "MVP Sprint",
] as const;

interface ContactFooterProps {
  email?: string;
  phone?: string;
  location?: string;
  name?: string;
  volume?: string;
}

export function ContactFooter({
  email = "rafiqulislamraj58@gmail.com",
  phone = "01942309024",
  location = "GAZIPUR · DHAKA",
  name = "RAFIQUL ISLAM RAJ",
  volume = "VOL. 01",
}: ContactFooterProps) {
  const [selectedScope, setSelectedScope] = useState<string>(SCOPES[0]);
  const [copiedType, setCopiedType] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (value: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      setCopiedType(null);
    }
  };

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
      <footer id="contact" className="bg-[var(--ink)] text-[var(--bg-paper)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            CHAPTER 06 // NEXT CHAPTER
          </p>

          <h2 className="mt-3 max-w-4xl font-[family-name:var(--font-anton)] text-4xl sm:text-6xl md:text-7xl uppercase leading-[0.96] tracking-tight">
            HAVE A PRODUCT TO SHIP? LET&apos;S BUILD IT.
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed">
            Pick what you need below and reach out directly via email, phone, or WhatsApp.
          </p>

          {/* Scope Selector */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {SCOPES.map((scope) => {
              const active = selectedScope === scope;
              return (
                <button
                  key={scope}
                  type="button"
                  onClick={() => setSelectedScope(scope)}
                  className={`border px-3.5 py-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider transition-colors ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white font-semibold"
                      : "border-white/25 bg-transparent text-white/80 hover:border-white hover:text-white"
                  }`}
                >
                  {scope}
                </button>
              );
            })}
          </div>

          {/* Primary Action Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 border border-[var(--bg-paper)] bg-[var(--bg-paper)] px-5 py-3.5 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[var(--ink)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
              Send Inquiry ({selectedScope})
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 py-3.5 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white hover:bg-white hover:border-white hover:text-[var(--ink)] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => handleCopy(email, "email")}
              className="inline-flex items-center gap-2 border border-white/30 px-4 py-3.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-white hover:border-white transition-colors"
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
              className="inline-flex items-center gap-2 border border-white/30 px-4 py-3.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-white hover:border-white transition-colors"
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

          {/* Direct Contact Details Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 border border-white/15 bg-white/[0.03] p-5 font-[family-name:var(--font-mono)] text-xs sm:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/45">FULL NAME</p>
              <p className="mt-1 text-sm font-medium text-white">{name}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/45">DIRECT EMAIL</p>
              <a
                href={`mailto:${email}`}
                className="mt-1 inline-block text-sm font-medium text-[var(--accent)] hover:underline"
              >
                {email}
              </a>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/45">PHONE / WHATSAPP</p>
              <a
                href={`tel:${phone}`}
                className="mt-1 inline-block text-sm font-medium text-white hover:text-[var(--accent)] transition-colors"
              >
                {phone}
              </a>
            </div>
          </div>

          {/* Colophon Bottom Bar */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 font-[family-name:var(--font-mono)] text-xs text-white/65 sm:grid-cols-3">
            <div>
              <p className="uppercase tracking-widest text-white/40">AUTHOR & BASE</p>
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
                className="mt-1 inline-block text-[var(--accent)] hover:underline"
              >
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed Side WhatsApp Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center border border-[var(--ink)] bg-[var(--accent)] text-white shadow-[4px_4px_0px_#111111] transition-all duration-200 hover:-translate-y-1 hover:bg-[#16A34A] hover:shadow-[6px_6px_0px_#111111]"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider transition-all duration-200 group-hover:max-w-[130px] group-hover:pl-3.5 group-hover:pr-1">
          WhatsApp
        </span>
        <span className="flex h-12 w-12 items-center justify-center">
          <MessageCircle className="h-5 w-5" />
        </span>
      </a>
    </>
  );
}