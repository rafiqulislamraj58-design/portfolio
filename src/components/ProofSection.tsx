"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { ProofItem } from "@/data/portfolio";
import { spotlight, SPOTLIGHT_STYLE } from "@/lib/spotlight";

gsap.registerPlugin(ScrollTrigger);

interface ProofSectionProps {
  items: ProofItem[];
}

const DIRECTIONS = [
  { x: -45, y: 85, rotate: -3 },
  { x: 35, y: 55, rotate: 2 },
  { x: 0, y: 110, rotate: -1 },
  { x: 45, y: 75, rotate: 3 },
  { x: -30, y: 100, rotate: -2 },
  { x: 25, y: 65, rotate: 2 },
];

export function ProofSection({ items }: ProofSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const isMobile = !!context.conditions?.mobile;
        const once = (trigger: string | Element, start = "top 85%") => ({
          trigger,
          start,
          once: true,
        });

        // HEADER
        const header = gsap.timeline({ scrollTrigger: once(".proof-header") });

        header
          .from(".proof-eyebrow", { x: -25, opacity: 0, duration: 0.75, ease: "power3.out" })
          .from(
            ".proof-heading-line",
            { yPercent: 110, opacity: 0, duration: 1.05, stagger: 0.15, ease: "power4.out" },
            "-=0.35"
          )
          .from(
            ".proof-description",
            { y: 30, opacity: 0, duration: 0.85, ease: "power3.out" },
            "-=0.65"
          );

        // CARDS
        const cards = gsap.utils.toArray<HTMLElement>(".proof-card");

        if (cards.length) {
          cards.forEach((card, index) => {
            const d = DIRECTIONS[index % DIRECTIONS.length];

            gsap.set(card, {
              x: isMobile ? 0 : d.x,
              y: isMobile ? 65 + (index % 2) * 20 : d.y,
              rotate: isMobile ? 0 : d.rotate,
              scale: 0.95,
              opacity: 0,
            });
          });

          gsap.to(cards, {
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            duration: isMobile ? 0.9 : 1.15,
            stagger: { each: isMobile ? 0.13 : 0.17, from: "start" },
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: once(".proof-grid", "top 82%"),
          });
        }

        // FOOTER
        gsap.from(".proof-footer", {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: once(".proof-footer", "top 95%"),
        });
      },
      section
    );

    return () => mm.revert();
  }, [items.length]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="proof-heading"
      className="relative scroll-mt-16 overflow-hidden border-b border-white/10 bg-black py-20 sm:py-24 lg:py-28"
    >
      {/* BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(to top, black, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to top, black, transparent 85%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-[420px] w-[420px] rounded-full border border-dashed border-violet-500/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* SECTION HEADER */}

        <div className="proof-header flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="proof-eyebrow mb-5 flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />

              <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.2em] text-violet-400 sm:text-xs">
                CHAPTER 04 // EXPERIENCE &amp; PROOF
              </p>
            </div>

            <h2
              id="proof-heading"
              className="overflow-hidden font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
            >
              <span className="proof-heading-line block">BUILT.</span>
              <span className="proof-heading-line block bg-gradient-to-r from-violet-400 via-violet-500 to-violet-300 bg-clip-text text-transparent">
                LEARNED.
              </span>
              <span className="proof-heading-line block text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)]">
                DELIVERED.
              </span>
            </h2>
          </div>

          <div className="proof-description max-w-sm md:pb-2">
            <p className="text-sm leading-7 text-white/60 sm:text-base">
              Beyond writing code. A record of practical development, teaching
              experience, creative work and continuous technical growth.
            </p>

            <div className="mt-5 flex items-center gap-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/50">
              <span className="h-px w-8 bg-violet-500" />
              EXPERIENCE / TRACK RECORD
            </div>
          </div>
        </div>

        {/* PROOF CARDS */}

        {items.length > 0 ? (
          <div className="proof-grid mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => {
              const number = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={`${item.tag}-${item.title}`}
                  onPointerMove={spotlight}
                  className="proof-card group relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-white/15 bg-white/[0.03] p-6 backdrop-blur-sm transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-2 hover:border-violet-500/70 hover:shadow-[0_30px_80px_-30px_rgba(139,92,246,0.55)] sm:p-7"
                >
                  {/* top glow line */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* cursor spotlight */}
                  <div
                    aria-hidden="true"
                    style={SPOTLIGHT_STYLE}
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* ghost number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-4 font-[family-name:var(--font-anton)] text-[8rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)] transition-all duration-500 group-hover:[-webkit-text-stroke:1px_rgba(139,92,246,0.45)]"
                  >
                    {number}
                  </span>

                  {/* TOP LINE */}

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-violet-400">
                      [{number}]
                    </span>

                    <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/40">
                      PROOF / {number}
                    </span>
                  </div>

                  {/* CONTENT */}

                  <div className="relative z-10 mt-12 flex-1">
                    <span className="inline-flex border border-violet-500/50 bg-violet-500/10 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[9px] font-medium uppercase tracking-[0.15em] text-violet-300">
                      {item.tag}
                    </span>

                    <h3 className="mt-5 max-w-xs font-[family-name:var(--font-anton)] text-2xl uppercase leading-tight tracking-tight text-white transition-all duration-300 group-hover:translate-x-1 group-hover:text-violet-300 sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-white/60">{item.detail}</p>
                  </div>

                  {/* OUTCOME */}

                  <div className="relative z-10 mt-8 border-t border-dashed border-white/15 pt-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 font-[family-name:var(--font-mono)] text-sm text-violet-400 transition-transform duration-300 group-hover:translate-x-1">
                        ↳
                      </span>

                      <p className="font-[family-name:var(--font-mono)] text-[11px] leading-6 text-white/90">
                        {item.outcome}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 border border-dashed border-white/20 px-6 py-16 text-center">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-white/50">
              No experience records available yet.
            </p>
          </div>
        )}

        {/* SECTION FOOTER */}

        <div className="proof-footer mt-12 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/50">
              INDEPENDENT WORK / PRACTICAL EXPERIENCE
            </p>

            <p className="mt-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-violet-400">
              {String(items.length).padStart(2, "0")} RECORDS DOCUMENTED
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center justify-center gap-8 border border-violet-500 bg-violet-600 px-6 py-4 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500 hover:shadow-[0_10px_40px_rgba(139,92,246,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
          >
            <span>LET&apos;S WORK TOGETHER</span>

            <span className="inline-block text-base transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}