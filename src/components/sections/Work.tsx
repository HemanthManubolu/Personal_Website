"use client";

import React, { useState } from "react";
import { PROJECTS, ProjectItem } from "@/lib/data";
import { SectionHeading } from "@/ui/SectionHeading";
import { TechLogo } from "@/ui/TechLogo";

export const Work: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);

  return (
    <section id="work" aria-label="Work section" className="section-spacing container-custom">
      <style>{`
        .work-accordion-desktop {
          height: min(78svh, 600px);
        }
        .accordion-panel {
          transition: flex 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s var(--ease);
          overflow: hidden;
        }
        .spine-title {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
        .illustrative-wipe {
          clip-path: inset(0 0 0 0);
          transition: clip-path 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>

      <SectionHeading
        index="03"
        tag="Selected work"
        title="Platforms I've"
        italicWord="engineered."
      />

      {/* --- DESKTOP ACCORDION (hidden on small screens) --- */}
      <div className="hidden lg:flex work-accordion-desktop gap-3 items-stretch rv">
        {PROJECTS.map((project) => {
          const isOpen = activeId === project.id;

          return (
            <div
              key={project.id}
              onClick={() => setActiveId(project.id)}
              onFocus={() => setActiveId(project.id)}
              tabIndex={0}
              role="region"
              aria-expanded={isOpen}
              aria-label={project.title}
              className={`accordion-panel card-surface relative p-6 cursor-pointer flex ${
                isOpen ? "flex-[8] cursor-default bg-white" : "flex-[1] bg-neutral-50/70 hover:bg-white"
              }`}
            >
              {isOpen ? (
                /* --- OPEN PANEL VIEW --- */
                <div className="w-full h-full grid grid-cols-12 gap-8 items-stretch overflow-hidden">
                  {/* Left Side: Details & Tech Chips (cols 7) */}
                  <div className="col-span-7 flex flex-col justify-between overflow-y-auto pr-3">
                    <div>
                      {/* Number & Kicker */}
                      <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[var(--mute)]">
                        <span className="font-semibold text-[var(--ink)]">{project.index}</span>
                        <span>/</span>
                        <span>{project.kicker}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl xl:text-3xl font-bold tracking-tight text-[var(--ink)] mb-3">
                        {project.title}
                      </h3>

                      {/* Verbatim Description */}
                      <p className="text-sm text-[var(--ink-2)] leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* 2-Column Feature List */}
                      <div className="mb-6">
                        <h4 className="font-mono text-[10px] uppercase tracking-wider text-[var(--mute)] mb-2.5">
                          Architectural Highlights
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[var(--ink-2)]">
                          {project.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2">
                              <span className="text-[var(--ink)] font-bold mt-0.5">•</span>
                              <span className="leading-snug">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Bottom: Tech Chips & Action Buttons */}
                    <div className="pt-4 border-t border-[var(--line)]">
                      {/* Tech Chips with Tiny Logos */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--paper)] text-[11px] font-mono text-[var(--ink)] border border-[var(--line)]"
                          >
                            <TechLogo name={t} size={12} />
                            <span>{t}</span>
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-xs !py-2 !px-4"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Live Demo ↗
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary text-xs !py-2 !px-4"
                            onClick={(e) => e.stopPropagation()}
                          >
                            View on GitHub ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Illustrative Grayscale UI (cols 5) */}
                  <div className="col-span-5 relative h-full rounded-2xl overflow-hidden illustrative-wipe border border-[var(--line)] bg-[#faf9f6] p-4 flex flex-col justify-between">
                    {/* Top Tag: Illustrative UI */}
                    <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#3a3a3a]" />
                        <span className="w-2 h-2 rounded-full bg-[#a9a6a0]" />
                        <span className="w-2 h-2 rounded-full bg-[#d0cdc5]" />
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--mute)]">
                        Illustrative UI
                      </span>
                    </div>

                    {/* Miniature UI Mockup (Grayscale only) */}
                    <div className="flex-1 my-3 flex flex-col justify-center">
                      <IllustrativeMiniUI projectId={project.id} />
                    </div>

                    {/* Bottom status line */}
                    <div className="pt-2 border-t border-[var(--line)] flex justify-between items-center text-[10px] font-mono text-[var(--mute)]">
                      <span>STATUS: DEPLOYED</span>
                      <span>ENV: PRODUCTION</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* --- CLOSED SPINE VIEW --- */
                <div className="w-full h-full flex flex-col justify-between items-center py-2">
                  {/* Number */}
                  <span className="font-mono text-xs font-semibold text-[var(--mute)]">
                    {project.index}
                  </span>

                  {/* Vertical Spine Title */}
                  <div className="spine-title my-auto tracking-tight font-bold text-sm text-[var(--ink-2)]">
                    {project.title}
                  </div>

                  {/* Plus Button with Rotate Hover */}
                  <button
                    aria-label={`Open ${project.title}`}
                    className="w-8 h-8 rounded-full border border-[var(--line)] flex items-center justify-center font-mono text-sm text-[var(--ink)] transition-transform duration-300 hover:rotate-90 group-hover:bg-[var(--ink)] group-hover:text-white"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* --- MOBILE VERTICAL ACCORDION (shown on small screens) --- */}
      <div className="flex flex-col gap-4 lg:hidden rv">
        {PROJECTS.map((project) => {
          const isOpen = activeId === project.id;

          return (
            <div
              key={project.id}
              className="card-surface overflow-hidden border border-[var(--line)]"
            >
              {/* Header Bar */}
              <button
                onClick={() => setActiveId(isOpen ? "" : project.id)}
                className="w-full p-5 flex items-center justify-between text-left"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[var(--mute)]">
                    {project.index}
                  </span>
                  <h3 className="font-bold text-lg text-[var(--ink)]">
                    {project.title}
                  </h3>
                </div>
                <span
                  className={`w-7 h-7 rounded-full border border-[var(--line)] flex items-center justify-center font-mono text-xs text-[var(--ink)] transition-transform duration-300 ${
                    isOpen ? "rotate-45 bg-[var(--ink)] text-white" : ""
                  }`}
                >
                  +
                </span>
              </button>

              {/* Collapsible Content */}
              {isOpen && (
                <div className="px-5 pb-6 pt-2 border-t border-[var(--line)]">
                  <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-[var(--mute)] mb-2">
                      Key Highlights
                    </h4>
                    <ul className="space-y-1.5 text-xs text-[var(--ink-2)]">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <span className="text-[var(--ink)] font-bold">•</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Illustrative mini-UI */}
                  <div className="my-4 p-4 rounded-xl border border-[var(--line)] bg-[#faf9f6]">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--mute)]">
                        Illustrative UI
                      </span>
                      <span className="font-mono text-[9px] text-[var(--mute)]">Preview</span>
                    </div>
                    <IllustrativeMiniUI projectId={project.id} />
                  </div>

                  {/* Tech stack & CTAs */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-[var(--paper)] text-[10px] font-mono text-[var(--ink)] border border-[var(--line)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-xs !py-2 !px-4"
                      >
                        Live Demo ↗
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-xs !py-2 !px-4"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

/**
 * Pure CSS/JSX Illustrative Grayscale Mockups for each project
 */
const IllustrativeMiniUI: React.FC<{ projectId: string }> = ({ projectId }) => {
  switch (projectId) {
    case "socialpilot-ai":
      return (
        <div className="space-y-2.5">
          {/* Post Scheduler Interface */}
          <div className="bg-white p-3 rounded-lg border border-[var(--line)] shadow-xs">
            <div className="flex justify-between items-center mb-2">
              <span className="font-mono text-[10px] font-semibold text-[var(--ink)]">
                AI Post Scheduler
              </span>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
                Node-Cron: Active
              </span>
            </div>
            <div className="h-6 w-full bg-neutral-100 rounded flex items-center px-2 text-[10px] font-mono text-neutral-400">
              Prompt: &ldquo;Generate weekly tech tips with Leonardo AI...&rdquo;
            </div>
          </div>
          {/* Platform queues */}
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[9px]">
            <div className="p-2 bg-white rounded border border-[var(--line)] text-center">
              <p className="text-neutral-400">Queue 1</p>
              <p className="font-semibold text-neutral-800">5+ Networks</p>
            </div>
            <div className="p-2 bg-white rounded border border-[var(--line)] text-center">
              <p className="text-neutral-400">Media</p>
              <p className="font-semibold text-neutral-800">500+ Assets</p>
            </div>
            <div className="p-2 bg-white rounded border border-[var(--line)] text-center">
              <p className="text-neutral-400">Engine</p>
              <p className="font-semibold text-neutral-800">MERN Stack</p>
            </div>
          </div>
        </div>
      );

    case "quickshow":
      return (
        <div className="space-y-2.5">
          {/* Movie Seat Booking Grid */}
          <div className="bg-white p-3 rounded-lg border border-[var(--line)] shadow-xs">
            {/* Screen Arc */}
            <div className="w-3/4 mx-auto h-1.5 bg-neutral-800 rounded-full mb-3 shadow-inner" />
            <p className="text-center font-mono text-[8px] text-neutral-400 uppercase tracking-widest mb-2">
              Cinema Screen
            </p>
            {/* Seat Matrix */}
            <div className="grid grid-cols-7 gap-1 max-w-[200px] mx-auto mb-2">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-3 rounded-xs ${
                    i === 10 || i === 11 || i === 18
                      ? "bg-neutral-900"
                      : i % 4 === 0
                      ? "bg-neutral-300"
                      : "bg-neutral-100 border border-neutral-200"
                  }`}
                />
              ))}
            </div>
            {/* Legend */}
            <div className="flex justify-center gap-3 font-mono text-[8px] text-neutral-500 pt-1 border-t border-neutral-100">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-xs bg-neutral-100 border" /> Avail
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-xs bg-neutral-900" /> Selected
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-xs bg-neutral-300" /> Booked
              </span>
            </div>
          </div>
          {/* Stripe Checkout Bar */}
          <div className="bg-white p-2 rounded border border-[var(--line)] flex justify-between items-center font-mono text-[9px]">
            <span className="text-neutral-500">Stripe Gateway: 20+ APIs</span>
            <span className="font-semibold text-neutral-900">Lock Safe ✓</span>
          </div>
        </div>
      );

    case "drivea":
      return (
        <div className="space-y-2">
          {/* Cloud Storage Hierarchy */}
          <div className="bg-white p-3 rounded-lg border border-[var(--line)] shadow-xs font-mono text-[9px]">
            <div className="flex justify-between items-center pb-1.5 mb-1.5 border-b border-neutral-100">
              <span className="font-semibold text-neutral-800">AWS S3 Presigned Vault</span>
              <span className="text-neutral-400">PostgreSQL</span>
            </div>
            {/* Folder rows */}
            <div className="space-y-1">
              <div className="flex items-center justify-between p-1 bg-neutral-50 rounded">
                <span>📁 /root/documents/</span>
                <span className="text-neutral-400">Owner Access</span>
              </div>
              <div className="flex items-center justify-between p-1 bg-neutral-50 rounded">
                <span>📁 /root/projects/ai-models/</span>
                <span className="text-neutral-400">Protected</span>
              </div>
              <div className="flex items-center justify-between p-1 bg-neutral-100 rounded">
                <span>🔗 Expiring Public Share Link</span>
                <span className="font-semibold text-neutral-700">Token Valid</span>
              </div>
            </div>
          </div>
          {/* Security status */}
          <div className="bg-white p-2 rounded border border-[var(--line)] flex justify-between items-center font-mono text-[9px]">
            <span className="text-neutral-500">Auth: HTTP-Only Cookies</span>
            <span className="text-neutral-800 font-semibold">100% Isolated</span>
          </div>
        </div>
      );

    default:
      return null;
  }
};
