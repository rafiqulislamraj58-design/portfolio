
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { ProjectItem } from "@/data/portfolio";
import { spotlight, SPOTLIGHT_STYLE } from "@/lib/spotlight";

gsap.registerPlugin(ScrollTrigger);

interface WorkSectionProps {
  projects: ProjectItem[];
}

export function WorkSection({ projects }: WorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".work-eyebrow", {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          });

          gsap.from(".work-heading-line", {
            yPercent: 100,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: "power4.out",
            scrollTrigger: {
              trigger: ".work-heading",
              start: "top 85%",
              once: true,
            },
          });

          gsap.from(".work-description", {
            y: 25,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".work-description",
              start: "top 90%",
              once: true,
            },
          });

          gsap.from(".work-card", {
            y: 55,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".work-grid",
              start: "top 82%",
              once: true,
            },
          });
        }
      );
    }, section);

    return () => ctx.revert();
  }, [projects.length]);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-hidden border-b border-white/10 bg-[#09080e] py-20 sm:py-24 lg:py-28"
    >
      {/* BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-violet-600/15 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}

        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-end">

          <div className="max-w-3xl">

            <div className="work-eyebrow mb-5 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />

              <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-violet-400 sm:text-xs">
                CHAPTER 02 // SELECTED WORK
              </p>
            </div>

            <h2
              id="work-heading"
              className="work-heading overflow-hidden font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
            >
              <span className="work-heading-line block">
                BUILT WITH
              </span>

              <span className="work-heading-line block bg-gradient-to-r from-violet-400 via-violet-500 to-violet-300 bg-clip-text text-transparent">
                PURPOSE.
              </span>
            </h2>

          </div>

          <div className="work-description max-w-sm md:pb-2">

            <p className="text-sm leading-7 text-white/60 sm:text-base">
              A collection of practical projects exploring full-stack
              development, backend engineering, authentication,
              database architecture and modern web experiences.
            </p>

            <div className="mt-5 flex items-center gap-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/50">
              <span className="h-px w-8 bg-violet-500" />
              INDEPENDENT DEVELOPMENT
            </div>

          </div>

        </div>

        {/* PROJECT COUNT */}

        <div className="mt-8 flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/45">
          <span>PROJECT ARCHIVE</span>

          <span>
            {String(projects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>

        {/* PROJECT GRID */}

        {projects.length > 0 ? (
          <div className="work-grid mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">

            {projects.map((project, index) => (
              <article
                key={project.id}
                onPointerMove={spotlight}
                className="work-card group relative flex flex-col overflow-hidden border border-white/15 bg-black/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/60 sm:p-8"
              >

                {/* SPOTLIGHT */}

                <div
                  aria-hidden="true"
                  style={SPOTLIGHT_STYLE}
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* TOP LINE */}

                <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-5">

                  <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-widest text-violet-400">
                    {project.code}
                  </span>

                  <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-widest text-white/30">
                    {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>

                </div>

                {/* PROJECT CONTENT */}

                <div className="relative z-10 flex flex-1 flex-col">

                  <div className="mt-7">

                    <span className="inline-block border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-wider text-violet-300">
                      {project.badge}
                    </span>

                    <h3 className="mt-5 font-[family-name:var(--font-anton)] text-3xl uppercase leading-tight text-white transition-colors duration-300 group-hover:text-violet-300 sm:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-white/45">
                      {project.role}
                    </p>

                  </div>

                  <p className="mt-6 text-sm leading-7 text-white/60">
                    {project.summary}
                  </p>

                  {/* HIGHLIGHTS */}

                  <div className="mt-7 border-t border-white/10 pt-5">

                    <p className="mb-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-violet-400">
                      KEY IMPLEMENTATIONS
                    </p>

                    <ul className="space-y-3">

                      {project.highlights.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-xs leading-6 text-white/65"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-violet-500" />
                          {item}
                        </li>
                      ))}

                    </ul>

                  </div>

                  {/* TECHNOLOGIES */}

                  <div className="mt-7 border-t border-white/10 pt-5">

                    <p className="mb-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/40">
                      TECHNOLOGY STACK
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {project.stack.map((tool) => (
                        <span
                          key={tool}
                          className="border border-white/15 bg-white/[0.04] px-3 py-2 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-wider text-white/70 transition-colors hover:border-violet-500 hover:text-violet-300"
                        >
                          {tool}
                        </span>
                      ))}

                    </div>

                  </div>

                  {/* PROJECT LINKS */}

                  <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-violet-500 bg-violet-600 px-4 py-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-white transition-all hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
                      >
                        VIEW LIVE PROJECT
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-white/20 px-4 py-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-white/70 transition-colors hover:border-violet-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
                      >
                        SOURCE CODE
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}

                  </div>

                </div>

              </article>
            ))}

          </div>
        ) : (
          <div className="mt-10 border border-dashed border-white/20 px-6 py-16 text-center">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-white/50">
              No projects available.
            </p>
          </div>
        )}

        {/* FOOTER */}

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center">

          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-white/45">
            DESIGN / ENGINEERING / DEPLOYMENT
          </p>

          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-violet-400">
            BUILT TO SOLVE REAL PROBLEMS
          </p>

        </div>

      </div>
    </section>
  );
}
