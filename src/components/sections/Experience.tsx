"use client";

import React, { useRef } from "react";
import { EXPERIENCE_TIMELINE } from "@/lib/data";
import { SectionHeading } from "@/ui/SectionHeading";
import { useScrollProgress } from "@/lib/hooks";

export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgress = useScrollProgress(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Experience & Education timeline"
      className="section-spacing container-custom relative"
    >
      <SectionHeading
        index="05"
        tag="Career & Education"
        title="One continuous"
        italicWord="path."
      />

      <div className="relative max-w-4xl mx-auto mt-12 sm:mt-16 pl-6 sm:pl-10">
        {/* Continuous Vertical Timeline Spine */}
        <div className="absolute left-2 sm:left-3 top-4 bottom-12 w-[2px] bg-[var(--soft)] overflow-hidden">
          <div
            className="w-full bg-[var(--ink)] transition-transform duration-75 origin-top"
            style={{
              height: "100%",
              transform: `scaleY(${Math.min(1, Math.max(0, scrollProgress * 1.3))})`
            }}
          />
        </div>

        {/* Timeline Items */}
        <div className="space-y-12 sm:space-y-16">
          {EXPERIENCE_TIMELINE.map((item, idx) => {
            const threshold = (idx + 0.5) / (EXPERIENCE_TIMELINE.length + 1);
            const isReached = scrollProgress >= threshold;

            return (
              <div key={item.title} className="relative group rv">
                {/* Timeline Stop Node Dot on Spine */}
                <div
                  className={`absolute -left-6 sm:-left-10 top-6 w-4 h-4 rounded-full border-2 transition-all duration-400 bg-white ${
                    isReached
                      ? "border-[var(--ink)] bg-[var(--ink)] scale-110 shadow-sm"
                      : "border-[var(--line)]"
                  }`}
                  style={{
                    transform: "translateX(calc(50% - 7px))"
                  }}
                  aria-hidden="true"
                />

                {/* Timeline Stop Card */}
                <div
                  className={`card-surface p-6 sm:p-8 transition-all duration-400 ${
                    isReached
                      ? "border-neutral-300 shadow-md"
                      : "opacity-90"
                  }`}
                >
                  {/* Year Tag & Type */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-xs">
                    <span className="font-semibold text-[var(--ink)] px-2.5 py-1 rounded bg-[var(--paper)] border border-[var(--line)]">
                      {item.year}
                    </span>
                    <span className="uppercase tracking-wider text-[var(--mute)]">
                      {item.type === "education" ? "Degree & Academics" : "Professional Internship"}
                    </span>
                  </div>

                  {/* Title & Place */}
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)] mb-1">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-[var(--mute)] mb-4">
                    {item.place}
                  </p>

                  {/* Verbatim Detail from Résumé */}
                  <p className="text-sm sm:text-base text-[var(--ink-2)] leading-relaxed mb-6">
                    {item.detail}
                  </p>

                  {/* Tags & Links */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--line)]">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags?.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-[var(--paper)] text-[var(--ink-2)] border border-[var(--line)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-[var(--ink)] underline hover:text-[var(--ink-2)]"
                        >
                          Live Platform ↗
                        </a>
                      )}
                      {item.githubUrl && (
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-[var(--ink)] underline hover:text-[var(--ink-2)]"
                        >
                          GitHub Repo ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* End Stop: Dashed Card "Next — Your team?" */}
          <div className="relative group rv">
            <div
              className={`absolute -left-6 sm:-left-10 top-6 w-4 h-4 rounded-full border-2 border-dashed transition-all duration-400 bg-white ${
                scrollProgress > 0.8
                  ? "border-[var(--ink)] bg-[var(--ink)] scale-110"
                  : "border-[var(--mute)]"
              }`}
              style={{
                transform: "translateX(calc(50% - 7px))"
              }}
              aria-hidden="true"
            />

            <div className="rounded-[28px] border-2 border-dashed border-[var(--line)] bg-[var(--paper)]/60 p-6 sm:p-8 transition-colors duration-300 hover:border-[var(--ink)]">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--mute)] block mb-2">
                Future Milestone
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)] mb-2">
                Next — Your team?
              </h3>
              <p className="text-sm text-[var(--ink-2)] leading-relaxed max-w-xl">
                Ready to contribute full-stack excellence, AI-driven automation workflows, and high-performance system architecture to your engineering team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
