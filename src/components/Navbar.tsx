
"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { gsap } from "gsap";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [year, setYear] = useState("2026");

  const menuRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLLIElement[]>([]);
  const headerRef = useRef<HTMLElement>(null);

  const chapters = PORTFOLIO_DATA.chapters;

  // Current year - client side only
  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  // Active section detection
  useEffect(() => {
    const sections = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.2, 0.5, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [chapters]);

  // Header scroll state
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const handleScroll = () => {
      header.dataset.scrolled =
        window.scrollY > 24 ? "true" : "false";
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // GSAP menu animation
  useEffect(() => {
    const menu = menuRef.current;

    if (!menu || !open) return;

    const items = menuItemsRef.current.filter(Boolean);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        menu,
        {
          clipPath: "inset(0 0 100% 0)",
        },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.65,
          ease: "power4.inOut",
        }
      );

      gsap.fromTo(
        items,
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          delay: 0.12,
          ease: "power3.out",
        }
      );
    }, menu);

    return () => ctx.revert();
  }, [open]);

  // Escape key + body scroll lock
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <>
      {/* MAIN NAVBAR */}
      <header
        ref={headerRef}
        className="navbar-header sticky top-0 z-40 border-b border-[var(--border-ink)] bg-[var(--bg-paper)]/90 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

          {/* BRAND */}
          <a
            href="#opening"
            onClick={closeMenu}
            className="group flex items-center gap-3"
            aria-label="Go to homepage"
          >
            <span className="flex h-8 items-center bg-[var(--ink)] px-2.5 font-[family-name:var(--font-mono)] text-xs font-bold tracking-widest text-[var(--bg-paper)] transition-colors duration-300 group-hover:bg-[var(--accent)]">
              {PORTFOLIO_DATA.volume}
            </span>

            <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] uppercase text-[var(--ink)]">
              {PORTFOLIO_DATA.shortName}
            </span>

            <ArrowDownRight className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {chapters.slice(1, 5).map((chapter) => {
              const isActive = activeSection === chapter.id;

              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative py-2 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.13em] uppercase transition-colors duration-300 ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span className="mr-1 opacity-50">
                    {chapter.num}/
                  </span>

                  {chapter.label}

                  <span
                    className={`absolute bottom-0 left-0 h-px bg-[var(--accent)] transition-all duration-300 ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* HIRE BUTTON */}
            <a
              href="#contact"
              className="group hidden items-center gap-2 border border-[var(--ink)] bg-[var(--accent)] px-4 py-2 font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-wider uppercase text-white transition-all duration-300 hover:bg-[var(--ink)] sm:inline-flex"
            >
              Hire / Pitch

              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            {/* MENU TOGGLE */}
            <button
              type="button"
              onClick={() => setOpen((previous) => !previous)}
              aria-label={open ? "Close chapter menu" : "Open chapter menu"}
              aria-expanded={open}
              aria-controls="chapter-menu"
              className="group inline-flex items-center gap-2 border border-[var(--ink)] px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-[var(--ink)] hover:text-[var(--bg-paper)]"
            >
              <span className="relative h-4 w-4">
                <Menu
                  className={`absolute inset-0 h-4 w-4 transition-all duration-300 ${
                    open
                      ? "rotate-90 scale-0 opacity-0"
                      : "rotate-0 scale-100 opacity-100"
                  }`}
                />

                <X
                  className={`absolute inset-0 h-4 w-4 transition-all duration-300 ${
                    open
                      ? "rotate-0 scale-100 opacity-100"
                      : "-rotate-90 scale-0 opacity-0"
                  }`}
                />
              </span>

              <span>{open ? "Close" : "Index"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN CHAPTER MENU */}
      <div
        ref={menuRef}
        id="chapter-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--ink)] px-5 py-6 text-[var(--bg-paper)] sm:px-10 sm:py-8 ${
          open
            ? "visible"
            : "invisible pointer-events-none"
        }`}
      >

        {/* MENU HEADER */}
        <div className="flex items-center justify-between border-b border-white/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="bg-[var(--accent)] px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-widest text-white">
              {PORTFOLIO_DATA.volume}
            </span>

            <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] text-white/60 uppercase">
              Chapter Index
            </span>
          </div>

          <button
            type="button"
            onClick={closeMenu}
            className="inline-flex items-center gap-2 border border-white/30 px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] uppercase transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)]"
          >
            <X className="h-4 w-4" />
            Close
          </button>
        </div>

        {/* CHAPTER LINKS */}
        <nav
          aria-label="Chapter navigation"
          className="my-12 flex-1"
        >
          <ul className="mx-auto flex max-w-5xl flex-col justify-center gap-2">
            {chapters.map((chapter, index) => (
              <li
                key={chapter.id}
                ref={(element) => {
                  if (element) {
                    menuItemsRef.current[index] = element;
                  }
                }}
              >
                <a
                  href={`#${chapter.id}`}
                  onClick={closeMenu}
                  className="group flex items-center gap-4 border-b border-white/10 py-3 transition-colors duration-300 hover:border-[var(--accent)] sm:gap-7 sm:py-4"
                >
                  <span className="w-8 font-[family-name:var(--font-mono)] text-xs text-[var(--accent)] sm:text-sm">
                    {chapter.num}
                  </span>

                  <span
                    className={`flex-1 font-[family-name:var(--font-anton)] text-4xl leading-none tracking-tight uppercase transition-all duration-300 sm:text-6xl lg:text-7xl ${
                      activeSection === chapter.id
                        ? "text-[var(--accent)]"
                        : "text-[var(--bg-paper)] group-hover:translate-x-2 group-hover:text-[var(--accent)]"
                    }`}
                  >
                    {chapter.label}
                  </span>

                  <ArrowUpRight className="h-5 w-5 text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--accent)] sm:h-6 sm:w-6" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* MENU FOOTER */}
        <div className="flex flex-col gap-3 border-t border-white/15 pt-5 font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <span>{PORTFOLIO_DATA.location}</span>

          <a
            href={`mailto:${PORTFOLIO_DATA.email}`}
            className="transition-colors hover:text-[var(--accent)]"
          >
            {PORTFOLIO_DATA.email}
          </a>

          <span className="text-white/30">
            © {year} — ALL RIGHTS RESERVED
          </span>
        </div>
      </div>
    </>
  );
}
