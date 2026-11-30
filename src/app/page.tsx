
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowDownRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Marquee } from "@/components/Marquee";
import { ScrollProgress } from "@/components/ScrollProgress";
import { WorkSection } from "@/components/WorkSection";
import { StackSection } from "@/components/StackSection";
import { ProofSection } from "@/components/ProofSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactFooter } from "@/components/ContactFooter";
import { CustomCursor } from "@/components/CustomCursor";

import { PORTFOLIO_DATA } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  // ==========================================
  // GLOBAL PAGE ANIMATIONS
  // ==========================================

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    // Respect accessibility preferences
    if (motionQuery.matches) return;

    const ctx = gsap.context(() => {

      // ========================================
      // 01. HERO ENTRANCE
      // ========================================

      const heroElements = gsap.utils.toArray<HTMLElement>(
        ".hero-stagger"
      );

      gsap.fromTo(
        heroElements,
        {
          y: 32,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      // ========================================
      // 02. HERO DECORATIVE MOTION
      // ========================================

      gsap.to(".hero-decoration", {
        rotate: 360,
        duration: 35,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-pulse", {
        scale: 1.35,
        opacity: 0.45,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // ========================================
      // 03. SECTION REVEALS
      // ========================================

      const revealSections = [
        {
          selector: "#stack .divide-y > div",
          trigger: "#stack",
          x: -22,
        },
        {
          selector: "#experience .grid > div",
          trigger: "#experience",
          x: 0,
        },
      ];

      revealSections.forEach((section) => {
        const elements = gsap.utils.toArray<HTMLElement>(
          section.selector
        );

        if (!elements.length) return;

        gsap.fromTo(
          elements,
          {
            y: 24,
            x: section.x,
            opacity: 0,
          },
          {
            y: 0,
            x: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section.trigger,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // ========================================
      // 04. WORK SECTION REVEAL
      // ========================================

      const workHeading = page.querySelector(".work-heading");

      if (workHeading) {
        gsap.fromTo(
          workHeading,
          {
            y: 35,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: workHeading,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

    }, page);

    // ========================================
    // REFRESH AFTER INITIAL LAYOUT
    // ========================================

    const refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    // ========================================
    // CLEANUP
    // ========================================

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      ctx.revert();
    };

  }, []);

  return (
    <div
      ref={pageRef}
      className="min-h-screen overflow-x-clip bg-[var(--bg-paper)] text-[var(--ink)]"
    >

      {/* =====================================
          ACCESSIBILITY
      ====================================== */}

      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-20 bg-[var(--accent)] px-4 py-3 font-[family-name:var(--font-mono)] text-xs text-white transition-transform focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)]"
      >
        Skip to content
      </a>

      {/* =====================================
          GLOBAL COMPONENTS
      ====================================== */}

      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main id="main">

        {/* =====================================
            CHAPTER 01: OPENING
        ====================================== */}

        <section
          id="opening"
          aria-labelledby="hero-title"
          className="relative isolate overflow-hidden border-b border-[var(--border-ink)] bg-editorial-grid"
        >

          {/* BACKGROUND DECORATION */}

          <div
            className="pointer-events-none absolute -right-20 top-24 -z-10 h-72 w-72 rounded-full border border-[var(--border-ink)] opacity-50 sm:h-96 sm:w-96"
            aria-hidden="true"
          />

          <div
            className="hero-decoration pointer-events-none absolute -right-8 top-40 -z-10 hidden h-48 w-48 border border-dashed border-[var(--accent)] opacity-30 lg:block"
            aria-hidden="true"
          />

          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

            {/* TOP ISSUE STRIP */}

            <div className="hero-stagger flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-ink)] pb-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] sm:text-xs">

              <span>
                CHAPTER 01 // THE OPENING
              </span>

              <span>
                {PORTFOLIO_DATA.location}
              </span>

              <span className="inline-flex items-center gap-2 font-semibold text-[var(--ink)]">
                <span className="hero-pulse h-2 w-2 rounded-full bg-[var(--accent)]" />

                {PORTFOLIO_DATA.availability}
              </span>

            </div>

            {/* HERO CONTENT GRID */}

            <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:items-end lg:gap-8">

              {/* LEFT CONTENT */}

              <div className="lg:col-span-8">

                <p className="hero-stagger mb-4 flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[var(--accent)]">

                  <span className="h-px w-8 bg-[var(--accent)]" />

                  {PORTFOLIO_DATA.name}

                </p>

                {/* MAIN HEADING */}

                <h1
                  id="hero-title"
                  className="hero-stagger max-w-5xl font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.94] tracking-tight sm:text-7xl md:text-8xl lg:text-[7.5rem]"
                >
                  {PORTFOLIO_DATA.headlineTop}
                </h1>

                {/* ITALIC HEADING */}

                <p className="hero-stagger mt-4 font-[family-name:var(--font-serif)] text-3xl italic leading-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
                  {PORTFOLIO_DATA.headlineItalic}
                </p>

                {/* DESCRIPTION */}

                <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                  {PORTFOLIO_DATA.subcopy}
                </p>

                {/* =================================
                    CTA BUTTONS
                ================================== */}

                <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3">

                  {/* PRIMARY BUTTON */}

                  <a
                    href="#work"
                    className="group inline-flex items-center gap-3 border border-[var(--ink)] bg-[var(--ink)] px-5 py-3.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white hover:shadow-[4px_4px_0px_var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:text-xs"
                  >

                    <span className="text-white transition-colors duration-300 group-hover:text-white">
                      Explore Selected Work
                    </span>

                    <ArrowDownRight className="h-4 w-4 shrink-0 text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />

                  </a>

                  {/* SECONDARY BUTTON */}

                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-3 border border-[var(--ink)] bg-transparent px-5 py-3.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[var(--ink)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white hover:shadow-[4px_4px_0px_var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:text-xs"
                  >

                    <span className="transition-colors duration-300 group-hover:text-white">
                      Start a Build
                    </span>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />

                  </a>

                </div>

                {/* EDITORIAL NOTE */}

                <div className="hero-stagger mt-10 flex items-center gap-3 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.15em] text-[var(--ink-muted)] sm:text-[10px]">

                  <span className="h-px w-8 bg-[var(--border-ink)]" />

                  Building digital experiences with purpose.

                </div>

              </div>

              {/* =================================
                  RIGHT SPECIFICATION CARD
              ================================== */}

              <div className="hero-stagger lg:col-span-4">

                <div className="group relative border border-[var(--ink)] bg-[var(--bg-paper)] p-5 shadow-[6px_6px_0px_var(--ink)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0px_var(--accent)] sm:p-6">

                  {/* CARD TOP */}

                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border-ink)] pb-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider">

                    <span>
                      Edition Spec / 001
                    </span>

                    <span className="inline-flex items-center gap-1.5 font-bold text-[var(--accent)]">

                      <Sparkles className="h-3.5 w-3.5" />

                      MERN + NEXT + AI

                    </span>

                  </div>

                  {/* CARD DETAILS */}

                  <dl className="mt-5 space-y-4 text-sm">

                    {/* FRONTEND */}

                    <div className="flex flex-col justify-between gap-2 border-b border-dashed border-[var(--border-ink)] pb-3 sm:flex-row sm:items-start sm:gap-4">

                      <dt className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Frontend
                      </dt>

                      <dd className="text-left font-medium sm:text-right">
                        Next.js, React, Tailwind
                      </dd>

                    </div>

                    {/* BACKEND */}

                    <div className="flex flex-col justify-between gap-2 border-b border-dashed border-[var(--border-ink)] pb-3 sm:flex-row sm:items-start sm:gap-4">

                      <dt className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Backend
                      </dt>

                      <dd className="text-left font-medium sm:text-right">
                        Node.js, Express, MongoDB, JWT
                      </dd>

                    </div>

                    {/* FOCUS */}

                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-4">

                      <dt className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Focus
                      </dt>

                      <dd className="text-left font-medium sm:text-right">
                        Full-Stack Development
                      </dd>

                    </div>

                  </dl>

                  {/* BOTTOM MARKER */}

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-ink)] pt-4 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-[var(--ink-muted)]">

                    <span>
                      Independent Developer
                    </span>

                    <span className="text-[var(--accent)]">
                      ● Available
                    </span>

                  </div>

                </div>

                {/* DECORATIVE CARD LABEL */}

                <div className="mt-4 flex items-center justify-between font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-[var(--ink-muted)]">

                  <span>
                    Personal Portfolio
                  </span>

                  <span>
                    Gazipur, Bangladesh
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* SKILLS MARQUEE */}

          <Marquee items={PORTFOLIO_DATA.marqueeItems} />

        </section>

        {/* =====================================
            CHAPTER 02: SELECTED WORK
        ====================================== */}

        <section aria-label="Selected projects">
          <WorkSection projects={PORTFOLIO_DATA.projects} />
        </section>

        {/* =====================================
            CHAPTER 03: TECHNICAL STACK
        ====================================== */}

        <section aria-label="Technical stack">
          <StackSection layers={PORTFOLIO_DATA.stackLayers} />
        </section>

        {/* =====================================
            CHAPTER 04: EXPERIENCE & PROOF
        ====================================== */}

        <section aria-label="Experience and track record">
          <ProofSection items={PORTFOLIO_DATA.proofItems} />
        </section>

        {/* =====================================
            CHAPTER 05: SERVICES
        ====================================== */}

        <section aria-label="Services">
          <ServicesSection services={PORTFOLIO_DATA.services} />
        </section>

      </main>

      {/* =====================================
          CHAPTER 06: CONTACT & COLOPHON
      ====================================== */}

      <ContactFooter
        email={PORTFOLIO_DATA.email}
        location={PORTFOLIO_DATA.location}
        name={PORTFOLIO_DATA.name}
        volume={PORTFOLIO_DATA.volume}
      />

    </div>
  );
}
