"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROJECTS, ProjectItem } from "@/lib/data";
import { SectionHeading } from "@/ui/SectionHeading";
import { TechLogo } from "@/ui/TechLogo";
import { usePrefersReducedMotion } from "@/lib/hooks";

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
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const panels = e.currentTarget.parentElement?.querySelectorAll<HTMLElement>(
                  ":scope > .accordion-panel"
                );
                if (!panels) return;
                const i = PROJECTS.findIndex((p) => p.id === project.id);
                const next =
                  (i + (e.key === "ArrowRight" ? 1 : -1) + PROJECTS.length) % PROJECTS.length;
                setActiveId(PROJECTS[next].id);
                panels[next]?.focus();
              }}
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
                  <div className="col-span-7 flex flex-col justify-between overflow-hidden min-h-0">
                    <div className="flex-1 min-h-0 overflow-y-auto pr-3">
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
                    <div className="shrink-0 pt-4 pr-3 border-t border-[var(--line)]">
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

                  <div className="flex flex-wrap items-center gap-3 pt-2">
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
    case "foodsaver-ai":
      return <FoodSaverMiniUI />;

    case "project360":
      return <Project360MiniUI />;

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

/**
 * Project360: interactive miniature of the role-scoped dashboard.
 * Counts come from the fictional demonstration dataset that ships with the
 * application; the Gantt and budget shapes are illustrative only.
 */
type P360RoleKey = "GM" | "PM" | "TM";

const P360_ROLES: Record<
  P360RoleKey,
  { name: string; scope: string; can: string; rows: number[]; budget: boolean }
> = {
  GM: {
    name: "General Manager",
    scope: "Every project, department and budget",
    can: "Allocates resources · decides budget requests",
    rows: [0, 1, 2, 3],
    budget: true
  },
  PM: {
    name: "Project Manager",
    scope: "Own projects and their teams",
    can: "Plans deliverables · approves progress",
    rows: [0, 1, 2, 3],
    budget: true
  },
  TM: {
    name: "Team Member",
    scope: "Assigned work only",
    can: "Submits progress · flags blockers",
    rows: [1],
    budget: false
  }
};

const P360_STATS: { value: string; label: string }[] = [
  { value: "8", label: "Projects" },
  { value: "31", label: "Employees" },
  { value: "29", label: "Deliverables" },
  { value: "22", label: "Allocations" }
];

// x, width and approved-progress width of each Gantt row (viewBox units)
const P360_GANTT: { x: number; w: number; done: number }[] = [
  { x: 6, w: 70, done: 70 },
  { x: 82, w: 62, done: 40 },
  { x: 82, w: 96, done: 34 },
  { x: 184, w: 50, done: 0 }
];

const P360_ROLE_KEYS: P360RoleKey[] = ["GM", "PM", "TM"];

