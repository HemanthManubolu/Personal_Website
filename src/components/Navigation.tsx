"use client";

import React, { useState, useEffect, useRef } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { useScroll } from "@/lib/scroll";

export const Navigation: React.FC = () => {
  const { scrollTo } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinksRef = useRef<{ [key: string]: HTMLAnchorElement | null }>({});
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0
  });

  // Track scroll position & document scroll progress
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          setScrolled(scrollY > 40);

          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (totalHeight > 0) {
            setScrollProgress(Math.min(1, Math.max(0, scrollY / totalHeight)));
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section via IntersectionObserver with rootMargin: -45% 0px -50% 0px
  useEffect(() => {
    const sectionIds = NAV.map((item) => item.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-45% 0px -50% 0px"
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  // Update sliding indicator pill
  useEffect(() => {
    const activeEl = navLinksRef.current[activeSection];
    if (activeEl) {
      setIndicatorStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth
      });
    }
  }, [activeSection]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(href, { offset: -30 });
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* 2px ink scroll-progress bar along the very top */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-[var(--ink)] z-[60] transition-transform duration-75 pointer-events-none"
        style={{
          width: "100%",
          transform: `scaleX(${scrollProgress})`,
          transformOrigin: "left"
        }}
        aria-hidden="true"
      />

      {/* Main Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-400 py-4 px-[var(--gutter)]">
        <div className="max-w-[1320px] mx-auto flex items-center justify-between">
          {/* Left: Initials Mark & Name */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleLogoClick}
              aria-label="Back to top"
              className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-semibold tracking-wider transition-all duration-400 cursor-pointer ${
                scrolled
                  ? "bg-[var(--ink)] text-white shadow-sm"
                  : "bg-transparent text-[var(--ink)] border border-[var(--ink)]"
              } hover:rotate-[360deg]`}
              style={{ transition: "all 0.5s var(--ease), transform 0.6s var(--ease)" }}
            >
              HM
            </button>
            <span
              className={`font-semibold tracking-tight text-sm text-[var(--ink)] transition-opacity duration-300 hidden sm:inline-block ${
                scrolled ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              {PROFILE.name}
            </span>
          </div>

          {/* Center / Right: Desktop Frosted Pill */}
          <nav
            aria-label="Primary navigation"
            className={`hidden md:flex items-center relative p-1 rounded-full transition-all duration-400 ${
              scrolled
                ? "bg-[rgba(255,255,255,0.75)] backdrop-blur-md shadow-sm border border-[var(--line)]"
                : "bg-transparent border border-transparent"
            }`}
          >
            {/* Sliding Solid Ink Indicator Pill */}
            {indicatorStyle.width > 0 && (
              <span
                className="absolute top-1 bottom-1 rounded-full bg-[var(--ink)] transition-all duration-300 pointer-events-none"
                style={{
                  left: `${indicatorStyle.left}px`,
                  width: `${indicatorStyle.width}px`,
                  transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
                aria-hidden="true"
              />
            )}

            {NAV.map((item) => {
              const secId = item.href.replace("#", "");
              const isActive = activeSection === secId;

              return (
                <a
                  key={item.name}
                  ref={(el) => {
                    navLinksRef.current[secId] = el;
                  }}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative z-10 px-4 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 rounded-full ${
                    isActive
                      ? "text-white"
                      : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger Pill */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300 ${
                menuOpen
                  ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                  : scrolled
                  ? "bg-white/80 backdrop-blur-md text-[var(--ink)] border-[var(--line)] shadow-sm"
                  : "bg-white text-[var(--ink)] border-[var(--ink)]"
              }`}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Paper Overlay */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-[var(--paper)] flex flex-col justify-between p-8 md:hidden transition-all duration-500`}
        style={{
          clipPath: menuOpen
            ? "circle(150% at calc(100% - 40px) 40px)"
            : "circle(0% at calc(100% - 40px) 40px)",
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "clip-path 0.5s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
      >
        <div className="pt-20">
          <p className="font-mono text-xs text-[var(--mute)] uppercase tracking-wider mb-8">
            Navigation
          </p>
          <ul className="space-y-6">
            {NAV.map((item, idx) => (
              <li
                key={item.name}
                style={{
                  transform: menuOpen ? "translateY(0)" : "translateY(24px)",
                  opacity: menuOpen ? 1 : 0,
                  transition: `transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${
                    idx * 0.06 + 0.1
                  }s, opacity 0.4s ease ${idx * 0.06 + 0.1}s`
                }}
              >
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-baseline gap-4 group"
                >
                  <span className="font-mono text-xs text-[var(--faint)]">
                    {item.index}
                  </span>
                  <span className="text-3xl font-bold tracking-tight text-[var(--ink)] group-hover:translate-x-2 transition-transform duration-200">
                    {item.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile menu footer info */}
        <div className="pt-8 border-t border-[var(--line)]">
          <p className="text-xs text-[var(--mute)] mb-2 font-mono">
            {PROFILE.email}
          </p>
          <p className="text-xs text-[var(--faint)] font-mono">
            {PROFILE.phone}
          </p>
        </div>
      </div>
    </>
  );
};
