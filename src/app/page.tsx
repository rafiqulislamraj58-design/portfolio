"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Marquee } from "@/components/Marquee";
import { ScrollProgress } from "@/components/ScrollProgress";
import { WorkSection } from "@/components/WorkSection";
import { StackSection } from "@/components/StackSection";
import { ProofSection } from "@/components/ProofSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactFooter } from "@/components/ContactFooter";
import { CustomCursor } from "@/components/CustomCursor";
import { HalftonePortrait } from "@/components/HalftonePortrait";
import { PORTFOLIO_DATA } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Lightweight binary rain canvas. It is decorative and never blocks interaction. */
function BinaryMatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const fontSize = isMobile ? 11 : 13;
    let columns = 0;
    let drops: number[] = [];
    let frame = 0;
    let animationId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.ceil(rect.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.fillStyle = "rgba(0, 0, 0, 0.075)";
      context.fillRect(0, 0, width, height);
      context.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const digit = Math.random() > 0.5 ? "1" : "0";
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        context.fillStyle = Math.random() > 0.985
          ? "rgba(167, 139, 250, 0.62)"
          : "rgba(139, 92, 246, 0.20)";
        context.fillText(digit, x, y);
        if (y > height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += isMobile ? 0.22 : 0.32;
      }
    };

    resize();
    context.fillStyle = "#000";
    context.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

    const animate = () => {
      frame += 1;
      if (frame % 2 === 0) draw();
      animationId = window.requestAnimationFrame(animate);
    };

    if (!reduceMotion) animate();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    return () => {
      window.cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}

/** Mouse-following spotlight layer for the hero. */
function HeroSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = spotlightRef.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduceMotion || !finePointer) return;

    const move = (event: PointerEvent) => {
      const bounds = element.parentElement?.getBoundingClientRect();
      if (!bounds) return;
      gsap.to(element, {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
        duration: 0.45,
        ease: "power3.out",
        overwrite: true,
      });
    };

    const parent = element.parentElement;
    parent?.addEventListener("pointermove", move);
    return () => parent?.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      ref={spotlightRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-[1] hidden h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 mix-blend-screen md:block"
      style={{
        background:
          "radial-gradient(circle, rgba(139,92,246,0.17) 0%, rgba(139,92,246,0.07) 32%, transparent 70%)",
      }}
    />
  );
}

