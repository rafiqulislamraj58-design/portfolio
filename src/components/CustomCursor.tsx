
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type CursorMode = "default" | "hover" | "project";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const crosshairRef = useRef<HTMLDivElement>(null);
  const decorativeRingRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!finePointer.matches || reducedMotion.matches) return;

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const glow = glowRef.current;
    const label = labelRef.current;
    const crosshair = crosshairRef.current;
    const decorativeRing = decorativeRingRef.current;

    if (
      !cursor ||
      !ring ||
      !dot ||
      !glow ||
      !label ||
      !crosshair ||
      !decorativeRing
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(cursor, {
        x: -100,
        y: -100,
        force3D: true,
      });

      gsap.set(ring, {
        scale: 1,
        rotation: 0,
        transformOrigin: "center",
      });

      gsap.set(dot, {
        scale: 1,
        transformOrigin: "center",
      });

      gsap.set(glow, {
        scale: 0.5,
        opacity: 0.15,
      });

      gsap.set(label, {
        scale: 0.5,
        opacity: 0,
        y: 8,
      });

      gsap.set(crosshair, {
        scale: 1,
        opacity: 1,
      });

      gsap.set(decorativeRing, {
        rotation: 0,
        scale: 1,
        opacity: 0.5,
      });
    });

    // Smooth cursor movement
    const moveX = gsap.quickTo(cursor, "x", {
      duration: 0.12,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(cursor, "y", {
      duration: 0.12,
      ease: "power3.out",
    });

    let currentMode: CursorMode = "default";

    const changeMode = (nextMode: CursorMode) => {
      if (currentMode === nextMode) return;

      currentMode = nextMode;
      setMode(nextMode);

      const isProject = nextMode === "project";
      const isHover = nextMode === "hover";

      // Main ring
      gsap.to(ring, {
        scale: isProject ? 2.65 : isHover ? 1.5 : 1,
        rotation: isProject ? 45 : 0,
        borderColor: isProject
          ? "var(--accent)"
          : isHover
            ? "var(--accent)"
            : "var(--ink)",
        backgroundColor: isProject
          ? "var(--accent)"
          : isHover
            ? "transparent"
            : "transparent",
        duration: 0.55,
        ease: "expo.out",
        overwrite: true,
      });

      // Inner dot
      gsap.to(dot, {
        scale: isProject ? 0 : isHover ? 1.8 : 1,
        opacity: isProject ? 0 : 1,
        duration: 0.3,
        ease: "power3.out",
        overwrite: true,
      });

      // Ambient glow
      gsap.to(glow, {
        scale: isProject ? 2.4 : isHover ? 1.5 : 0.5,
        opacity: isProject ? 0.4 : isHover ? 0.25 : 0.12,
        duration: 0.6,
        ease: "power3.out",
        overwrite: true,
      });

      // VIEW label
      gsap.to(label, {
        scale: isProject ? 1 : 0.5,
        opacity: isProject ? 1 : 0,
        y: isProject ? 0 : 8,
        duration: 0.35,
        delay: isProject ? 0.12 : 0,
        ease: "back.out(1.7)",
        overwrite: true,
      });

      // Crosshair
      gsap.to(crosshair, {
        scale: isProject ? 0.3 : isHover ? 0.6 : 1,
        opacity: isProject ? 0 : isHover ? 0.4 : 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: true,
      });

      // Decorative rotating ring
      gsap.to(decorativeRing, {
        rotation: isProject ? 135 : isHover ? 45 : 0,
        scale: isProject ? 1.5 : isHover ? 1.15 : 1,
        opacity: isProject ? 1 : isHover ? 0.7 : 0.35,
        duration: 0.6,
        ease: "expo.out",
        overwrite: true,
      });
    };

    const onMove = (event: PointerEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);

      setVisible(true);

      const target = event.target;

      if (!(target instanceof Element)) return;

      const projectCard = target.closest(".work-card");

      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select, label"
      );

      if (projectCard && !target.closest("a, button")) {
        changeMode("project");
      } else if (interactive) {
        changeMode("hover");
      } else {
        changeMode("default");
      }
    };

    const hideCursor = () => {
      setVisible(false);
      changeMode("default");
    };

    const showCursor = () => {
      setVisible(true);
    };

    const onWindowBlur = () => {
      hideCursor();
    };

    const onWindowFocus = () => {
      showCursor();
    };

    window.addEventListener("pointermove", onMove, {
      passive: true,
    });

    document.addEventListener("mouseleave", hideCursor);
    document.addEventListener("mouseenter", showCursor);

    window.addEventListener("blur", onWindowBlur);
    window.addEventListener("focus", onWindowFocus);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", hideCursor);
      document.removeEventListener("mouseenter", showCursor);

      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("focus", onWindowFocus);

      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`
        pointer-events-none fixed left-0 top-0 z-[99999]
        hidden md:block
        transition-opacity duration-300
        ${visible ? "opacity-100" : "opacity-0"}
      `}
    >
      {/* Ambient Glow */}
      <div
        ref={glowRef}
        className="
          absolute left-1/2 top-1/2
          h-12 w-12 -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-[var(--accent)]/30
          blur-2xl
          will-change-transform
        "
      />

      {/* Decorative Orbit */}
      <div
        ref={decorativeRingRef}
        className="
          absolute left-1/2 top-1/2
          h-11 w-11
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          border border-dashed
          border-[var(--accent)]/50
          will-change-transform
        "
      />

      {/* Main Cursor Ring */}
      <div
        ref={ringRef}
        className="
          absolute left-1/2 top-1/2
          flex h-7 w-7
          -translate-x-1/2 -translate-y-1/2
          items-center justify-center
          rounded-full
          border border-[var(--ink)]/60
          bg-transparent
          will-change-transform
        "
      >
        {/* Project Label */}
        <div
          ref={labelRef}
          className="
            absolute whitespace-nowrap
            font-[family-name:var(--font-mono)]
            text-[5px] font-bold uppercase
            tracking-[0.16em]
            text-white
          "
        >
          VIEW
        </div>
      </div>

      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="
          absolute left-1/2 top-1/2
          h-1.5 w-1.5
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-[var(--accent)]
          shadow-[0_0_10px_var(--accent)]
          will-change-transform
        "
      />

      {/* Precision Crosshair */}
      <div
        ref={crosshairRef}
        className="
          absolute left-1/2 top-1/2
          h-10 w-10
          -translate-x-1/2 -translate-y-1/2
          will-change-transform
        "
      >
        <span className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-[var(--accent)]" />
        <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-[var(--accent)]" />
        <span className="absolute left-0 top-1/2 h-px w-2 -translate-y-1/2 bg-[var(--accent)]" />
        <span className="absolute right-0 top-1/2 h-px w-2 -translate-y-1/2 bg-[var(--accent)]" />
      </div>
    </div>
  );
}
