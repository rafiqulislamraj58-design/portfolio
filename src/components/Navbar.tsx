"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import { gsap } from "gsap";

import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("opening");
  const [year, setYear] = useState("2026");

  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasMounted = useRef(false);

  const chapters = PORTFOLIO_DATA.chapters;

  // Current year (client only, avoids hydration mismatch)
  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  // Scroll-spy: the section crossing the middle of the viewport is active
  useEffect(() => {
    const sections = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [chapters]);

  // Header scrolled state
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const onScroll = () => {
      header.dataset.scrolled = window.scrollY > 24 ? "true" : "false";
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu open / close animation (animates both directions)
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    // Initial render: menu is already hidden via inline style.
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    const items = menu.querySelectorAll<HTMLElement>("[data-menu-item]");
    let tl: gsap.core.Timeline | gsap.core.Tween;

    if (open) {
      gsap.set(menu, { visibility: "visible" });
      closeRef.current?.focus({ preventScroll: true });

      tl = gsap
        .timeline()
        .fromTo(
          menu,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 0.6, ease: "power4.inOut" }
        )
        .fromTo(
          items,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: "power3.out" },
          "-=0.3"
        );
    } else {
      tl = gsap.to(menu, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.45,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(menu, { visibility: "hidden" });
        },
      });
      toggleRef.current?.focus({ preventScroll: true });
    }

    return () => {
      tl.kill();
    };
  }, [open]);

  // Escape key + body scroll lock
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Smooth jump that also closes the menu
  const goTo = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setOpen(false);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.setTimeout(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }, 60);
  };

  return (
    <>
      {/* ==========================================
          MAIN NAVBAR
      ========================================== */}

      <header
        ref={headerRef}
        data-scrolled="false"
        className="navbar-header sticky top-0 z-40 border-b border-white/10 bg-black/60 backdrop-blur-xl transition-colors duration-300 data-[scrolled=true]:bg-black/85"
      >
        {/* glowing hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* BRAND */}

          <a
            href="#opening"
            onClick={goTo("opening")}
            className="group flex items-center gap-3"
            aria-label="Go to top of page"
          >
            <span className="flex h-8 items-center bg-violet-600 px-2.5 font-[family-name:var(--font-mono)] text-xs font-bold tracking-widest text-white shadow-[0_0_24px_rgba(139,92,246,0.45)] transition-colors duration-300 group-hover:bg-violet-500">
              {PORTFOLIO_DATA.volume}
            </span>

            <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-[0.16em] text-white">
              {PORTFOLIO_DATA.shortName}
            </span>

            <ArrowDownRight className="h-3.5 w-3.5 text-violet-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
          </a>

          {/* DESKTOP NAVIGATION */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {chapters.slice(1, 5).map((chapter) => {
              const isActive = activeSection === chapter.id;

              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative flex items-center gap-1.5 py-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.13em] transition-colors duration-300 ${
                    isActive ? "text-violet-400" : "text-white/55 hover:text-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full bg-violet-500 transition-all duration-300 ${
                      isActive
                        ? "scale-100 opacity-100 shadow-[0_0_10px_rgba(139,92,246,0.9)]"
                        : "scale-0 opacity-0"
                    }`}
                  />

                  <span className="opacity-50">{chapter.num}/</span>
                  {chapter.label}

                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-px bg-violet-500 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* ACTIONS */}

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#contact"
              onClick={goTo("contact")}
              className="group hidden items-center gap-2 border border-violet-500 bg-violet-600 px-4 py-2 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-[0_8px_30px_rgba(139,92,246,0.4)] sm:inline-flex"
            >
              Hire / Pitch
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((previous) => !previous)}
              aria-label={open ? "Close chapter menu" : "Open chapter menu"}
              aria-expanded={open}
              aria-controls="chapter-menu"
              className="group inline-flex items-center gap-2 border border-white/30 px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-violet-500 hover:bg-violet-600"
            >
              <span className="relative h-4 w-4">
                <Menu
                  className={`absolute inset-0 h-4 w-4 transition-all duration-300 ${
                    open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                  }`}
                />
                <X
                  className={`absolute inset-0 h-4 w-4 transition-all duration-300 ${
                    open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                  }`}
                />
              </span>

              <span>{open ? "Close" : "Index"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ==========================================
          FULLSCREEN CHAPTER MENU
      ========================================== */}

      <div
        ref={menuRef}
        id="chapter-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Chapter index"
        aria-hidden={!open}
        style={{ visibility: "hidden", clipPath: "inset(0 0 100% 0)" }}
        className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-black px-5 py-6 text-white sm:px-10 sm:py-8"
      >
        {/* decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-1/4 h-[480px] w-[480px] rounded-full bg-violet-600/20 blur-[120px]"
        />

        {/* MENU HEADER */}

        <div className="relative flex items-center justify-between border-b border-white/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="bg-violet-600 px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-widest text-white">
              {PORTFOLIO_DATA.volume}
            </span>

            <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-white/60">
              Chapter Index
            </span>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-2 border border-white/30 px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] uppercase transition-colors duration-300 hover:border-violet-500 hover:bg-violet-600"
          >
            <X className="h-4 w-4" />
            Close
          </button>
        </div>

        {/* CHAPTER LINKS */}

        <nav aria-label="Chapter navigation" className="relative my-10 flex-1">
          <ul className="mx-auto flex max-w-5xl flex-col justify-center gap-1">
            {chapters.map((chapter) => {
              const isActive = activeSection === chapter.id;

              return (
                <li key={chapter.id} data-menu-item>
                  <a
                    href={`#${chapter.id}`}
                    onClick={goTo(chapter.id)}
                    className="group flex items-center gap-4 border-b border-white/10 py-3 transition-colors duration-300 hover:border-violet-500 sm:gap-7 sm:py-4"
                  >
                    <span className="w-8 font-[family-name:var(--font-mono)] text-xs text-violet-400 sm:text-sm">
                      {chapter.num}
                    </span>

                    <span
                      className={`flex-1 font-[family-name:var(--font-anton)] text-4xl uppercase leading-none tracking-tight transition-all duration-300 sm:text-6xl lg:text-7xl ${
                        isActive
                          ? "text-violet-400"
                          : "text-white group-hover:translate-x-2 group-hover:text-violet-400"
                      }`}
                    >
                      {chapter.label}
                    </span>

                    <ArrowUpRight className="h-5 w-5 text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400 sm:h-6 sm:w-6" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* MENU FOOTER */}

        <div className="relative flex flex-col gap-3 border-t border-white/15 pt-5 font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <span>{PORTFOLIO_DATA.location}</span>

          <a
            href={`mailto:${PORTFOLIO_DATA.email}`}
            className="transition-colors hover:text-violet-400"
          >
            {PORTFOLIO_DATA.email}
          </a>

          <span className="text-white/30">© {year} — ALL RIGHTS RESERVED</span>
        </div>
      </div>
    </>
  );
}