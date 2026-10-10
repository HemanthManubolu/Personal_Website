"use client";

import React, { useState } from "react";
import { SKILLS, SKILL_GROUPS, SkillItem } from "@/lib/data";
import { SectionHeading } from "@/ui/SectionHeading";
import { TechLogo, isBrand } from "@/ui/TechLogo";

export const Skills: React.FC = () => {
  const [activeFamily, setActiveFamily] = useState<string>("All");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS[0]);

  return (
    <section id="skills" aria-label="Skills section" className="section-spacing container-custom">
      <style>{`
        .element-tile {
          aspect-ratio: 1 / 1.1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 8px 6px;
          border-radius: 12px;
          background: #ffffff;
          border: 1px solid rgba(13, 13, 13, 0.08);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.25s ease,
                      background-color 0.25s ease,
                      opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
          will-change: transform, opacity;
        }
        .element-tile:hover, .element-tile:focus-visible {
          transform: translateY(-3px);
          border-color: rgba(13, 13, 13, 0.3);
          box-shadow: 0 10px 20px -8px rgba(13, 13, 13, 0.12);
          z-index: 10;
        }
        .element-tile.is-active {
          border-color: var(--ink);
          box-shadow: 0 0 0 2px var(--ink), 0 8px 20px -6px rgba(13, 13, 13, 0.14);
          background: #fafaf8;
        }
        .element-tile.is-dimmed {
          opacity: 0.14;
          transform: scale(0.96);
          pointer-events: none;
          filter: grayscale(1);
        }
        .inspector-swap {
          animation: inspectorSwap 0.26s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes inspectorSwap {
          0% {
            opacity: 0;
            transform: translateY(5px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>

      <SectionHeading
        index="02"
        tag="Periodic Stack"
        title="The periodic table of my"
        italicWord="stack."
      />

      {/* Filter Chips Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-8 rv">
        <button
          onClick={() => setActiveFamily("All")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
            activeFamily === "All"
              ? "bg-[var(--ink)] text-white font-medium"
              : "bg-white text-[var(--ink-2)] border border-[var(--line)] hover:border-[var(--ink)]"
          }`}
        >
          All ({SKILLS.length})
        </button>
        {SKILL_GROUPS.map((group) => {
          const count = SKILLS.filter((s) => s.family === group.family).length;
          const isActive = activeFamily === group.family;
          return (
            <button
              key={group.family}
              onClick={() => setActiveFamily(group.family)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
                isActive
                  ? "bg-[var(--ink)] text-white font-medium"
                  : "bg-white text-[var(--ink-2)] border border-[var(--line)] hover:border-[var(--ink)]"
              }`}
            >
              {group.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Main Layout: Periodic Grid (left) + Sticky Inspector (right) */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Periodic Grid: 8 columns desktop, 4 mobile */}
        <div className="flex-1 w-full grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2.5">
          {SKILLS.map((skill, idx) => {
            const isDimmed = activeFamily !== "All" && skill.family !== activeFamily;
            const isSelected = selectedSkill.name === skill.name;
            const col = idx % 8;
            const row = Math.floor(idx / 8);
            const delayMs = (row + col) * 40;

            return (
              <div
                key={skill.name}
                tabIndex={0}
                role="button"
                aria-label={`${skill.name}, ${skill.family}`}
                onMouseEnter={() => setSelectedSkill(skill)}
                onFocus={() => setSelectedSkill(skill)}
                onClick={() => setSelectedSkill(skill)}
                className={`element-tile ${isSelected ? "is-active" : ""} ${
                  isDimmed ? "is-dimmed" : ""
                } rv`}
                style={{
                  transitionDelay: `${delayMs}ms`
                }}
              >
                {/* Top: Atomic Number & Family Dot */}
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-[9px] text-[var(--mute)]">
                    {skill.atomicNumber}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isBrand(skill.logoKey) ? "bg-[var(--ink)]" : "bg-[var(--mute)]"
                    }`}
                  />
                </div>

                {/* Center: Symbol */}
                <div className="text-center my-auto">
                  <span className="font-mono font-bold text-lg sm:text-xl text-[var(--ink)] leading-none">
                    {skill.symbol}
                  </span>
                </div>

                {/* Bottom: Name */}
                <div className="text-center w-full overflow-hidden">
                  <span className="block truncate text-[10px] sm:text-[11px] font-medium text-[var(--ink-2)]">
                    {skill.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inspector Panel: Sticky on right (320px wide), below grid on mobile */}
        <aside
          aria-label="Skill inspector"
          className="w-full lg:w-[320px] shrink-0 sticky top-24 self-start"
        >
          <div className="card-surface p-6 sm:p-8 flex flex-col items-center text-center">
            <span className="font-mono text-[10px] text-[var(--mute)] uppercase tracking-wider mb-4">
              Inspector · Element #{selectedSkill.atomicNumber}
            </span>

            {/* Real Brand Logo at 150px with Smooth Swap & Soft Brand Glow */}
            <div className="relative w-[150px] h-[150px] flex items-center justify-center mb-6">
              {/* Soft Brand Glow behind logo */}
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-20 pointer-events-none transition-colors duration-300"
                style={{
                  backgroundColor: isBrand(selectedSkill.logoKey)
                    ? "#3776AB"
                    : "rgba(13, 13, 13, 0.1)"
                }}
              />
              <div key={selectedSkill.logoKey} className="inspector-swap relative z-10">
                <TechLogo name={selectedSkill.logoKey} size={110} />
              </div>
            </div>

            {/* Element Symbol, Name, Family & Description */}
            <div key={selectedSkill.name} className="inspector-swap w-full flex flex-col items-center">
              <div className="mb-4">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--soft)] font-semibold text-[var(--ink)]">
                    {selectedSkill.symbol}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
                    {selectedSkill.name}
                  </h3>
                </div>
                <span className="inline-block font-mono text-[11px] text-[var(--mute)] px-2.5 py-0.5 rounded-full border border-[var(--line)] mt-1">
                  {selectedSkill.family}
                </span>
              </div>

              {/* Context Description */}
              <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed mb-6">
                {selectedSkill.description}
              </p>

              {/* Associated Projects from Résumé */}
              <div className="w-full border-t border-[var(--line)] pt-4 text-left">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--mute)] block mb-2">
                  Applied In
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSkill.projects.map((proj) => (
                    <span
                      key={proj}
                      className="font-mono text-[10px] px-2 py-1 rounded bg-[var(--paper)] text-[var(--ink)] border border-[var(--line)]"
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
