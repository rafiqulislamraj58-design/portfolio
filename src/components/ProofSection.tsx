
"use client";

import { useRef, useLayoutEffect, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { ProofItem } from "@/data/portfolio";

interface ProofSectionProps {
  items: ProofItem[];
}

gsap.registerPlugin(ScrollTrigger);

export function ProofSection({ items }: ProofSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const conditions = context.conditions;

          if (conditions?.reduceMotion) return;

          const isMobile = conditions?.mobile;

          const cards = gsap.utils.toArray<HTMLElement>(".proof-card");

          // ==========================================
          // INITIAL STATES
          // ==========================================

          gsap.set(".proof-eyebrow", {
            x: -25,
            opacity: 0,
          });

          gsap.set(".proof-heading-line", {
            yPercent: 110,
            opacity: 0,
          });

          gsap.set(".proof-description", {
            y: 30,
            opacity: 0,
          });

          const directions = [
            { x: -45, y: 85, rotate: -3 },
            { x: 35, y: 55, rotate: 2 },
            { x: 0, y: 110, rotate: -1 },
            { x: 45, y: 75, rotate: 3 },
            { x: -30, y: 100, rotate: -2 },
            { x: 25, y: 65, rotate: 2 },
          ];

          cards.forEach((card, index) => {
            const direction = directions[index % directions.length];

            gsap.set(card, {
              x: isMobile ? 0 : direction.x,
              y: isMobile ? 65 + (index % 2) * 20 : direction.y,
              rotate: isMobile ? 0 : direction.rotate,
              scale: 0.95,
              opacity: 0,
              transformOrigin: "center center",
              willChange: "transform, opacity",
            });
          });

          gsap.set(".proof-decoration", {
            scale: 0.5,
            rotate: -45,
            opacity: 0,
          });

          gsap.set(".proof-footer", {
            y: 25,
            opacity: 0,
          });

          // ==========================================
          // HEADER ANIMATION
          // ==========================================

          const headerTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: ".proof-header",
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });

          headerTimeline.to(".proof-eyebrow", {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
          });

          headerTimeline.to(
            ".proof-heading-line",
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.05,
              stagger: 0.15,
              ease: "power4.out",
            },
            "-=0.35"
          );

          headerTimeline.to(
            ".proof-description",
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
            },
            "-=0.65"
          );

          // ==========================================
          // ORGANIC CARD REVEAL
          // ==========================================

          if (cards.length) {
            gsap.to(cards, {
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              opacity: 1,
              duration: isMobile ? 0.9 : 1.15,
              stagger: {
                each: isMobile ? 0.13 : 0.17,
                from: "center",
              },
              ease: "power4.out",
              scrollTrigger: {
                trigger: ".proof-grid",
                start: "top 82%",
                toggleActions: "play none none reverse",
              },
              onComplete: () => {
                gsap.set(cards, {
                  clearProps: "willChange",
                });
              },
            });
          }

          // ==========================================
          // DECORATIVE CIRCLES
          // ==========================================

          gsap.to(".proof-decoration", {
            scale: 1,
            rotate: 0,
            opacity: 0.3,
            duration: 1.2,
            stagger: 0.12,
            ease: "elastic.out(1, 0.65)",
            scrollTrigger: {
              trigger: ".proof-grid",
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          });

          // ==========================================
          // FOOTER REVEAL
          // ==========================================

          gsap.to(".proof-footer", {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".proof-footer",
              start: "top 95%",
              toggleActions: "play none none reverse",
            },
          });

          // ==========================================
          // DESKTOP CARD HOVER
          // ==========================================

          if (!isMobile) {
            cards.forEach((card) => {
              const decoration = card.querySelector(
                ".proof-decoration"
              );

              const title = card.querySelector("h3");
              const arrow = card.querySelector(".proof-arrow");

              const hover = gsap.timeline({
                paused: true,
              });

              hover
                .to(
                  card,
                  {
                    y: -7,
                    duration: 0.35,
                    ease: "power3.out",
                  },
                  0
                )
                .to(
                  card,
                  {
                    boxShadow: "8px 8px 0px var(--ink)",
                    borderColor: "var(--accent)",
                    duration: 0.35,
                    ease: "power2.out",
                  },
                  0
                );

              if (decoration) {
                hover.to(
                  decoration,
                  {
                    scale: 1.3,
                    rotate: 30,
                    opacity: 0.5,
                    duration: 0.45,
                    ease: "power3.out",
                  },
                  0
                );
              }

              if (title) {
                hover.to(
                  title,
                  {
                    x: 5,
                    duration: 0.3,
                    ease: "power3.out",
                  },
                  0
                );
              }

              if (arrow) {
                hover.to(
                  arrow,
                  {
                    x: 5,
                    y: -3,
                    duration: 0.3,
                    ease: "power3.out",
                  },
                  0
                );
              }

              const onEnter = () => hover.play();
              const onLeave = () => hover.reverse();

              card.addEventListener("mouseenter", onEnter);
              card.addEventListener("mouseleave", onLeave);

              // Register cleanup inside GSAP context.
              const cleanup = () => {
                card.removeEventListener("mouseenter", onEnter);
                card.removeEventListener("mouseleave", onLeave);
                hover.kill();
              };

              context.add(() => cleanup());
            });
          }
        }
      );
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="proof-heading"
      className="relative overflow-hidden border-b border-[var(--border-ink)] bg-[var(--bg-paper)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* SECTION HEADER */}

        <div className="proof-header flex flex-col justify-between gap-6 border-b border-[var(--border-ink)] pb-8 md:flex-row md:items-end">

          <div className="max-w-3xl">

            <div className="proof-eyebrow mb-4 flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />

              <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
                CHAPTER 04 // EXPERIENCE & PROOF
              </p>
            </div>

            <h2
              id="proof-heading"
              className="proof-heading overflow-hidden font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
            >
              <span className="proof-heading-line block">
                BUILT.
              </span>

              <span className="proof-heading-line block text-[var(--accent)]">
                LEARNED.
              </span>

              <span className="proof-heading-line block">
                DELIVERED.
              </span>
            </h2>

          </div>

          <div className="proof-description max-w-sm md:pb-2">

            <p className="text-sm leading-7 text-[var(--ink-muted)] sm:text-base">
              Beyond writing code. A record of practical development,
              teaching experience, creative work, and continuous
              technical growth.
            </p>

            <div className="mt-5 flex items-center gap-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              <span className="h-px w-8 bg-[var(--accent)]" />
              EXPERIENCE / TRACK RECORD
            </div>

          </div>
        </div>

        {/* PROOF CARDS */}

        {items.length > 0 ? (
          <div className="proof-grid mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {items.map((item, index) => (
              <article
                key={`${item.tag}-${item.title}`}
                className="proof-card group relative flex min-h-[340px] flex-col justify-between overflow-hidden border border-[var(--border-ink)] bg-[var(--bg-paper)] p-6 transition-colors duration-300 sm:p-7"
              >

                {/* TOP LINE */}

                <div className="relative z-10 flex items-center justify-between">

                  <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-[var(--accent)]">
                    [{String(index + 1).padStart(2, "0")}]
                  </span>

                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                    PROOF / {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                {/* CARD CONTENT */}

                <div className="relative z-10 mt-12 flex-1">

                  <span className="inline-flex border border-[var(--border-ink)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[9px] font-medium uppercase tracking-[0.15em] text-[var(--accent)]">
                    {item.tag}
                  </span>

                  <h3 className="mt-5 max-w-xs font-[family-name:var(--font-anton)] text-2xl uppercase leading-tight tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
                    {item.detail}
                  </p>

                </div>

                {/* OUTCOME */}

                <div className="relative z-10 mt-8 border-t border-dashed border-[var(--border-ink)] pt-5">

                  <div className="flex items-start gap-3">

                    <span className="mt-0.5 font-[family-name:var(--font-mono)] text-sm text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1">
                      ↳
                    </span>

                    <p className="font-[family-name:var(--font-mono)] text-[11px] leading-6 text-[var(--ink)]">
                      {item.outcome}
                    </p>

                  </div>

                </div>

                {/* DECORATIVE CIRCLE */}

                <div
                  aria-hidden="true"
                  className="proof-decoration pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full border border-[var(--accent)] opacity-0"
                />

              </article>
            ))}

          </div>
        ) : (
          <div className="mt-12 border border-dashed border-[var(--border-ink)] px-6 py-16 text-center">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              No experience records available yet.
            </p>
          </div>
        )}

        {/* SECTION FOOTER */}

        <div className="proof-footer mt-12 flex flex-col justify-between gap-6 border-t border-[var(--border-ink)] pt-6 sm:flex-row sm:items-center">

          <div>
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              INDEPENDENT WORK / PRACTICAL EXPERIENCE
            </p>

            <p className="mt-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--accent)]">
              {String(items.length).padStart(2, "0")} RECORDS DOCUMENTED
            </p>
          </div>

          {/* BLACK CTA BUTTON */}

          <a
            href="#contact"
            className="group inline-flex w-fit items-center justify-center gap-8 border border-[var(--ink)] bg-[var(--ink)] px-6 py-4 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4"
          >
            <span className="text-white">
              LET'S WORK TOGETHER
            </span>

            <span className="proof-arrow inline-block text-base text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>

        </div>

      </div>
    </section>
  );
}
