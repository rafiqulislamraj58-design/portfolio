"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className = "" }: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tweens = useRef<gsap.core.Tween[]>([]);

  const itemKey = items.join("|");

  // Repeat the list so one "set" is always wider than the screen,
  // otherwise short lists leave an empty gap on big monitors.
  const repeats = Math.max(1, Math.ceil(14 / Math.max(items.length, 1)));
  const fullList = Array.from({ length: repeats }, () => items).flat();
  const fullReversed = [...fullList].reverse();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !items.length) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tracks = gsap.utils.toArray<HTMLElement>(".marquee-track", container);
      if (tracks.length !== 2) return;

      const [first, second] = tracks;

      // Row 1: right to left
      const t1 = gsap.to(first, {
        xPercent: -50,
        duration: 30,
        ease: "none",
        repeat: -1,
      });

      // Row 2: left to right
      const t2 = gsap.fromTo(
        second,
        { xPercent: -50 },
        { xPercent: 0, duration: 36, ease: "none", repeat: -1 }
      );

      tweens.current = [t1, t2];

      // Entrance
      gsap.from(tracks, {
        opacity: 0,
        y: 20,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        clearProps: "opacity",
      });

      // Pause while offscreen (saves CPU/battery)
      const observer = new IntersectionObserver(([entry]) => {
        tweens.current.forEach((tween) =>
          entry.isIntersecting ? tween.resume() : tween.pause()
        );
      });

      observer.observe(container);

      return () => {
        observer.disconnect();
        tweens.current = [];
      };
    });

    return () => mm.revert();
  }, [itemKey, items.length]);

  // Smooth slow-down on hover instead of an abrupt jump
  const slow = () => {
    tweens.current.forEach((tween) =>
      gsap.to(tween, { timeScale: 0.25, duration: 0.5, overwrite: true })
    );
  };

  const normal = () => {
    tweens.current.forEach((tween) =>
      gsap.to(tween, { timeScale: 1, duration: 0.5, overwrite: true })
    );
  };

  if (!items.length) return null;

  const renderSet = (list: string[], tone: "dark" | "violet") => (
    <>
      {list.map((item, index) => (
        <div
          key={`${item}-${index}`}
          className="group/item flex shrink-0 items-center gap-5 px-5 sm:gap-7 sm:px-7"
        >
          <span
            className={`whitespace-nowrap font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 sm:text-xs ${
              tone === "dark"
                ? "text-white/85 group-hover/item:text-violet-300"
                : "text-white group-hover/item:text-black"
            }`}
          >
            {item}
          </span>

          <span
            className={`inline-block text-base font-bold sm:text-lg ${
              tone === "dark" ? "text-violet-500" : "text-white/70"
            }`}
          >
            ✳
          </span>
        </div>
      ))}
    </>
  );

  return (
    <div
      ref={containerRef}
      onPointerEnter={(event) => event.pointerType === "mouse" && slow()}
      onPointerLeave={normal}
      className={`relative overflow-hidden py-6 sm:py-10 ${className}`}
    >
      {/* Screen-reader version (the moving tracks are decorative) */}
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {/* ROW 1 — dark */}
      <div className="relative z-10 -rotate-2 scale-105 border-y border-white/15 bg-[#0b0910] py-3 shadow-[0_0_40px_rgba(139,92,246,0.15)] sm:py-4">
        <div className="marquee-track flex w-max items-center" aria-hidden="true">
          {renderSet(fullList, "dark")}
          {renderSet(fullList, "dark")}
        </div>
      </div>

      {/* ROW 2 — violet */}
      <div className="relative z-0 -mt-[5px] rotate-2 scale-105 border-y border-violet-400/40 bg-violet-600 py-3 shadow-[0_0_50px_rgba(139,92,246,0.45)] sm:py-4">
        <div className="marquee-track flex w-max items-center" aria-hidden="true">
          {renderSet(fullReversed, "violet")}
          {renderSet(fullReversed, "violet")}
        </div>
      </div>

      {/* Edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-black to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-black to-transparent sm:w-32"
      />

      {/* Decorative corner labels */}
      <div className="pointer-events-none absolute right-4 top-1 z-30 hidden font-[family-name:var(--font-mono)] text-[8px] tracking-widest text-white/40 sm:block">
        01 / MOTION
      </div>

      <div className="pointer-events-none absolute bottom-1 left-4 z-30 hidden font-[family-name:var(--font-mono)] text-[8px] tracking-widest text-white/40 sm:block">
        02 / CONTINUOUS
      </div>
    </div>
  );
}