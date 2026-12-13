
"use client";

import { useEffect, useRef } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Sparkles,
  MapPin,
} from "lucide-react";

import { PORTFOLIO_DATA } from "@/data/portfolio";

function DotPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;

    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const image = new Image();
    image.src = "/images/raj-cutout.png";

    type Particle = {
      x: number;
      y: number;
      r: number;
      alpha: number;
      depth: number;
    };

    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId = 0;

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const resize = () => {
      const rect = container.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildParticles();
    };

    const buildParticles = () => {
      if (!image.complete || !image.naturalWidth) return;

      const sampleWidth = 300;
      const sampleHeight = Math.round(
        sampleWidth * image.naturalHeight / image.naturalWidth
      );

      const offscreen = document.createElement("canvas");
      offscreen.width = sampleWidth;
      offscreen.height = sampleHeight;

      const offCtx = offscreen.getContext("2d", {
        willReadFrequently: true,
      });

      if (!offCtx) return;

      offCtx.clearRect(0, 0, sampleWidth, sampleHeight);
      offCtx.drawImage(image, 0, 0, sampleWidth, sampleHeight);

      const pixels = offCtx.getImageData(
        0,
        0,
        sampleWidth,
        sampleHeight
      ).data;

      const scale = Math.min(
        (width * 0.98) / sampleWidth,
        (height * 0.98) / sampleHeight
      );

      const offsetX = (width - sampleWidth * scale) / 2;
      const offsetY = (height - sampleHeight * scale) / 2;

      const spacing = 3;

      const result: Particle[] = [];

      for (let y = 0; y < sampleHeight; y += spacing) {
        for (let x = 0; x < sampleWidth; x += spacing) {
          const index = (y * sampleWidth + x) * 4;

          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          const a = pixels[index + 3] / 255;

          // Keep only the actual portrait.
          if (a < 0.15) continue;

          const brightness =
            (r * 0.299 + g * 0.587 + b * 0.114) / 255;

          // White halftone dots.
          const radius =
            (0.35 + brightness * 1.35) * scale;

          result.push({
            x: offsetX + x * scale,
            y: offsetY + y * scale,
            r: Math.max(0.4, radius),
            alpha: a * (0.28 + brightness * 0.72),
            depth: brightness,
          });
        }
      }

      particles = result;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        let x = p.x;
        let y = p.y;

        if (mouse.active && !reducedMotion) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;

          const distance = Math.sqrt(dx * dx + dy * dy);
          const radius = 125;

          if (distance < radius && distance > 0) {
            const force =
              Math.pow(1 - distance / radius, 2) *
              (18 + p.depth * 15);

            x += (dx / distance) * force;
            y += (dy / distance) * force;
          }
        }

        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.active = true;

      if (!reducedMotion) {
        const x = mouse.x / width - 0.5;
        const y = mouse.y / height - 0.5;

        container.style.transform = `
          perspective(1100px)
          rotateY(${x * 7}deg)
          rotateX(${-y * 7}deg)
          scale(1.015)
        `;
      }
    };

    const leave = () => {
      mouse.active = false;

      container.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg) scale(1)";
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);

    image.onload = resize;

    image.onerror = () => {
      console.error("Could not load /images/raj-cutout.png");
    };

    if (image.complete && image.naturalWidth) {
      resize();
    }

    container.addEventListener("pointermove", move);
    container.addEventListener("pointerleave", leave);
    container.addEventListener("pointerdown", move);
    container.addEventListener("pointerup", leave);
    container.addEventListener("pointercancel", leave);

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();

      container.removeEventListener("pointermove", move);
      container.removeEventListener("pointerleave", leave);
      container.removeEventListener("pointerdown", move);
      container.removeEventListener("pointerup", leave);
      container.removeEventListener("pointercancel", leave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full touch-pan-y"
      style={{
        transform: "perspective(1100px)",
        transformStyle: "preserve-3d",
        transition: "transform 0.25s ease-out",
        willChange: "transform",
      }}
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-label="Interactive 3D dotted portrait"
      />
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="opening"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#050505] text-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">

        {/* TOP INFORMATION */}

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 sm:text-xs">

          <span>CHAPTER 01 // THE OPENING</span>

          <span>{PORTFOLIO_DATA.location}</span>

          <span className="flex items-center gap-2 text-white">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            {PORTFOLIO_DATA.availability}
          </span>

        </div>

        {/* MAIN HERO GRID */}

        <div className="grid items-center gap-8 pt-12 lg:grid-cols-12 lg:gap-4 lg:pt-16">

          {/* LEFT CONTENT */}

          <div className="relative z-10 lg:col-span-7">

            <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
              <span className="h-px w-9 bg-violet-500" />
              {PORTFOLIO_DATA.name}
            </p>

            {/* NAME */}

            <h1
              id="hero-title"
              className="max-w-4xl font-[family-name:var(--font-anton)] text-5xl uppercase leading-[0.92] tracking-tight sm:text-7xl md:text-8xl lg:text-[6.8rem]"
            >
              {PORTFOLIO_DATA.headlineTop}
            </h1>

            {/* ROLE */}

            <p className="mt-5 font-[family-name:var(--font-serif)] text-3xl italic leading-tight text-white/90 sm:text-5xl lg:text-6xl">
              {PORTFOLIO_DATA.headlineItalic}
            </p>

            {/* DESCRIPTION */}

            <p className="mt-7 max-w-lg text-base leading-8 text-white/55 sm:text-lg">
              {PORTFOLIO_DATA.subcopy}
            </p>

            {/* BUTTONS */}

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="#work"
                className="group inline-flex items-center gap-3 border border-violet-500 bg-violet-600 px-6 py-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500 hover:shadow-[0_8px_30px_rgba(124,58,237,0.3)] sm:text-xs"
              >
                Explore Selected Work

                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-3 border border-white/50 px-6 py-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-600 sm:text-xs"
              >
                Start a Build

                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>

            </div>

            {/* BOTTOM NOTE */}

            <div className="mt-12 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
              <span className="h-px w-8 bg-white/40" />
              Independent Developer
            </div>

          </div>

          {/* RIGHT PORTRAIT */}

          <div className="relative lg:col-span-5">

            <div className="relative mx-auto h-[430px] w-full max-w-[500px] sm:h-[570px] lg:h-[650px]">

              {/* ONLY THE PORTRAIT */}

              <DotPortrait />

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
