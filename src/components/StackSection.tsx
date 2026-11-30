
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { StackLayer } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface StackSectionProps {
  layers: StackLayer[];
}

export function StackSection({ layers }: StackSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    let mm: ReturnType<typeof gsap.matchMedia> | undefined;

    const ctx = gsap.context(() => {
      mm = gsap.matchMedia();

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

          // --------------------------------
          // EYEBROW REVEAL
          // --------------------------------

          gsap.fromTo(
            ".stack-eyebrow",
            {
              opacity: 0,
              x: -25,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // --------------------------------
          // HEADING REVEAL
          // --------------------------------

          gsap.fromTo(
            ".stack-heading-line",
            {
              yPercent: 110,
              opacity: 0,
            },
            {
              yPercent: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.15,
              ease: "power4.out",
              scrollTrigger: {
                trigger: ".stack-heading",
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // --------------------------------
          // DESCRIPTION REVEAL
          // --------------------------------

          gsap.fromTo(
            ".stack-description",
            {
              y: 30,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // --------------------------------
          // LAYER ROW REVEAL
          // --------------------------------

          gsap.fromTo(
            ".stack-row",
            {
              y: isMobile ? 30 : 50,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: isMobile ? 0.12 : 0.16,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".stack-list",
                start: "top 82%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // --------------------------------
          // TOOL CHIP REVEAL
          // --------------------------------

          gsap.fromTo(
            ".stack-tool",
            {
              y: 12,
              opacity: 0,
              scale: 0.92,
            },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.5,
              stagger: 0.035,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".stack-list",
                start: "top 78%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // --------------------------------
          // LAYER CONNECTOR ANIMATION
          // --------------------------------

          gsap.fromTo(
            ".stack-connector",
            {
              scaleY: 0,
            },
            {
              scaleY: 1,
              duration: 1.5,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: ".stack-list",
                start: "top 75%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // --------------------------------
          // ROW DIVIDER ANIMATION
          // --------------------------------

          gsap.fromTo(
            ".stack-divider",
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".stack-list",
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // --------------------------------
          // FOOTER REVEAL
          // --------------------------------

          gsap.fromTo(
            ".stack-footer",
            {
              y: 25,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".stack-footer",
                start: "top 95%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      );
    }, section);

    return () => {
      mm?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stack"
      aria-labelledby="stack-heading"
      className="relative overflow-hidden border-b border-[var(--border-ink)] bg-[var(--bg-surface)] py-20 sm:py-24 lg:py-28"
    >
      {/* BACKGROUND GRID */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(var(--ink) 1px, transparent 1px), linear-gradient(90deg, var(--ink) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">

        {/* SECTION HEADER */}

        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-ink)] pb-8 md:flex-row md:items-end">

          <div className="max-w-3xl">

            <div className="stack-eyebrow mb-4 flex items-center gap-3">

              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />

              <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
                CHAPTER 03 // TECHNICAL ARCHITECTURE
              </p>

            </div>

            <h2
              id="stack-heading"
              className="stack-heading overflow-hidden font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
            >
              <span className="stack-heading-line block">
                HOW THE
              </span>

              <span className="stack-heading-line block text-[var(--accent)]">
                STACK WORKS.
              </span>
            </h2>

          </div>

          <div className="stack-description max-w-sm md:pb-2">

            <p className="text-sm leading-7 text-[var(--ink-muted)] sm:text-base">
              No random logo wall. Every technology has a purpose,
              connecting interfaces, APIs, data systems, automation,
              and deployment into working products.
            </p>

            <div className="mt-5 flex items-center gap-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              <span className="h-px w-8 bg-[var(--accent)]" />
              SYSTEM / ARCHITECTURE
            </div>

          </div>

        </div>

        {/* STACK ARCHITECTURE */}

        {layers.length > 0 ? (
          <div className="stack-list relative mt-12 border-y border-[var(--border-ink)] bg-[var(--bg-paper)]">

            {/* VERTICAL CONNECTOR */}

            <div
              aria-hidden="true"
              className="stack-connector pointer-events-none absolute bottom-0 left-[27px] top-0 hidden w-px origin-top bg-[var(--accent)] opacity-40 sm:block"
            />

            {layers.map((layer, index) => (
              <article
                key={layer.layerNo}
                className="stack-row group relative grid grid-cols-1 gap-6 p-6 transition-colors duration-300 hover:bg-[var(--bg-surface)] sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-5"
              >

                {/* LAYER INFORMATION */}

                <div className="relative lg:col-span-4">

                  <div className="flex items-center gap-4">

                    {/* LAYER NUMBER */}

                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border-ink)] bg-[var(--bg-paper)] font-[family-name:var(--font-mono)] text-xs font-bold text-[var(--accent)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--bg-paper)]">
                      {String(layer.layerNo).padStart(2, "0")}
                    </div>

                    <div className="min-w-0">

                      <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                        ARCHITECTURE / LAYER {String(layer.layerNo).padStart(2, "0")}
                      </p>

                      <h3 className="mt-1 font-[family-name:var(--font-anton)] text-2xl uppercase leading-tight tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-3xl">
                        {layer.title}
                      </h3>

                    </div>

                  </div>

                  <p className="mt-4 pl-14 text-xs leading-6 text-[var(--ink-muted)] sm:text-sm">
                    {layer.subtitle}
                  </p>

                </div>

                {/* TECHNOLOGY CHIPS */}

                <div className="flex flex-wrap gap-2 lg:col-span-5">

                  {layer.tools.map((tool) => (
                    <span
                      key={tool}
                      className="stack-tool inline-flex cursor-default items-center border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider text-[var(--ink)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg-paper)] sm:text-xs"
                    >
                      {tool}
                    </span>
                  ))}

                </div>

                {/* PROVEN IN */}

                <div className="flex flex-col gap-2 border-t border-dashed border-[var(--border-ink)] pt-4 lg:col-span-3 lg:items-end lg:border-t-0 lg:pt-0 lg:text-right">

                  <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    APPLIED IN
                  </span>

                  <span className="max-w-full font-[family-name:var(--font-mono)] text-xs font-medium leading-6 text-[var(--ink)] lg:max-w-[190px]">
                    {layer.usedIn}
                  </span>

                  <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-[var(--accent)]">
                    {String(layer.tools.length).padStart(2, "0")} TECHNOLOGIES
                  </span>

                </div>

                {/* BOTTOM DIVIDER */}

                {index !== layers.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="stack-divider pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left bg-[var(--border-ink)]"
                  />
                )}

              </article>
            ))}

          </div>
        ) : (
          <div className="mt-12 border border-dashed border-[var(--border-ink)] px-6 py-16 text-center">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              No technology layers available.
            </p>
          </div>
        )}

        {/* SECTION FOOTER */}

        <div className="stack-footer mt-10 flex flex-col justify-between gap-3 border-t border-[var(--border-ink)] pt-5 sm:flex-row sm:items-center">

          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
            FRONTEND / BACKEND / DATA / AI / DEPLOYMENT
          </p>

          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--accent)]">
            {String(layers.length).padStart(2, "0")} SYSTEM LAYERS DOCUMENTED
          </p>

        </div>

      </div>
    </section>
  );
}
