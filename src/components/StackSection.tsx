"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { StackLayer } from "@/data/portfolio";
import { spotlight, SPOTLIGHT_STYLE } from "@/lib/spotlight";

gsap.registerPlugin(ScrollTrigger);

interface StackSectionProps {
  layers: StackLayer[];
}

export function StackSection({ layers }: StackSectionProps) {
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

        gsap.from(".stack-eyebrow", {
          x: -25,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: once(section),
        });

        gsap.from(".stack-heading-line", {
          yPercent: 110,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: once(".stack-heading", "top 88%"),
        });

        gsap.from(".stack-description", {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: once(section, "top 80%"),
        });

        gsap.from(".stack-row", {
          y: isMobile ? 30 : 55,
          opacity: 0,
          duration: 0.9,
          stagger: isMobile ? 0.1 : 0.15,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: once(".stack-list", "top 82%"),
        });

        gsap.from(".stack-tool", {
          y: 12,
          opacity: 0,
          scale: 0.9,
          duration: 0.5,
          stagger: 0.03,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: once(".stack-list", "top 78%"),
        });

        // Connector line draws as you scroll through the list
        gsap.fromTo(
          ".stack-connector",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".stack-list",
              start: "top 70%",
              end: "bottom 70%",
              scrub: true,
            },
          }
        );

        gsap.from(".stack-footer", {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: once(".stack-footer", "top 95%"),
        });
      },
      section
    );

    return () => mm.revert();
  }, [layers.length]);

  return (
    <section
      ref={sectionRef}
      id="stack"
      aria-labelledby="stack-heading"
      className="relative scroll-mt-16 overflow-hidden border-b border-white/10 bg-[#07060b] py-20 sm:py-24 lg:py-28"
    >
      {/* BACKGROUND GRID */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* ==========================================
            SECTION HEADER
        ========================================== */}

        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="stack-eyebrow mb-5 flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />

              <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.2em] text-violet-400 sm:text-xs">
                CHAPTER 03 // TECHNICAL ARCHITECTURE
              </p>
            </div>

            <h2
              id="stack-heading"
              className="stack-heading overflow-hidden font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
            >
              <span className="stack-heading-line block">HOW THE</span>
              <span className="stack-heading-line block bg-gradient-to-r from-violet-400 via-violet-500 to-violet-300 bg-clip-text text-transparent">
                STACK WORKS.
              </span>
            </h2>
          </div>

          <div className="stack-description max-w-sm md:pb-2">
            <p className="text-sm leading-7 text-white/60 sm:text-base">
              No random logo wall. Every technology has a purpose, connecting
              interfaces, APIs, data, automation and deployment into working
              products.
            </p>

            <div className="mt-5 flex items-center gap-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/50">
              <span className="h-px w-8 bg-violet-500" />
              SYSTEM / ARCHITECTURE
            </div>
          </div>
        </div>

        {/* ==========================================
            STACK LAYERS
        ========================================== */}

        {layers.length > 0 ? (
          <div className="stack-list relative mt-12 border border-white/15 bg-black/60 backdrop-blur-sm">
            {/* VERTICAL CONNECTOR */}

            <div
              aria-hidden="true"
              className="stack-connector pointer-events-none absolute bottom-0 left-[44px] top-0 z-0 w-px origin-top bg-violet-500 shadow-[0_0_14px_rgba(139,92,246,0.9)] sm:left-[52px]"
            />

            {layers.map((layer, index) => (
              <article
                key={layer.layerNo}
                onPointerMove={spotlight}
                className="stack-row group relative grid grid-cols-1 gap-6 overflow-hidden p-6 transition-colors duration-300 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-5"
              >
                {/* cursor spotlight */}
                <div
                  aria-hidden="true"
                  style={SPOTLIGHT_STYLE}
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* ghost layer number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 font-[family-name:var(--font-anton)] text-[9rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.06)] transition-all duration-500 group-hover:[-webkit-text-stroke:1px_rgba(139,92,246,0.35)] lg:block"
                >
                  {String(layer.layerNo).padStart(2, "0")}
                </span>

                {/* LAYER INFO */}

                <div className="relative z-10 lg:col-span-4">
                  <div className="flex items-center gap-4">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center border border-violet-500/60 bg-black font-[family-name:var(--font-mono)] text-xs font-bold text-violet-400 transition-all duration-300 group-hover:border-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:shadow-[0_0_24px_rgba(139,92,246,0.7)]">
                      {String(layer.layerNo).padStart(2, "0")}
                    </div>

                    <div className="min-w-0">
                      <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.2em] text-white/45">
                        ARCHITECTURE / LAYER {String(layer.layerNo).padStart(2, "0")}
                      </p>

                      <h3 className="mt-1 font-[family-name:var(--font-anton)] text-2xl uppercase leading-tight tracking-tight text-white transition-colors duration-300 group-hover:text-violet-300 sm:text-3xl">
                        {layer.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 pl-14 text-xs leading-6 text-white/55 sm:text-sm">
                    {layer.subtitle}
                  </p>
                </div>

                {/* TOOL CHIPS */}

                <div className="relative z-10 flex flex-wrap gap-2 lg:col-span-5">
                  {layer.tools.map((tool) => (
                    <span
                      key={tool}
                      className="stack-tool inline-flex cursor-default items-center border border-white/15 bg-white/[0.04] px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider text-white/85 transition-all duration-200 hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-600 hover:text-white hover:shadow-[0_8px_24px_rgba(139,92,246,0.4)] sm:text-xs"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* APPLIED IN */}

                <div className="relative z-10 flex flex-col gap-2 border-t border-dashed border-white/15 pt-4 lg:col-span-3 lg:items-end lg:border-t-0 lg:pt-0 lg:text-right">
                  <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.2em] text-white/45">
                    APPLIED IN
                  </span>

                  <span className="max-w-full font-[family-name:var(--font-mono)] text-xs font-medium leading-6 text-white lg:max-w-[190px]">
                    {layer.usedIn}
                  </span>

                  <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-violet-400">
                    {String(layer.tools.length).padStart(2, "0")} TECHNOLOGIES
                  </span>
                </div>

                {/* DIVIDER */}

                {index !== layers.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-white/10"
                  />
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 border border-dashed border-white/20 px-6 py-16 text-center">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-white/50">
              No technology layers available.
            </p>
          </div>
        )}

        {/* FOOTER */}

        <div className="stack-footer mt-10 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center">
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/50">
            FRONTEND / BACKEND / DATA / AI / DEPLOYMENT
          </p>

          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-violet-400">
            {String(layers.length).padStart(2, "0")} SYSTEM LAYERS DOCUMENTED
          </p>
        </div>
      </div>
    </section>
  );
}