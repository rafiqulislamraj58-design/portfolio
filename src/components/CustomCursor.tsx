
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const labelRef = useRef(null);
  const crosshairRef = useRef(null);
  const orbitRef = useRef(null);

  const [visible, setVisible] = useState(false);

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
    const orbit = orbitRef.current;

    if (
      !cursor ||
      !ring ||
      !dot ||
      !glow ||
      !label ||
      !crosshair ||
      !orbit
    ) {
      return;
    }

    let currentMode = "default";
    let isVisible = false;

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
        opacity: 1,
      });

      gsap.set(glow, {
        scale: 0.65,
        opacity: 0.15,
      });

      gsap.set(label, {
        scale: 0.5,
        opacity: 0,
        y: 7,
      });

      gsap.set(crosshair, {
        scale: 1,
        opacity: 1,
      });

      gsap.set(orbit, {
        rotation: 0,
        scale: 1,
        opacity: 0.45,
      });
    });

    // Smooth pointer movement
    const moveX = gsap.quickTo(cursor, "x", {
      duration: 0.14,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(cursor, "y", {
      duration: 0.14,
      ease: "power3.out",
    });

    // Show / hide
    const show = () => {
      if (isVisible) return;

      isVisible = true;
      setVisible(true);
    };

    const hide = () => {
      if (!isVisible) return;

      isVisible = false;
      setVisible(false);

      changeMode("default");
    };

    // Cursor interaction modes
    const changeMode = (nextMode) => {
      if (currentMode === nextMode) return;

      currentMode = nextMode;

      const isProject = nextMode === "project";
      const isHover = nextMode === "hover";

      // Main ring
      gsap.to(ring, {
        scale: isProject ? 2.65 : isHover ? 1.55 : 1,
        rotation: isProject ? 45 : isHover ? -12 : 0,
        borderColor: isProject || isHover
          ? "var(--accent)"
          : "var(--ink)",
        backgroundColor: isProject
          ? "rgba(139, 92, 246, 0.12)"
          : "transparent",
        duration: 0.5,
        ease: "expo.out",
        overwrite: "auto",
      });

      // Inner dot
      gsap.to(dot, {
        scale: isProject ? 0 : isHover ? 1.7 : 1,
        opacity: isProject ? 0 : 1,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto",
      });

      // Ambient glow
      gsap.to(glow, {
        scale: isProject ? 2.5 : isHover ? 1.6 : 0.65,
        opacity: isProject ? 0.38 : isHover ? 0.26 : 0.14,
        duration: 0.65,
        ease: "power3.out",
        overwrite: "auto",
      });

      // Project label
      gsap.to(label, {
        scale: isProject ? 1 : 0.5,
        opacity: isProject ? 1 : 0,
        y: isProject ? 0 : 7,
        duration: 0.35,
        delay: isProject ? 0.08 : 0,
        ease: "back.out(1.8)",
        overwrite: "auto",
      });

      // Crosshair
      gsap.to(crosshair, {
        scale: isProject ? 0.3 : isHover ? 0.65 : 1,
        opacity: isProject ? 0 : isHover ? 0.5 : 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });

      // Decorative orbit
      gsap.to(orbit, {
        rotation: isProject ? 135 : isHover ? 45 : 0,
        scale: isProject ? 1.45 : isHover ? 1.15 : 1,
        opacity: isProject ? 1 : isHover ? 0.75 : 0.4,
        duration: 0.65,
        ease: "expo.out",
        overwrite: "auto",
      });
    };

    // Detect interactive elements
    const detectMode = (target) => {
      if (!(target instanceof Element)) return;

      const projectCard = target.closest(
        "[data-cursor='view'], .work-card"
      );

      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select, label, [data-cursor='hover']"
      );

      if (projectCard) {
        changeMode("project");
      } else if (interactive) {
        changeMode("hover");
      } else {
        changeMode("default");
      }
    };

    // Pointer movement
    const onMove = (event) => {
      if (event.pointerType === "touch") return;

      moveX(event.clientX);
      moveY(event.clientY);

      show();
      detectMode(event.target);
    };

    // Window / document visibility
    const onWindowBlur = () => hide();

    const onWindowFocus = () => {
      // Wait for the next real pointer movement.
      hide();
    };

    const onPointerLeave = () => hide();

    const onPointerEnter = (event) => {
      if (event.pointerType !== "touch") show();
    };

    const onVisibilityChange = () => {
      if (document.hidden) hide();
    };

    // Listen for events
    window.addEventListener("pointermove", onMove, {
      passive: true,
    });

    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("pointerenter", onPointerEnter);

    window.addEventListener("blur", onWindowBlur);
    window.addEventListener("focus", onWindowFocus);

    document.addEventListener(
      "visibilitychange",
      onVisibilityChange
    );

    return () => {
      window.removeEventListener("pointermove", onMove);

      document.removeEventListener(
        "pointerleave",
        onPointerLeave
      );

      document.removeEventListener(
        "pointerenter",
        onPointerEnter
      );

      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("focus", onWindowFocus);

      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange
      );

      gsap.killTweensOf([
        cursor,
        ring,
        dot,
        glow,
        label,
        crosshair,
        orbit,
      ]);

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
        transition-opacity duration-200
        ${visible ? "opacity-100" : "opacity-0"}
      `}
    >
      {/* Ambient Glow */}
      <div
        ref={glowRef}
        className="
          absolute left-0 top-0
          h-14 w-14
          rounded-full
          bg-[var(--accent)]
          blur-2xl
          will-change-transform
        "
        style={{
          translate: "-50% -50%",
        }}
      />

      {/* Decorative Orbit */}
      <div
        ref={orbitRef}
        className="
          absolute left-0 top-0
          h-12 w-12
          rounded-full
          border border-dashed
          border-[var(--accent)]/60
          will-change-transform
        "
        style={{
          translate: "-50% -50%",
        }}
      />

      {/* Main Cursor Ring */}
      <div
        ref={ringRef}
        className="
          absolute left-0 top-0
          flex h-8 w-8
          items-center justify-center
          rounded-full
          border border-[var(--ink)]/70
          bg-transparent
          will-change-transform
        "
        style={{
          translate: "-50% -50%",
        }}
      >
        {/* VIEW Label */}
        <div
          ref={labelRef}
          className="
            absolute whitespace-nowrap
            font-[family-name:var(--font-mono)]
            text-[7px] font-bold
            uppercase tracking-[0.16em]
            text-white
            will-change-transform
          "
        >
          VIEW
        </div>
      </div>

      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="
          absolute left-0 top-0
          h-1.5 w-1.5
          rounded-full
          bg-[var(--accent)]
          shadow-[0_0_12px_var(--accent)]
          will-change-transform
        "
        style={{
          translate: "-50% -50%",
        }}
      />

      {/* Precision Crosshair */}
      <div
        ref={crosshairRef}
        className="
          absolute left-0 top-0
          h-10 w-10
          will-change-transform
        "
        style={{
          translate: "-50% -50%",
        }}
      >
        <span className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-[var(--accent)]" />

        <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-[var(--accent)]" />

        <span className="absolute left-0 top-1/2 h-px w-2 -translate-y-1/2 bg-[var(--accent)]" />

        <span className="absolute right-0 top-1/2 h-px w-2 -translate-y-1/2 bg-[var(--accent)]" />
      </div>
    </div>
  );
}
