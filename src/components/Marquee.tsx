
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({
  items,
  className = "",
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstTween = useRef<gsap.core.Tween | null>(null);
  const secondTween = useRef<gsap.core.Tween | null>(null);

  const reversedItems = [...items].reverse();
  const itemKey = items.join("|");

  useEffect(() => {
    const container = containerRef.current;

    if (!container || !items.length) return;

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (media.matches) return;

    const tracks = container.querySelectorAll<HTMLDivElement>(
      ".marquee-track"
    );

    if (tracks.length !== 2) return;

    const [firstTrack, secondTrack] = tracks;

    const ctx = gsap.context(() => {
      // First row: Right to Left
      firstTween.current = gsap.to(firstTrack, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });

      // Second row: Left to Right
      secondTween.current = gsap.fromTo(
        secondTrack,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: 32,
          ease: "none",
          repeat: -1,
        }
      );

      // Entrance animation
      gsap.fromTo(
        tracks,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
    }, container);

    return () => {
      firstTween.current = null;
      secondTween.current = null;
      ctx.revert();
    };
  }, [itemKey]);

  const handleMouseEnter = () => {
    firstTween.current?.timeScale(0.3);
    secondTween.current?.timeScale(0.3);
  };

  const handleMouseLeave = () => {
    firstTween.current?.timeScale(1);
    secondTween.current?.timeScale(1);
  };

  if (!items.length) return null;

  const renderItems = (list: string[]) => (
    <>
      {list.map((item, index) => (
        <div
          key={`${item}-${index}`}
          className="flex shrink-0 items-center gap-5 px-5 sm:gap-7 sm:px-7"
        >
          <span className="whitespace-nowrap font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-xs">
            {item}
          </span>

          <span className="inline-block text-base font-bold text-[var(--accent)] sm:text-lg">
            ✳
          </span>
        </div>
      ))}
    </>
  );

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden py-5 sm:py-8 ${className}`}
    >
      {/* FIRST MARQUEE */}
      <div className="relative z-10 -rotate-2 scale-105 border-y border-[var(--border-ink)] bg-[var(--bg-surface)] py-3 sm:py-4">
        <div
          className="marquee-track flex w-max items-center"
          aria-hidden="true"
        >
          {renderItems(items)}
          {renderItems(items)}
        </div>
      </div>

      {/* SECOND MARQUEE */}
      <div className="relative z-0 mt-[-5px] rotate-2 scale-105 border-y border-[var(--border-ink)] bg-[var(--accent)] py-3 sm:py-4">
        <div
          className="marquee-track flex w-max items-center"
          aria-hidden="true"
        >
          {renderItems(reversedItems)}
          {renderItems(reversedItems)}
        </div>
      </div>

      {/* Decorative corner labels */}
      <div className="pointer-events-none absolute right-3 top-1 z-20 hidden font-[family-name:var(--font-mono)] text-[8px] tracking-widest text-[var(--ink-muted)] sm:block">
        01 / MOTION
      </div>

      <div className="pointer-events-none absolute bottom-1 left-3 z-20 hidden font-[family-name:var(--font-mono)] text-[8px] tracking-widest text-[var(--ink-muted)] sm:block">
        02 / CONTINUOUS
      </div>
    </div>
  );
}
