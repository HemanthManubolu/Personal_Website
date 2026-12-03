"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ACHIEVEMENTS, AchievementItem } from "@/lib/data";
import { TechLogo } from "@/ui/TechLogo";
import { LEETCODE_USERNAME, type LeetCodeStats } from "@/lib/leetcode";

export const Achievements: React.FC<{ leetcode?: LeetCodeStats | null }> = ({
  leetcode = null
}) => {
  // Swap in the solved counts fetched at build time, when available
  const items: AchievementItem[] = leetcode
    ? ACHIEVEMENTS.map((item) =>
        item.logoKey === "leetcode"
          ? {
              ...item,
              value: leetcode.total,
              detail: `${leetcode.easy} Easy · ${leetcode.medium} Medium · ${leetcode.hard} Hard problems solved (${LEETCODE_USERNAME})`
            }
          : item
      )
    : ACHIEVEMENTS;

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [maxTravel, setMaxTravel] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  // Measure track scrollWidth and viewport width to calculate exact horizontal travel distance
  const updateMetrics = useCallback(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    // Calculate total horizontal travel distance so the last card and end pill are fully visible
    // with equal padding on the right edge
    const gutter = Math.min(64, Math.max(18, window.innerWidth * 0.04));
    const travel = Math.max(0, track.scrollWidth - window.innerWidth + gutter * 2);
    setMaxTravel(travel);
  }, []);

  useEffect(() => {
    updateMetrics();

    // Recompute on window resize and font load
    window.addEventListener("resize", updateMetrics);
    if (document.fonts) {
      document.fonts.ready.then(updateMetrics);
    }

    const timer = setTimeout(updateMetrics, 500);

    return () => {
      window.removeEventListener("resize", updateMetrics);
      clearTimeout(timer);
    };
  }, [updateMetrics]);

  useEffect(() => {
    let animId: number;

    const handleScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(() => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const totalScrollable = container.offsetHeight - window.innerHeight;

        if (totalScrollable <= 0) {
          setScrollProgress(0);
          setTranslateX(0);
          return;
        }

        const current = -rect.top;
        const progress = Math.max(0, Math.min(1, current / totalScrollable));
        setScrollProgress(progress);

        // Pixel-accurate translation
        const currentTranslate = progress * maxTravel;
        setTranslateX(currentTranslate);

        // Find card nearest to viewport center
        if (trackRef.current) {
          const cards = trackRef.current.querySelectorAll(".achieve-card");
          const viewportCenter = window.innerWidth / 2;
          let minDistance = Infinity;
          let nearestIdx = 0;

          cards.forEach((card, i) => {
            const cardRect = card.getBoundingClientRect();
            const cardCenter = cardRect.left + cardRect.width / 2;
            const dist = Math.abs(viewportCenter - cardCenter);
            if (dist < minDistance) {
              minDistance = dist;
              nearestIdx = i;
            }
          });
          setActiveCardIndex(nearestIdx);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(animId);
    };
  }, [maxTravel]);

  return (
    <section
      ref={containerRef}
      id="achievements"
      aria-label="Achievements section"
      className="relative"
      style={{
        // Total height = viewport height (100vh) + total horizontal travel distance
        height: maxTravel > 0 ? `calc(100vh + ${maxTravel}px)` : "350vh"
      }}
    >
      <style>{`
        .achieve-card {
          width: clamp(340px, 40vw, 540px);
          height: clamp(260px, 36vh, 310px);
          border-radius: 28px;
          background-color: #ffffff;
          box-shadow: inset 0 0 0 1px var(--line), 0 20px 40px -15px rgba(13, 13, 13, 0.05);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s var(--ease);
          flex-shrink: 0;
        }
        .achieve-card.is-center {
          transform: translateY(-12px);
          box-shadow: inset 0 0 0 1px rgba(13, 13, 13, 0.08), 0 32px 64px -20px rgba(13, 13, 13, 0.16);
        }
      `}</style>

      {/* Pinned Sticky Viewport (100svh) */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between py-10 sm:py-12">
        {/* Header with Title & Thin Progress Bar */}
        <div className="container-custom w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2 font-mono text-xs uppercase tracking-wider text-[var(--mute)]">
                <span className="font-semibold text-[var(--ink)]">06</span>
                <span>/</span>
                <span>Verified Milestones</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--ink)]">
                Quantified{" "}
                <span className="font-serif italic font-normal text-[var(--mute)]">
                  impact.
                </span>
              </h2>
            </div>

            <div className="font-mono text-xs text-[var(--mute)] flex items-center gap-2">
              <span>Scroll to view all 06 achievements</span>
              <span className="font-mono text-[var(--ink)] font-semibold">
                {String(Math.min(6, activeCardIndex + 1)).padStart(2, "0")} / 06
              </span>
              <span>→</span>
            </div>
          </div>

          {/* Thin Progress Bar in Header */}
          <div className="w-full h-[2px] bg-[var(--soft)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--ink)] transition-transform duration-75 origin-left"
              style={{
                transform: `scaleX(${scrollProgress})`
              }}
            />
          </div>
        </div>

        {/* Horizontal Card Track */}
        <div className="w-full overflow-hidden my-auto py-8">
          <div
            ref={trackRef}
            className="flex gap-6 sm:gap-8 items-center px-[var(--gutter)] will-change-transform"
            style={{
              transform: `translate3d(-${translateX}px, 0, 0)`,
              width: "max-content"
            }}
          >
            {items.map((item, idx) => {
              const isCenter = idx === activeCardIndex;

              return (
                <div
                  key={item.label}
                  className={`achieve-card p-6 sm:p-8 flex flex-col justify-between ${
                    isCenter ? "is-center" : ""
                  }`}
                >
                  {/* Top: 72px Logo Tile with Brand Glow + Index */}
                  <div className="flex items-start justify-between">
                    <div
                      className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center p-3 relative bg-[var(--paper)] transition-shadow duration-300"
                      style={{
                        boxShadow: isCenter
                          ? `0 12px 30px ${item.brandGlow}`
                          : `0 6px 18px ${item.brandGlow}`
                      }}
                    >
                      <TechLogo name={item.logoKey} size={38} />
                    </div>

                    <span className="font-mono text-xs font-semibold text-[var(--mute)]">
                      {item.index}
                    </span>
                  </div>

                  {/* Bottom: Left Labels vs Right Huge Counter */}
                  <div className="flex items-end justify-between gap-4 pt-4 border-t border-[var(--line)]">
                    {/* Left: Label, Caption, Detail */}
                    <div className="max-w-[55%]">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--mute)] block mb-1">
                        {item.caption}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--ink)] leading-snug">
                        {item.label}
                      </h3>
                      <p className="text-xs text-[var(--mute)] line-clamp-2 mt-1">
                        {item.detail}
                      </p>
                    </div>

                    {/* Right: Huge Animated Count */}
                    <div className="text-right">
                      <CountUpNumber
                        target={item.value}
                        decimals={item.decimals ?? 0}
                        suffix={item.suffix ?? ""}
                        isActive={isCenter || scrollProgress > 0.02 * (idx + 1)}
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Ending Milestone Card ("and counting →") */}
            <div className="achieve-card p-8 flex flex-col justify-center items-center text-center bg-[var(--paper)]/70 border border-dashed border-[var(--line)]">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--mute)] mb-2">
                Expanding Horizon
              </span>
              <p className="font-serif italic text-3xl sm:text-4xl text-[var(--ink)]">
                and counting →
              </p>
              <p className="font-mono text-[11px] text-[var(--mute)] mt-3 max-w-xs">
                Actively engineering new features, AI workflows, and distributed services.
              </p>
            </div>
          </div>
        </div>

        {/* Viewport footnote */}
        <div className="container-custom w-full flex justify-between items-center font-mono text-[11px] text-[var(--faint)]">
          <span>06 PINNED HORIZONTAL TRACK</span>
          <span>SRM CSE · 2026</span>
        </div>
      </div>
    </section>
  );
};

/**
 * Animated count up number with easeOutQuart over 1.4s
 */
const CountUpNumber: React.FC<{
  target: number;
  decimals: number;
  suffix: string;
  isActive: boolean;
}> = ({ target, decimals, suffix, isActive }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isActive || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const duration = 1400; // 1.4s
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);

      // easeOutQuart: 1 - pow(1 - x, 4)
      const ease = 1 - Math.pow(1 - progress, 4);
      const current = ease * target;

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(target);
      }
    };

    requestAnimationFrame(animate);
  }, [isActive, target]);

  return (
    <div className="font-bold tracking-tight text-[var(--ink)] leading-none text-4xl sm:text-5xl lg:text-6xl font-mono">
      {decimals > 0 ? displayValue.toFixed(decimals) : Math.round(displayValue)}
      <span className="text-xl sm:text-2xl lg:text-3xl font-sans font-medium text-[var(--mute)] ml-0.5">
        {suffix}
      </span>
    </div>
  );
};
