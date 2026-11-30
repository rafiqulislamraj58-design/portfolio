
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  FolderGit2,
  Globe,
  Layers3,
  Sparkles,
} from "lucide-react";

import { PORTFOLIO_DATA } from "@/data/portfolio";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static routes for all projects
export async function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((project) => ({
    slug: project.slug,
  }));
}

// Loading fallback
function ProjectLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--bg-paper)] text-[var(--ink)]">
      <div className="text-center">
        <div className="mx-auto mb-5 h-8 w-8 animate-spin rounded-full border-2 border-[var(--border-ink)] border-t-[var(--accent)]" />

        <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em]">
          Loading Project...
        </p>
      </div>
    </main>
  );
}

// ==========================================
// PROJECT DETAIL CONTENT
// params are accessed inside Suspense
// ==========================================

async function ProjectDetailContent({ params }: PageProps) {
  const { slug } = await params;

  const projects = PORTFOLIO_DATA.projects;

  const currentIndex = projects.findIndex(
    (item) => item.slug === slug
  );

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const nextProject =
    projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-paper)] text-[var(--ink)]">
      {/* ==========================================
          TOP NAVIGATION
      ========================================== */}

      <header className="sticky top-0 z-40 border-b border-[var(--border-ink)] bg-[var(--bg-paper)]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors hover:text-[var(--accent)] sm:text-xs"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to Selected Work</span>
          </Link>

          <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--accent)] sm:text-xs">
            {project.code} // CASE STUDY
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        {/* ==========================================
            PROJECT HERO
        ========================================== */}

        <section className="border-b border-[var(--border-ink)] pb-10 lg:pb-14">
          {/* PROJECT METADATA */}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.15em] sm:text-xs">
            <span className="border border-[var(--ink)] bg-[var(--ink)] px-3 py-1.5 font-semibold text-white">
              {project.code}
            </span>

            <span className="text-[var(--ink-muted)]">
              {project.role}
            </span>

            <span className="flex items-center gap-2 font-semibold text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {project.badge}
            </span>
          </div>

          {/* TITLE */}

          <h1 className="mt-7 max-w-5xl font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.92] tracking-tight sm:text-7xl md:text-8xl lg:text-[7.5rem]">
            {project.title}
            <span className="text-[var(--accent)]">.</span>
          </h1>

          {/* SUMMARY */}

          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <p className="max-w-3xl text-base leading-8 text-[var(--ink-muted)] sm:text-lg">
              {project.summary}
            </p>

            <div className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              PROJECT / {project.code}
            </div>
          </div>

          {/* ==========================================
              PROJECT PREVIEW
          ========================================== */}

          <div className="mt-10 border border-[var(--ink)] bg-[var(--bg-surface)] p-3 shadow-[6px_6px_0px_var(--ink)] sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[var(--border-ink)] pb-4 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-[var(--ink-muted)] sm:text-[10px]">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                PROJECT PREVIEW
              </span>

              <span className="break-all">
                /public/work/{project.slug}.webp
              </span>
            </div>

            <div className="relative flex min-h-[240px] flex-col items-center justify-center overflow-hidden px-4 py-12 text-center sm:min-h-[380px]">
              {/* Decorative background */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(var(--ink) 1px, transparent 1px), linear-gradient(90deg, var(--ink) 1px, transparent 1px)",
                  backgroundSize: "35px 35px",
                }}
              />

              <div className="relative z-10">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center border border-[var(--border-ink)] bg-[var(--bg-paper)]">
                  <Layers3 className="h-6 w-6 text-[var(--accent)]" />
                </div>

                <p className="font-[family-name:var(--font-serif)] text-2xl italic text-[var(--ink)] sm:text-4xl">
                  {project.title}
                </p>

                <p className="mx-auto mt-4 max-w-md font-[family-name:var(--font-mono)] text-[10px] leading-6 text-[var(--ink-muted)] sm:text-xs">
                  INTERFACE / ARCHITECTURE / IMPLEMENTATION
                  <br />
                  Add your project screenshot to the public/work directory.
                </p>
              </div>

              <span className="absolute bottom-4 right-4 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-[var(--ink-muted)]">
                FIG. 01
              </span>
            </div>
          </div>

          {/* ==========================================
              ACTION BUTTONS
          ========================================== */}

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 border border-[var(--ink)] bg-[var(--ink)] px-6 py-4 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4"
              >
                <Globe className="h-4 w-4 text-white" />
                <span className="text-white">Live Demo</span>
                <ArrowUpRight className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 border border-dashed border-[var(--border-ink)] bg-[var(--bg-surface)] px-5 py-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                <Globe className="h-4 w-4" />
                Live Link Pending
              </span>
            )}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 border border-[var(--ink)] bg-transparent px-6 py-4 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--ink)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4"
              >
                <FolderGit2 className="h-4 w-4 transition-colors group-hover:text-white" />
                <span>Source Code</span>
                <ArrowUpRight className="h-4 w-4 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 border border-dashed border-[var(--border-ink)] bg-[var(--bg-surface)] px-5 py-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                <FolderGit2 className="h-4 w-4" />
                Repo Link Pending
              </span>
            )}
          </div>
        </section>

        {/* ==========================================
            PROBLEM & SOLUTION
        ========================================== */}

        <section className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="group border border-[var(--ink)] bg-[var(--bg-paper)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_var(--ink)] sm:p-8">
            <div className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                01 // THE PROBLEM
              </span>

              <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--ink-muted)]">
                /
              </span>
            </div>

            <p className="mt-6 text-sm leading-8 text-[var(--ink-muted)] sm:text-base">
              {project.problem}
            </p>
          </article>

          <article className="group border border-[var(--ink)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_var(--accent)] sm:p-8">
            <div className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                02 // THE SOLUTION
              </span>

              <Sparkles className="h-4 w-4 text-[var(--accent)]" />
            </div>

            <p className="mt-6 text-sm leading-8 text-[var(--ink-muted)] sm:text-base">
              {project.solution}
            </p>
          </article>
        </section>

        {/* ==========================================
            FEATURES & ARCHITECTURE
        ========================================== */}

        <section className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* FEATURES */}

          <div className="border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-dashed border-[var(--border-ink)] pb-5">
              <h2 className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-widest">
                KEY FEATURES
              </h2>

              <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
            </div>

            <ul className="mt-6 space-y-4">
              {project.highlights.map((item, index) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-[var(--ink)]"
                >
                  <span className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ARCHITECTURE */}

          <div className="border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-dashed border-[var(--border-ink)] pb-5">
              <h2 className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-widest">
                <Cpu className="h-4 w-4 text-[var(--accent)]" />
                SYSTEM ARCHITECTURE
              </h2>

              <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-muted)]">
                FLOW
              </span>
            </div>

            <ol className="mt-6 space-y-3">
              {project.architecture.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 border border-dashed border-[var(--border-ink)] bg-[var(--bg-paper)] px-4 py-3 transition-colors duration-300 hover:border-[var(--accent)]"
                >
                  <span className="shrink-0 font-[family-name:var(--font-mono)] text-xs font-bold text-[var(--accent)]">
                    {String(index + 1).padStart(2, "0")}.
                  </span>

                  <span className="font-[family-name:var(--font-mono)] text-xs leading-6 text-[var(--ink)]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ==========================================
            TECH STACK
        ========================================== */}

        <section className="mt-14 border-y border-[var(--border-ink)] py-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-widest text-[var(--ink)]">
                TECHNOLOGIES USED
              </p>

              <p className="mt-2 text-xs text-[var(--ink-muted)]">
                Tools and technologies behind this project.
              </p>
            </div>

            <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--accent)]">
              STACK / {String(project.stack.length).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[var(--ink)] bg-[var(--bg-paper)] px-4 py-2.5 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--ink)] hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* ==========================================
            NEXT PROJECT
        ========================================== */}

        <section className="mt-14 overflow-hidden border border-[var(--ink)] bg-[var(--bg-surface)]">
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-9 md:flex-row md:items-center">
            <div>
              <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                NEXT CASE STUDY
              </p>

              <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-anton)] text-3xl uppercase leading-tight sm:text-5xl">
                {nextProject.title}
                <span className="text-[var(--accent)]">.</span>
              </h2>

              <p className="mt-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                {nextProject.code} // {nextProject.role}
              </p>
            </div>

            <Link
              href={`/work/${nextProject.slug}`}
              className="group inline-flex w-fit shrink-0 items-center justify-center gap-8 border border-[var(--ink)] bg-[var(--ink)] px-6 py-4 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4"
            >
              <span className="text-white">Read Next</span>

              <ArrowRight className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>

        {/* BACK TO WORK */}

        <div className="mt-8 flex justify-center">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-widest text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            Explore More Projects
          </Link>
        </div>
      </main>
    </div>
  );
}

// ==========================================
// PAGE COMPONENT
// Suspense handles asynchronous URL params
// ==========================================

export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ProjectLoading />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
