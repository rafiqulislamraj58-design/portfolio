
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

import type { ServiceItem } from "@/data/portfolio";
import { spotlight, SPOTLIGHT_STYLE } from "@/lib/spotlight";

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  services: ServiceItem[];
}

const DIRECTIONS = [
  { x: -45, y: 100, rotate: -4 },
  { x: 35, y: 65, rotate: 3 },
  { x: -25, y: 120, rotate: 2 },
  { x: 50, y: 80, rotate: -3 },
];

export function ServicesSection({ services }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();
    const select = gsap.utils.selector(section);

    mm.add(
      {
        desktop:
          "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile:
          "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.mobile);

        const eyebrow = select(".services-eyebrow");
        const heading = select(".services-heading-line");
        const description = select(".services-description");

        const grid = select(".services-grid")[0];
        const footer = select(".services-footer")[0];

        const cards = gsap.utils.toArray<HTMLElement>(
          ".service-card",
          section
        );

        const once = (trigger: Element, start = "top 85%") => ({
          trigger,
          start,
          once: true,
        });

        // SECTION INTRO ANIMATION
        const intro = gsap.timeline({
          scrollTrigger: once(section, "top 78%"),
        });

        intro
          .from(eyebrow, {
            x: -30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          })
          .from(
            heading,
            {
              yPercent: 110,
              opacity: 0,
              duration: 1.1,
              stagger: 0.16,
              ease: "power4.out",
            },
            "-=0.4"
          )
          .from(
            description,
            {
              y: 35,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
            },
            "-=0.65"
          );

        // SERVICE CARDS
        if (cards.length > 0 && grid) {
          cards.forEach((card, index) => {
            const direction = DIRECTIONS[index % DIRECTIONS.length];

            gsap.set(card, {
              x: isMobile ? 0 : direction.x,
              y: isMobile ? 65 + (index % 2) * 25 : direction.y,
              rotate: isMobile ? 0 : direction.rotate,
              scale: 0.94,
              opacity: 0,
            });
          });

          gsap.to(cards, {
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            duration: isMobile ? 0.9 : 1.2,
            stagger: {
              each: isMobile ? 0.13 : 0.19,
              from: "start",
            },
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: once(grid, "top 82%"),
          });

          // TOP BORDER ANIMATION
          gsap.from(select(".service-line"), {
            scaleX: 0,
            duration: 0.9,
            stagger: 0.16,
            ease: "power3.inOut",
            clearProps: "transform",
            scrollTrigger: once(grid, "top 80%"),
          });

          // DESKTOP DECORATION PARALLAX
          if (!isMobile) {
            cards.forEach((card) => {
              const decoration = card.querySelector(
                ".service-decoration"
              );

              if (!decoration) return;

              gsap.to(decoration, {
                y: 30,
                x: -12,
                rotate: 18,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.5,
                },
              });
            });
          }
        }

        // SECTION FOOTER ANIMATION
        if (footer) {
          gsap.from(footer, {
            y: 25,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: once(footer, "top 95%"),
          });
        }
      },
      section
    );

    return () => {
      mm.revert();
    };
  }, [services]);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-16 overflow-hidden border-b border-white/10 bg-[#07060b] py-20 sm:py-24 lg:py-28"
    >
      {/* BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full bg-violet-600/20 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-dashed border-violet-500/40"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* SECTION HEADER */}

        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="services-eyebrow mb-5 flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />

              <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.2em] text-violet-400 sm:text-xs">
                CHAPTER 05 // SERVICES
              </p>
            </div>

            <h2
              id="services-heading"
              className="overflow-hidden font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
            >
              <span className="services-heading-line block">
                HOW WE
              </span>

              <span className="services-heading-line block bg-gradient-to-r from-violet-400 via-violet-500 to-violet-300 bg-clip-text text-transparent">
                CAN BUILD.
              </span>
            </h2>
          </div>

          <div className="services-description max-w-sm md:pb-2">
            <p className="text-sm leading-7 text-white/60 sm:text-base">
              Focused engagements with clear scope, direct communication
              and working deliverables. From full-stack development to
              AI-powered experiences.
            </p>

            <div className="mt-5 flex items-center gap-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/50">
              <span className="h-px w-8 bg-violet-500" />
              SERVICES / CAPABILITIES
            </div>
          </div>
        </div>

        {/* SERVICE CARDS */}

        {services.length > 0 ? (
          <div className="services-grid mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {services.map((service, index) => {
              const number = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={service.code}
                  onPointerMove={spotlight}
                  className="service-card group relative isolate flex min-h-[300px] flex-col justify-between overflow-hidden border border-white/15 bg-white/[0.03] p-6 backdrop-blur-sm transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-2 hover:border-violet-500/70 hover:shadow-[0_30px_80px_-30px_rgba(139,92,246,0.55)] sm:min-h-[320px] sm:p-8"
                >
                  {/* CURSOR SPOTLIGHT */}

                  <div
                    aria-hidden="true"
                    style={SPOTLIGHT_STYLE}
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* ANIMATED TOP LINE */}

                  <div
                    aria-hidden="true"
                    className="service-line pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-violet-500 via-violet-400 to-transparent"
                  />

                  {/* DECORATIVE CIRCLE */}

                  <div
                    aria-hidden="true"
                    className="service-decoration pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border border-violet-500/30 transition-[border-color,opacity] duration-500 group-hover:border-violet-400"
                  />

                  {/* GHOST NUMBER */}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-6 right-4 font-[family-name:var(--font-anton)] text-[8rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)] transition-all duration-500 group-hover:[-webkit-text-stroke:1px_rgba(139,92,246,0.45)]"
                  >
                    {number}
                  </span>

                  {/* TOP LINE */}

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="border border-violet-500/50 bg-violet-500/10 px-2.5 py-1 font-[family-name:var(--font-mono)] text-sm font-bold tracking-wider text-violet-300">
                      {service.code}
                    </span>

                    <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/40">
                      SERVICE / {number}
                    </span>
                  </div>

                  {/* CONTENT */}

                  <div className="relative z-10 mt-12 flex-1">
                    <h3 className="max-w-md font-[family-name:var(--font-anton)] text-2xl uppercase leading-tight tracking-tight text-white transition-all duration-300 group-hover:translate-x-1 group-hover:text-violet-300 sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-white/60 sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  {/* FOOTER */}

                  <div className="relative z-10 mt-8 flex items-center justify-between gap-4 border-t border-dashed border-white/15 pt-5">
                    <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/50">
                      {service.proof}
                    </span>

                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-violet-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 border border-dashed border-white/20 px-6 py-16 text-center">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-white/50">
              No services available yet.
            </p>
          </div>
        )}

        {/* SECTION FOOTER */}

        <div className="services-footer mt-12 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center">
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/50">
            DESIGN / DEVELOP / DELIVER
          </p>

          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-violet-400">
            {String(services.length).padStart(2, "0")} SERVICES AVAILABLE
          </p>
        </div>
      </div>
    </section>
  );
}
