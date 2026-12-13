"use client";

import { useEffect, useRef } from "react";

type Props = {
  src?: string;
  alt?: string;
  /** grid spacing in CSS px (smaller = denser, heavier) */
  cell?: number;
  /** "r,g,b" */
  color?: string;
  /** pointer influence radius in px */
  influence?: number;
  /** max push distance in px */
  strength?: number;
  className?: string;
};

const BUCKETS = 6;
const TAU = Math.PI * 2;

export function HalftonePortrait({
  src = "/images/raj-cutout.png",
  alt = "Rafiqul Islam Raj",
  cell = 4,
  color = "255,255,255",
  influence = 120,
  strength = 38,
  className = "",
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const tilt = tiltRef.current;
    const canvas = canvasRef.current;
    if (!host || !tilt || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let resizeRaf = 0;
    let visible = true;
    let disposed = false;

    // Dot data (typed arrays, sorted by tone bucket)
    let count = 0;
    let bx = new Float32Array(0);
    let by = new Float32Array(0);
    let br = new Float32Array(0);
    let ox = new Float32Array(0); // current offset
    let oy = new Float32Array(0);
    let bucketStart = new Uint32Array(BUCKETS + 1);

    const pointer = { x: -9999, y: -9999, active: false };

    const img = new Image();
    img.decoding = "async";

    // ---------- build dots from image ----------
    const build = () => {
      if (!img.naturalWidth || !w || !h) return;

      const cols = Math.max(1, Math.floor(w / cell));
      const rows = Math.max(1, Math.floor(h / cell));

      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      const s = Math.min(cols / img.naturalWidth, rows / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      octx.imageSmoothingQuality = "high";
      octx.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);

      const px = octx.getImageData(0, 0, cols, rows).data;
      const padX = (w - cols * cell) / 2;
      const padY = (h - rows * cell) / 2;

      const groups: number[][] = Array.from({ length: BUCKETS }, () => []);
      const xs: number[] = [];
      const ys: number[] = [];
      const rs: number[] = [];

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const a = px[i + 3] / 255;
          if (a < 0.2) continue;

          const lum = (px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) / 255;
          // contrast curve: crush deep shadows, lift highlights
          const t = Math.min(1, Math.max(0, (lum - 0.08) / 0.85));
          const tone = Math.pow(t, 0.8);

          const r = cell * 0.12 + tone * cell * 0.42;
          if (r < cell * 0.16) continue;

          const idx = xs.length;
          xs.push(padX + (x + 0.5) * cell);
          ys.push(padY + (y + 0.5) * cell);
          rs.push(r);
          groups[Math.min(BUCKETS - 1, Math.floor(tone * BUCKETS))].push(idx);
        }
      }

      count = xs.length;
      bx = new Float32Array(count);
      by = new Float32Array(count);
      br = new Float32Array(count);
      ox = new Float32Array(count);
      oy = new Float32Array(count);
      bucketStart = new Uint32Array(BUCKETS + 1);

      let n = 0;
      groups.forEach((g, b) => {
        bucketStart[b] = n;
        for (const idx of g) {
          bx[n] = xs[idx];
          by[n] = ys[idx];
          br[n] = rs[idx];
          n++;
        }
      });
      bucketStart[BUCKETS] = n;
    };

    // ---------- physics ----------
    const step = () => {
      let moving = pointer.active;
      const inf2 = influence * influence;

      for (let i = 0; i < count; i++) {
        let tx = 0;
        let ty = 0;

        if (pointer.active) {
          const dx = bx[i] - pointer.x;
          const dy = by[i] - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < inf2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = Math.pow(1 - d / influence, 2) * strength;
            tx = (dx / d) * f;
            ty = (dy / d) * f;
          }
        }

        ox[i] += (tx - ox[i]) * 0.16;
        oy[i] += (ty - oy[i]) * 0.16;

        if (!moving && (Math.abs(ox[i]) > 0.03 || Math.abs(oy[i]) > 0.03)) {
          moving = true;
        }
      }
      return moving;
    };

    // ---------- draw (batched per tone bucket) ----------
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let b = 0; b < BUCKETS; b++) {
        const start = bucketStart[b];
        const end = bucketStart[b + 1];
        if (start === end) continue;

        ctx.beginPath();
        for (let i = start; i < end; i++) {
          const x = bx[i] + ox[i];
          const y = by[i] + oy[i];
          const r = br[i];
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, TAU);
        }
        ctx.fillStyle = `rgba(${color},${0.35 + (0.65 * (b + 1)) / BUCKETS})`;
        ctx.fill();
      }
    };

    const frame = () => {
      raf = 0;
      if (disposed) return;
      const moving = step();
      draw();
      if (moving && visible && !document.hidden) {
        raf = requestAnimationFrame(frame);
      }
    };

    const kick = () => {
      if (!raf && visible && !disposed) raf = requestAnimationFrame(frame);
    };

    // ---------- sizing ----------
    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      if (!w || !h) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      build();
      draw();
    };

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(resize);
    });
    ro.observe(host);

    // ---------- pointer (host is never transformed) ----------
    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;

      if (e.pointerType !== "touch") {
        const nx = pointer.x / rect.width - 0.5;
        const ny = pointer.y / rect.height - 0.5;
        tilt.style.transform = `rotateX(${-ny * 8}deg) rotateY(${nx * 8}deg) scale(1.015)`;
      }
      kick();
    };

    const onLeave = () => {
      pointer.active = false;
      tilt.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
      kick();
    };

    if (!reduced) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerdown", onMove);
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointercancel", onLeave);
      host.addEventListener("pointerup", (e) => e.pointerType === "touch" && onLeave());
    }

    // ---------- pause offscreen / hidden tab ----------
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(host);

    const onVisibility = () => !document.hidden && kick();
    document.addEventListener("visibilitychange", onVisibility);

    // ---------- load image ----------
    img.onload = resize;
    img.onerror = () => console.warn(`HalftonePortrait: failed to load ${src}`);
    img.src = src;

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointercancel", onLeave);
      // the touch pointerup listener dies with the host element
    };
  }, [src, cell, color, influence, strength]);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={alt}
      className={`relative h-full w-full touch-pan-y ${className}`}
      style={{ perspective: "1000px" }}
    >
      <div
        ref={tiltRef}
        className="h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.25s ease-out",
          willChange: "transform",
        }}
      >
        <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
      </div>
    </div>
  );
}