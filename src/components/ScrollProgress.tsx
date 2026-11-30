
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgress() {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const bar = barRef.current;

    if (!container || !bar) return;

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      gsap.set(bar, {
        scaleX: 0,
        transformOrigin: "left center",
        force3D: true,
      });

      const progressTween = gsap.to(bar, {
        scaleX: 1,
        ease: "none",
        paused: true,
      });

      if (prefersReducedMotion) {
        const updateProgress = () => {
          const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

          const progress =
            scrollableHeight > 0
              ? window.scrollY / scrollableHeight
              : 0;

          progressTween.progress(
            gsap.utils.clamp(0, 1, progress)
          );
        };

        window.addEventListener("scroll", updateProgress, {
          passive: true,
        });

        window.addEventListener("resize", updateProgress);

        updateProgress();

        return () => {
          window.removeEventListener("scroll", updateProgress);
          window.removeEventListener("resize", updateProgress);
          progressTween.kill();
        };
      }

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
        animation: progressTween,
        invalidateOnRefresh: true,
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="relative h-full w-full origin-left scale-x-0 bg-[var(--accent)] will-change-transform"
      >
        {/* SUBTLE GLOW */}
        <div className="absolute inset-0 shadow-[0_0_8px_var(--accent),0_0_16px_var(--accent)]" />
      </div>
    </div>
  );
}
