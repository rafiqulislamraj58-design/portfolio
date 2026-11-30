
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Layers,
  Eye,
  ArrowRight,
  Cpu,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import type { ProjectItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface WorkSectionProps {
  projects: ProjectItem[];
}

type ViewMode = "visual" | "blueprint";

export function WorkSection({ projects }: WorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const [modes, setModes] = useState<Record<string, ViewMode>>({});

  const prefersReducedMotion = useReducedMotion();

  const toggleMode = (id: string, nextMode: ViewMode) => {
    setModes((prev) => ({
      ...prev,
      [id]: nextMode,
    }));
  };

  // ==========================================
  // GSAP SCROLL ANIMATION
  // ==========================================

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".work-card");

      if (prefersReducedMotion) {
        gsap.set(cards, {
          opacity: 1,
          y: 0,
          x: 0,
          rotate: 0,
        });

        return;
      }

      cards.forEach((card, index) => {
        const directions = [
          { x: -28, y: 35, rotate: -1.2 },
          { x: 28, y: 45, rotate: 1.2 },
          { x: -18, y: 40, rotate: 0.8 },
          { x: 18, y: 30, rotate: -0.8 },
        ];

        const direction = directions[index % directions.length];

        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: direction.x,
            y: direction.y,
            rotate: direction.rotate,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotate: 0,
            duration: 0.8,
            delay: (index % 2) * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion, projects.length]);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative overflow-hidden border-b border-[var(--border-ink)] bg-[var(--bg-paper)] py-20 sm:py-24 lg:py-28"
    >
      {/* ==========================================
          BACKGROUND DECORATION
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-[var(--accent)] opacity-[0.035] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* ==========================================
            SECTION HEADER
        ========================================== */}

        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-ink)] pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />

              <p className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
                CHAPTER 02 // SELECTED WORK
              </p>
            </div>

            <h2 className="mt-4 font-[family-name:var(--font-anton)] text-4xl uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              BUILT & SHIPPED
              <br />
              <span className="text-[var(--accent)]">SYSTEMS.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm leading-7 text-[var(--ink-muted)] sm:text-base">
              A collection of digital products, engineering experiments,
              and full-stack applications built through practical
              problem-solving.
            </p>

            <p className="mt-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              EXPLORE THE WORK // {String(projects.length).padStart(2, "0")} PROJECTS
            </p>
          </div>
        </div>

        {/* ==========================================
            PROJECT GRID
        ========================================== */}

        <div className="work-grid mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => {
            const mode = modes[project.id] ?? "visual";

            return (
              <article
                key={project.id}
                className="work-card group relative flex h-full flex-col justify-between overflow-hidden border border-[var(--ink)] bg-[var(--bg-paper)] p-5 shadow-[5px_5px_0px_var(--ink)] transition-[box-shadow,border-color] duration-300 hover:border-[var(--accent)] hover:shadow-[8px_8px_0px_var(--accent)] sm:p-7"
              >
                {/* CARD INDEX */}

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-5 font-[family-name:var(--font-anton)] text-6xl leading-none text-[var(--ink)] opacity-[0.035] transition-opacity duration-300 group-hover:opacity-[0.08] sm:right-7 sm:top-7 sm:text-7xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative z-10">
                  {/* ==========================================
                      CARD TOP BAR
                  ========================================== */}

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-ink)] pb-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />

                      <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                        {project.code}
                      </span>
                    </div>

                    <span className="border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {project.badge}
                    </span>
                  </div>

                  {/* ==========================================
                      VIEW MODE SWITCHER
                  ========================================== */}

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div
                      role="group"
                      aria-label={`Display mode for ${project.title}`}
                      className="inline-flex border border-[var(--ink)] bg-[var(--bg-surface)] p-1"
                    >
                      <button
                        type="button"
                        aria-pressed={mode === "visual"}
                        onClick={() => toggleMode(project.id, "visual")}
                        className={`inline-flex items-center gap-2 px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                          mode === "visual"
                            ? "bg-[var(--ink)] text-white"
                            : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Overview
                      </button>

                      <button
                        type="button"
                        aria-pressed={mode === "blueprint"}
                        onClick={() => toggleMode(project.id, "blueprint")}
                        className={`inline-flex items-center gap-2 px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                          mode === "blueprint"
                            ? "bg-[var(--accent)] text-white"
                            : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <Layers className="h-3.5 w-3.5" />
                        Blueprint
                      </button>
                    </div>

                    <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-[var(--ink-muted)]">
                      {mode === "visual" ? "OVERVIEW MODE" : "SYSTEM MODE"}
                    </span>
                  </div>

                  {/* ==========================================
                      PROJECT TITLE
                  ========================================== */}

                  <div className="mt-6">
                    <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.15em] text-[var(--ink-muted)]">
                      {project.role}
                    </p>

                    <h3 className="mt-2 max-w-[90%] font-[family-name:var(--font-anton)] text-3xl uppercase leading-tight tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-4xl">
                      {project.title}
                      <span className="text-[var(--accent)]">.</span>
                    </h3>
                  </div>

                  {/* ==========================================
                      OVERVIEW / BLUEPRINT CONTENT
                  ========================================== */}

                  <div className="relative mt-5 min-h-[155px]">
                    <AnimatePresence mode="wait" initial={false}>
                      {mode === "visual" ? (
                        <motion.div
                          key="visual"
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, y: 10 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, y: -8 }
                          }
                          transition={{ duration: 0.22 }}
                          className="flex h-full flex-col justify-between"
                        >
                          <p className="text-sm leading-7 text-[var(--ink-muted)] sm:text-base">
                            {project.summary}
                          </p>

                          <div className="mt-5 flex items-center gap-2 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-[var(--accent)]">
                            <Sparkles className="h-3.5 w-3.5" />
                            Project Overview
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="blueprint"
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, y: 10 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, y: -8 }
                          }
                          transition={{ duration: 0.22 }}
                          className="border border-dashed border-[var(--ink)] bg-[var(--bg-surface)] p-4"
                        >
                          <div className="mb-4 flex items-center justify-between border-b border-dashed border-[var(--border-ink)] pb-3">
                            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                              <Cpu className="h-4 w-4" />
                              System Pipeline
                            </div>

                            <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-[var(--ink-muted)]">
                              {String(project.architecture.length).padStart(2, "0")} STEPS
                            </span>
                          </div>

                          <ol className="space-y-2.5">
                            {project.architecture.map((node, nodeIndex) => (
                              <li
                                key={`${project.id}-${nodeIndex}`}
                                className="flex items-start gap-3"
                              >
                                <span className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[var(--accent)]">
                                  {String(nodeIndex + 1).padStart(2, "0")}
                                </span>

                                <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />

                                <span className="text-xs leading-5 text-[var(--ink)]">
                                  {node}
                                </span>
                              </li>
                            ))}
                          </ol>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* ==========================================
                    CARD FOOTER
                ========================================== */}

                <div className="relative z-10 mt-7 border-t border-[var(--border-ink)] pt-5">
                  {/* TECH STACK */}

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--border-ink)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[9px] font-medium uppercase tracking-wider text-[var(--ink-muted)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* BOTTOM ACTION */}

                  <div className="mt-6 flex flex-col gap-4 border-t border-dashed border-[var(--border-ink)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-[var(--ink-muted)]">
                        CASE FILE
                      </p>

                      <p className="mt-1 max-w-[200px] truncate font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase text-[var(--ink)]">
                        /work/{project.slug}
                      </p>
                    </div>

                    <Link
                      href={`/work/${project.slug}`}
                      aria-label={`View full case study for ${project.title}`}
                      className="group/button inline-flex w-full items-center justify-between gap-5 border border-[var(--ink)] bg-[var(--ink)] px-4 py-3.5 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 sm:w-auto sm:justify-center"
                    >
                      <span className="text-white">
                        View Project
                      </span>

                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ==========================================
            BOTTOM SECTION NOTE
        ========================================== */}

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[var(--border-ink)] pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />

            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              Designed / Developed / Continuously Improving
            </p>
          </div>

          <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
            END OF CHAPTER 02
          </span>
        </div>
      </div>
    </section>
  );
}
