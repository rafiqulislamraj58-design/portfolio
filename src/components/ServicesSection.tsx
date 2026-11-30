
"use client";

import {
  useLayoutEffect,
  useRef,
  type MouseEvent,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { ServiceItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  services: ServiceItem[];
}

export function ServicesSection({
  services,
}: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const removeListeners: (() => void)[] = [];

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

          const cards = gsap.utils.toArray<HTMLElement>(
            ".service-card"
          );

          // ==========================================
          // INITIAL STATES
          // ==========================================

          gsap.set(
            [
              ".services-eyebrow",
              ".services-description",
              ".services-footer",
            ],
            {
              willChange: "transform, opacity",
            }
          );

          gsap.set(".services-heading-line", {
            yPercent: 110,
            opacity: 0,
          });

          // Different starting positions for every card.
          cards.forEach((card, index) => {
            const directions = [
              { x: -45, y: 100, rotate: -4 },
              { x: 35, y: 65, rotate: 3 },
              { x: -25, y: 120, rotate: 2 },
              { x: 50, y: 80, rotate: -3 },
            ];

            const direction = directions[index % directions.length];

            gsap.set(card, {
              x: isMobile ? 0 : direction.x,
              y: isMobile
                ? 65 + (index % 2) * 25
                : direction.y,
              rotate: isMobile ? 0 : direction.rotate,
              scale: 0.94,
              opacity: 0,
              transformPerspective: 1000,
              transformOrigin: "center center",
              willChange: "transform, opacity",
            });
          });

          gsap.set(".service-line", {
            scaleX: 0,
            transformOrigin: "left center",
          });

          gsap.set(".service-decoration", {
            rotate: -90,
            scale: 0.4,
            opacity: 0,
          });

          // ==========================================
          // SECTION INTRO
          // ==========================================

          const intro = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          });

          intro.fromTo(
            ".services-eyebrow",
            {
              x: -30,
              opacity: 0,
              filter: "blur(8px)",
            },
            {
              x: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.8,
              ease: "power3.out",
            }
          );

          // ==========================================
          // HEADING REVEAL
          // ==========================================

          intro.to(
            ".services-heading-line",
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.16,
              ease: "power4.out",
            },
            "-=0.4"
          );

          // ==========================================
          // DESCRIPTION REVEAL
          // ==========================================

          intro.fromTo(
            ".services-description",
            {
              y: 35,
              opacity: 0,
              filter: "blur(8px)",
            },
            {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.9,
              ease: "power3.out",
            },
            "-=0.65"
          );

          // ==========================================
          // ORGANIC CARD ENTRANCE
          // ==========================================

          if (cards.length) {
            gsap.to(cards, {
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              opacity: 1,

              duration: isMobile ? 0.9 : 1.2,

              stagger: {
                each: isMobile ? 0.13 : 0.19,
                from: "center",
              },

              ease: "power4.out",

              scrollTrigger: {
                trigger: ".services-grid",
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
          // CARD BORDER ANIMATION
          // ==========================================

          gsap.to(".service-line", {
            scaleX: 1,
            duration: 0.9,
            stagger: 0.16,
            ease: "power3.inOut",

            scrollTrigger: {
              trigger: ".services-grid",
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          });

          // ==========================================
          // DECORATIVE CIRCLE
          // ==========================================

          gsap.to(".service-decoration", {
            rotate: 0,
            scale: 1,
            opacity: 0.22,
            duration: 1.3,
            stagger: 0.15,
            ease: "elastic.out(1, 0.65)",

            scrollTrigger: {
              trigger: ".services-grid",
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          });

          // ==========================================
          // DESKTOP PARALLAX
          // ==========================================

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

          // ==========================================
          // FOOTER REVEAL
          // ==========================================

          gsap.fromTo(
            ".services-footer",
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
                trigger: ".services-footer",
                start: "top 95%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // ==========================================
          // DESKTOP HOVER INTERACTIONS
          // ==========================================

          if (!isMobile) {
            cards.forEach((card) => {
              const decoration = card.querySelector(
                ".service-decoration"
              );

              const line = card.querySelector(".service-line");
              const title = card.querySelector("h3");
              const arrow = card.querySelector(".service-arrow");

              const hoverTimeline = gsap.timeline({
                paused: true,
              });

              hoverTimeline
                .to(
                  card,
                  {
                    y: -8,
                    scale: 1.015,
                    duration: 0.35,
                    ease: "power3.out",
                  },
                  0
                )
                .to(
                  card,
                  {
                    boxShadow: "9px 9px 0px var(--ink)",
                    borderColor: "var(--accent)",
                    duration: 0.35,
                    ease: "power2.out",
                  },
                  0
                );

              if (decoration) {
                hoverTimeline.to(
                  decoration,
                  {
                    scale: 1.25,
                    rotate: 35,
                    opacity: 0.4,
                    duration: 0.5,
                    ease: "power3.out",
                  },
                  0
                );
              }

              if (title) {
                hoverTimeline.to(
                  title,
                  {
                    x: 5,
                    duration: 0.35,
                    ease: "power3.out",
                  },
                  0
                );
              }

              if (arrow) {
                hoverTimeline.to(
                  arrow,
                  {
                    x: 6,
                    y: -4,
                    duration: 0.35,
                    ease: "power3.out",
                  },
                  0
                );
              }

              if (line) {
                hoverTimeline.to(
                  line,
                  {
                    height: 4,
                    duration: 0.3,
                  },
                  0
                );
              }

              const onEnter = () => {
                hoverTimeline.play();
              };

              const onLeave = () => {
                hoverTimeline.reverse();
              };

              card.addEventListener("mouseenter", onEnter);
              card.addEventListener("mouseleave", onLeave);

              removeListeners.push(() => {
                card.removeEventListener("mouseenter", onEnter);
                card.removeEventListener("mouseleave", onLeave);
                hoverTimeline.kill();
              });
            });
          }
        }
      );
    }, section);

    return () => {
      removeListeners.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  // ==========================================
  // MOUSE SPOTLIGHT
  // ==========================================

  const handleMouseMove = (
    event: MouseEvent<HTMLElement>
  ) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden border-b border-[var(--border-ink)] bg-[var(--bg-surface)] py-20 sm:py-24 lg:py-28"
    >
      {/* BACKGROUND DECORATION */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-px bg-[var(--border-ink)] opacity-40"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* SECTION HEADER */}

        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-ink)] pb-8 md:flex-row md:items-end">

          <div className="max-w-3xl">

            <div className="services-eyebrow mb-4 flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />

              <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
                CHAPTER 05 // SERVICES
              </p>
            </div>

            <h2
              id="services-heading"
              className="services-heading overflow-hidden font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
            >
              <span className="services-heading-line block">
                HOW WE
              </span>

              <span className="services-heading-line block text-[var(--accent)]">
                CAN BUILD.
              </span>
            </h2>

          </div>

          <div className="services-description max-w-sm md:pb-2">

            <p className="text-sm leading-7 text-[var(--ink-muted)] sm:text-base">
              Focused engagements with clear scope, direct communication,
              and working deliverables. From full-stack development to
              AI-powered experiences.
            </p>

            <div className="mt-5 flex items-center gap-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              <span className="h-px w-8 bg-[var(--accent)]" />
              SERVICES / CAPABILITIES
            </div>

          </div>
        </div>

        {/* SERVICE CARDS */}

        {services.length > 0 ? (
          <div className="services-grid mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">

            {services.map((service, index) => (
              <article
                key={service.code}
                onMouseMove={handleMouseMove}
                className="service-card group relative isolate flex min-h-[300px] flex-col justify-between overflow-hidden border border-[var(--border-ink)] bg-[var(--bg-paper)] p-6 transition-colors duration-300 sm:min-h-[320px] sm:p-8"
                style={
                  {
                    "--mouse-x": "50%",
                    "--mouse-y": "50%",
                  } as React.CSSProperties
                }
              >

                {/* MOUSE SPOTLIGHT */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(280px circle at var(--mouse-x) var(--mouse-y), color-mix(in srgb, var(--accent) 13%, transparent), transparent 75%)",
                  }}
                />

                {/* TOP LINE */}

                <div className="relative z-10 flex items-center justify-between">

                  <span className="font-[family-name:var(--font-mono)] text-lg font-bold tracking-wider text-[var(--accent)]">
                    {service.code}
                  </span>

                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                    SERVICE / {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                {/* CARD CONTENT */}

                <div className="relative z-10 mt-12 flex-1">

                  <h3 className="max-w-md font-[family-name:var(--font-anton)] text-2xl uppercase leading-tight tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--ink-muted)] sm:text-base">
                    {service.description}
                  </p>

                </div>

                {/* CARD FOOTER */}

                <div className="relative z-10 mt-8 flex items-center justify-between border-t border-dashed border-[var(--border-ink)] pt-5">

                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                    {service.proof}
                  </span>

                  <span className="service-arrow font-[family-name:var(--font-mono)] text-lg text-[var(--accent)]">
                    ↗
                  </span>

                </div>

                {/* ANIMATED BORDER */}

                <div
                  aria-hidden="true"
                  className="service-line pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left bg-[var(--accent)]"
                />

                {/* DECORATIVE CIRCLE */}

                <div
                  aria-hidden="true"
                  className="service-decoration pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border border-[var(--accent)]"
                />

              </article>
            ))}

          </div>
        ) : (
          <div className="mt-12 border border-dashed border-[var(--border-ink)] px-6 py-16 text-center">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              No services available yet.
            </p>
          </div>
        )}

        {/* SECTION FOOTER */}

        <div className="services-footer mt-12 flex flex-col justify-between gap-3 border-t border-[var(--border-ink)] pt-5 sm:flex-row sm:items-center">

          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
            DESIGN / DEVELOP / DELIVER
          </p>

          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--accent)]">
            {String(services.length).padStart(2, "0")} SERVICES AVAILABLE
          </p>

        </div>

      </div>
    </section>
  );
}