const Project360MiniUI: React.FC = () => {
  const [role, setRole] = useState<P360RoleKey>("GM");
  const rootRef = useRef<HTMLDivElement>(null);
  const cycle = useAutoCycle(P360_ROLE_KEYS, setRole, rootRef);
  const active = P360_ROLES[role];

  return (
    <div
      ref={rootRef}
      className="space-y-2 font-mono"
      onMouseEnter={cycle.pause}
      onMouseLeave={cycle.resume}
    >
      {/* Dashboard header + role hierarchy */}
      <div className="bg-white p-3 rounded-lg border border-[var(--line)] shadow-xs">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-semibold text-[var(--ink)]">
            Project360 · Dashboard
          </span>
          <span className="text-[9px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
            Demo data · 6 depts
          </span>
        </div>

        <div
          role="group"
          aria-label="Preview Project360 role"
          className="grid grid-cols-3 gap-1 p-0.5 rounded-md bg-neutral-100"
        >
          {(Object.keys(P360_ROLES) as P360RoleKey[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={role === key}
              title={P360_ROLES[key].name}
              onClick={(e) => {
                e.stopPropagation();
                cycle.stop();
                setRole(key);
              }}
              className={`py-1 rounded text-[9px] font-semibold cursor-pointer transition-colors duration-300 ${
                role === key
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <div className="mt-2 text-[9px] leading-snug" aria-live="polite">
          <p className="text-neutral-800">
            <span className="font-semibold">{active.name}</span>
            <span className="text-neutral-400"> / {active.scope}</span>
          </p>
          <p className="text-neutral-500">{active.can}</p>
        </div>
      </div>

      {/* Demonstration dataset counts */}
      <div className="grid grid-cols-4 gap-1.5">
        {P360_STATS.map((stat) => (
          <div
            key={stat.label}
            className="py-1.5 px-0.5 bg-white rounded border border-[var(--line)] text-center"
          >
            <p className="text-[11px] font-semibold text-neutral-800">{stat.value}</p>
            <p className="text-[7.5px] tracking-tight text-neutral-400 truncate">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Mini Gantt with dependency links */}
      <div className="bg-white p-3 rounded-lg border border-[var(--line)] shadow-xs">
        <div className="flex justify-between items-center mb-1.5 text-[9px]">
          <span className="font-semibold text-neutral-800">Gantt · Dependencies</span>
          <span className="flex items-center gap-2 text-[8px] text-neutral-500">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-900" /> Approved
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" /> Planned
            </span>
          </span>
        </div>
        <svg
          viewBox="0 0 240 62"
          className="w-full h-auto"
          role="img"
          aria-label="Illustrative Gantt chart of four dependent deliverables"
        >
          {/* Dependency connectors */}
          <g fill="none" stroke="#a3a3a3" strokeWidth="1">
            <path d="M76 9 H79 V24 H82" />
            <path d="M76 9 H79 V39 H82" />
            <path d="M178 39 H181 V54 H184" />
          </g>
          {P360_GANTT.map((bar, i) => (
            <g
              key={i}
              style={{
                opacity: active.rows.includes(i) ? 1 : 0.25,
                transition: "opacity 0.4s ease"
              }}
            >
              <rect x={bar.x} y={5 + i * 15} width={bar.w} height={8} rx={2} fill="#e5e5e5" />
              {bar.done > 0 && (
                <rect x={bar.x} y={5 + i * 15} width={bar.done} height={8} rx={2} fill="#171717" />
              )}
            </g>
          ))}
          {/* Today marker */}
          <line x1="122" y1="0" x2="122" y2="62" stroke="#737373" strokeWidth="0.75" strokeDasharray="2 2" />
        </svg>
      </div>

      {/* Budget overview (role-gated) */}
      <div className="bg-white p-2 rounded border border-[var(--line)] text-[9px]">
        <div className="flex justify-between items-center mb-1">
          <span className="text-neutral-500">Budget · Spent / Committed</span>
          <span className="font-semibold text-neutral-800">
            {active.budget ? "Tracked" : "GM / PM only"}
          </span>
        </div>
        <div
          className="flex h-1.5 rounded-full overflow-hidden bg-neutral-100 transition-opacity duration-300"
          style={{ opacity: active.budget ? 1 : 0.3 }}
        >
          <span className="w-[46%] bg-neutral-900" />
          <span className="w-[22%] bg-neutral-400" />
        </div>
      </div>

      {/* Architecture line */}
      <div className="bg-white p-2 rounded border border-[var(--line)] flex justify-between items-center text-[9px]">
        <span className="text-neutral-500">100+ REST APIs · 22 Tables</span>
        <span className="font-semibold text-neutral-900">3-Tier RBAC ✓</span>
      </div>
    </div>
  );
};

/**
 * FoodSaver AI: interactive miniature of the agent router and kitchen view.
 * Catalogue counts come from the resume; the grocery rows and agent outputs
 * are illustrative sample data.
 */
type FsAgentKey = "extract" | "recipe" | "shop" | "stock";

const FS_AGENTS: Record<FsAgentKey, { label: string; name: string; input: string; output: string }> = {
  extract: {
    label: "Extract",
    name: "Grocery Extraction Agent",
    input: "bill_0412.jpg → Tesseract OCR",
    output: "Tomato 2 kg · Eggs ×20 · Dahi 500 g"
  },
  recipe: {
    label: "Recipe",
    name: "Recipe Agent",
    input: "Use-first: palak, dahi",
    output: "Palak paneer · Dahi rice"
  },
  shop: {
    label: "Shop",
    name: "Shopping List Agent",
    input: "Usage + thresholds",
    output: "Onion 1 kg · Toor dal 500 g"
  },
  stock: {
    label: "Stock",
    name: "Food Management Agent",
    input: "\u201cUsed 4 eggs today\u201d",
    output: "Proposal: Eggs 20 → 16 · confirm"
  }
};

// name, days until review, bar width (%)
const FS_ITEMS: { name: string; days: string; w: number; urgent: boolean }[] = [
  { name: "Palak", days: "1d", w: 10, urgent: true },
  { name: "Dahi", days: "3d", w: 28, urgent: true },
  { name: "Tomato", days: "6d", w: 52, urgent: false },
  { name: "Basmati rice", days: "90d+", w: 100, urgent: false }
];

const FS_STATS: { value: string; label: string }[] = [
  { value: "4", label: "AI Agents" },
  { value: "168", label: "Groceries" },
  { value: "208", label: "Shelf rules" }
];

const FS_AGENT_KEYS: FsAgentKey[] = ["extract", "recipe", "shop", "stock"];

const FoodSaverMiniUI: React.FC = () => {
  const [agent, setAgent] = useState<FsAgentKey>("extract");
  const rootRef = useRef<HTMLDivElement>(null);
  const cycle = useAutoCycle(FS_AGENT_KEYS, setAgent, rootRef);
  const active = FS_AGENTS[agent];

  return (
    <div
      ref={rootRef}
      className="space-y-2 font-mono"
      onMouseEnter={cycle.pause}
      onMouseLeave={cycle.resume}
    >
      {/* Assistant + agent router */}
      <div className="bg-white p-3 rounded-lg border border-[var(--line)] shadow-xs">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-semibold text-[var(--ink)]">
            FoodSaver AI · Assistant
          </span>
          <span className="text-[9px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
            LangGraph · Groq
          </span>
        </div>

        <div
          role="group"
          aria-label="Preview FoodSaver AI agent"
          className="grid grid-cols-4 gap-1 p-0.5 rounded-md bg-neutral-100"
        >
          {(Object.keys(FS_AGENTS) as FsAgentKey[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={agent === key}
              title={FS_AGENTS[key].name}
              onClick={(e) => {
                e.stopPropagation();
                cycle.stop();
                setAgent(key);
              }}
              className={`py-1 rounded text-[9px] font-semibold cursor-pointer transition-colors duration-300 ${
                agent === key
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {FS_AGENTS[key].label}
            </button>
          ))}
        </div>

        <div className="mt-2 text-[9px] leading-snug" aria-live="polite">
          <p className="font-semibold text-neutral-800">{active.name}</p>
          <p className="text-neutral-400 truncate">in: {active.input}</p>
          <p className="text-neutral-600 truncate">out: {active.output}</p>
        </div>
      </div>

      {/* Catalogue counts */}
      <div className="grid grid-cols-3 gap-1.5">
        {FS_STATS.map((stat) => (
          <div
            key={stat.label}
            className="py-1.5 px-0.5 bg-white rounded border border-[var(--line)] text-center"
          >
            <p className="text-[11px] font-semibold text-neutral-800">{stat.value}</p>
            <p className="text-[8px] text-neutral-400 truncate">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Review-date queue (sample items) */}
      <div className="bg-white p-3 rounded-lg border border-[var(--line)] shadow-xs text-[9px]">
        <div className="flex justify-between items-center mb-1.5">
          <span className="font-semibold text-neutral-800">Use first · Review dates</span>
          <span className="text-[8px] text-neutral-400">Sample kitchen</span>
        </div>
        <div className="space-y-1.5">
          {FS_ITEMS.map((item) => (
            <div key={item.name} className="grid grid-cols-[72px_1fr_30px] items-center gap-2">
              <span className="text-neutral-700 truncate">{item.name}</span>
              <span className="h-1.5 rounded-full bg-neutral-100 overflow-hidden">
                <span
                  className={`block h-full rounded-full ${item.urgent ? "bg-neutral-900" : "bg-neutral-300"}`}
                  style={{ width: `${item.w}%` }}
                />
              </span>
              <span
                className={`text-right ${item.urgent ? "font-semibold text-neutral-900" : "text-neutral-400"}`}
              >
                {item.days}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery line */}
      <div className="bg-white p-2 rounded border border-[var(--line)] flex justify-between items-center text-[9px]">
        <span className="text-neutral-500">Docker · Brevo emails</span>
        <span className="font-semibold text-neutral-900">CI/CD ✓</span>
      </div>
    </div>
  );
};

/**
 * Steps a preview through its tabs while it is on screen, so the previews
 * demonstrate themselves. Pauses on hover, stops for good once the visitor
 * picks a tab, and never runs when reduced motion is requested.
 */
function useAutoCycle<T extends string>(
  keys: readonly T[],
  setActive: React.Dispatch<React.SetStateAction<T>>,
  rootRef: React.RefObject<HTMLElement | null>,
  intervalMs = 3200
) {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const paused = useRef(false);
  const stopped = useRef(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootRef]);

  useEffect(() => {
    if (reducedMotion || !visible) return;
    const id = window.setInterval(() => {
      if (stopped.current || paused.current || document.hidden) return;
      setActive((current) => keys[(keys.indexOf(current) + 1) % keys.length]);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [reducedMotion, visible, keys, setActive, intervalMs]);

  return {
    pause: () => {
      paused.current = true;
    },
    resume: () => {
      paused.current = false;
    },
    stop: () => {
      stopped.current = true;
    }
  };
}