/** Cohort-style typography: each glyph starts as a fine outline, then fills with solid ink. */
function RevealText({
  text,
  className,
  id,
}: {
  text: string;
  className: string;
  id?: string;
}) {
  return (
    <span className={`block overflow-hidden ${className}`} id={id} aria-label={text}>
      <span aria-hidden="true" className="text-reveal-inner inline-block">
        {Array.from(text).map((character, index) => {
          const displayCharacter = character === " " ? "\u00A0" : character;
          return (
            <span
              key={`${character}-${index}`}
              className={`text-reveal-char relative inline-block ${character === " " ? "whitespace-pre" : ""}`}
            >
              <span className="text-reveal-outline pointer-events-none absolute inset-0" aria-hidden="true">
                {displayCharacter}
              </span>
              <span className="text-reveal-fill relative inline-block" aria-hidden="true">
                {displayCharacter}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        // HERO: intro elements enter first, then heading characters reveal in sequence.
        const heroMeta = gsap.utils.toArray<HTMLElement>(".hero-meta", page);
        gsap.fromTo(
          heroMeta,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );

        // Cohort-inspired outline-to-solid reveal.
        const titleChars = gsap.utils.toArray<HTMLElement>(".text-reveal-char", page);
        const titleFills = gsap.utils.toArray<HTMLElement>(".text-reveal-fill", page);
        const titleOutlines = gsap.utils.toArray<HTMLElement>(".text-reveal-outline", page);

        gsap.set(titleChars, {
          yPercent: 24,
          opacity: 0,
          rotateX: -35,
          transformOrigin: "50% 100%",
        });

        gsap.set(titleFills, {
          clipPath: "inset(100% 0 0 0)",
        });

        gsap.set(titleOutlines, {
          opacity: 0,
          color: "transparent",
          WebkitTextStroke: "1px rgba(196,181,253,0.78)",
        });

        const headingTimeline = gsap.timeline({ delay: 0.16 });

        headingTimeline
          .to(titleChars, {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.72,
            stagger: 0.045,
            ease: "power4.out",
          })
          .to(titleOutlines, {
            opacity: 1,
            duration: 0.22,
            stagger: 0.045,
            ease: "power1.out",
          }, "<0.08")
          .to(titleFills, {
            clipPath: "inset(0% 0 0 0)",
            duration: 0.68,
            stagger: 0.045,
            ease: "power3.inOut",
          }, "<0.18")
          .to(titleOutlines, {
            opacity: 0,
            duration: 0.35,
            stagger: 0.035,
            ease: "power2.out",
          }, "<0.28");

        gsap.fromTo(
          ".hero-copy, .hero-actions, .hero-footnote",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.13,
            delay: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );

        // Portrait floats gently without changing its dimensions or position in the layout.
        const portrait = page.querySelector<HTMLElement>(".portrait-float");
        if (portrait) {
          gsap.to(portrait, {
            y: -12,
            duration: 3.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        const pulse = page.querySelector<HTMLElement>(".hero-pulse");
        if (pulse) {
          gsap.to(pulse, {
            scale: 1.45,
            opacity: 0.48,
            duration: 1.7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        // Reveal content sections as they enter the viewport.
        const revealGroups = [
          { selector: "#work .work-heading, #work [data-reveal]", trigger: "#work" },
          { selector: "#stack .divide-y > div", trigger: "#stack" },
          { selector: "#experience .grid > div", trigger: "#experience" },
          { selector: "#services [data-reveal]", trigger: "#services" },
        ];

        revealGroups.forEach(({ selector, trigger }) => {
          const triggerElement = page.querySelector(trigger);
          const elements = gsap.utils.toArray<HTMLElement>(selector, page);
          if (!triggerElement || elements.length === 0) return;

          gsap.fromTo(
            elements,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: triggerElement,
                start: "top 82%",
                once: true,
              },
            }
          );
        });

        const workHeading = page.querySelector<HTMLElement>(".work-heading");
        if (workHeading) {
          gsap.fromTo(
            workHeading,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: workHeading, start: "top 88%", once: true },
            }
          );
        }
      });
    }, page);

    let active = true;
    document.fonts?.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      active = false;
      cancelAnimationFrame(refreshFrame);
      context.revert();
      media.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-black text-white">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-20 bg-violet-600 px-4 py-3 font-[family-name:var(--font-mono)] text-xs text-white transition-transform focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
      >
        Skip to content
      </a>

      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main id="main">
        <section
          id="opening"
          aria-labelledby="hero-title"
          className="relative isolate overflow-hidden border-b border-white/10 bg-black"
        >
          {/* Decorative digital matrix and interactive spotlight stay behind all content. */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <BinaryMatrixBackground />
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-black" />
          </div>

          <HeroSpotlight />

          <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
            <div className="hero-meta flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-white/55 sm:text-xs">
              <span>CHAPTER 01 // THE OPENING</span>
              <span>{PORTFOLIO_DATA.location}</span>
              <span className="inline-flex items-center gap-2 font-semibold text-white">
                <span className="hero-pulse h-2 w-2 rounded-full bg-emerald-400" />
                {PORTFOLIO_DATA.availability}
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-4">
              <div className="relative z-10 lg:col-span-7">
                <p className="hero-meta mb-6 flex items-center gap-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-violet-400">
                  <span className="h-px w-12 bg-violet-500" />
                  {PORTFOLIO_DATA.name}
                </p>

                <h1
                  id="hero-title"
                  className="max-w-4xl font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.94] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[6.8rem]"
                >
                  <RevealText text={PORTFOLIO_DATA.headlineTop} className="" />
                </h1>

                <p className="mt-5 font-[family-name:var(--font-serif)] text-3xl italic leading-tight text-white sm:text-5xl lg:text-6xl">
                  <RevealText text={PORTFOLIO_DATA.headlineItalic} className="" />
                </p>

                <p className="hero-copy mt-8 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
                  {PORTFOLIO_DATA.subcopy}
                </p>

                <div className="hero-actions mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-3 rounded-md border border-violet-500 bg-violet-600 px-6 py-4 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-500 hover:shadow-[0_8px_35px_rgba(139,92,246,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400 sm:text-xs"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
                  </a>

                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-3 rounded-md border border-white/40 bg-transparent px-6 py-4 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400 sm:text-xs"
                  >
                    <span>Start a Build</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                </div>

                <div className="hero-footnote mt-12 flex items-center gap-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.15em] text-white/50 sm:text-xs">
                  <span className="h-px w-12 bg-white/50" />
                  Independent Developer
                </div>
              </div>

              <div className="relative isolate flex min-h-[420px] items-end justify-center lg:col-span-5 lg:min-h-[650px]">
                <div className="portrait-float relative h-[440px] w-full max-w-[550px] sm:h-[550px] lg:h-[650px]">
                  <HalftonePortrait
                    src="/images/raj-cutout.png"
                    alt="Rafiqul Islam Raj"
                    cell={4}
                  />
                </div>

                <div className="hero-meta pointer-events-none absolute bottom-3 left-0 z-10 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.2em] text-white/40">
                  FIG 001 / DIGITAL IDENTITY
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <Marquee items={PORTFOLIO_DATA.marqueeItems} />
          </div>
        </section>

        <section id="work" aria-label="Selected projects">
          <WorkSection projects={PORTFOLIO_DATA.projects} />
        </section>

        <section id="stack" aria-label="Technical stack">
          <StackSection layers={PORTFOLIO_DATA.stackLayers} />
        </section>

        <section id="experience" aria-label="Experience and track record">
          <ProofSection items={PORTFOLIO_DATA.proofItems} />
        </section>

        <section id="services" aria-label="Services">
          <ServicesSection services={PORTFOLIO_DATA.services} />
        </section>
      </main>

      <ContactFooter
        email={PORTFOLIO_DATA.email}
        location={PORTFOLIO_DATA.location}
        name={PORTFOLIO_DATA.name}
        volume={PORTFOLIO_DATA.volume}
      />

      <style jsx global>{`
        .text-reveal-char {
          will-change: transform, opacity;
          backface-visibility: hidden;
          transform-style: preserve-3d;
        }

        .text-reveal-outline {
          -webkit-text-fill-color: transparent;
          -webkit-text-stroke: 1px rgba(196, 181, 253, 0.78);
          text-shadow: 0 0 18px rgba(139, 92, 246, 0.16);
        }

        .text-reveal-fill {
          will-change: clip-path;
        }

        @media (prefers-reduced-motion: reduce) {
          .text-reveal-char,
          .text-reveal-fill,
          .text-reveal-outline {
            opacity: 1 !important;
            clip-path: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}