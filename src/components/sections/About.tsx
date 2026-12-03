"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { PROFILE } from "@/lib/data";
import { SectionHeading } from "@/ui/SectionHeading";

export const About: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [angle, setAngle] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    currentAngle: 0,
    targetAngle: 0,
    velocity: 0,
    lastX: 0,
    lastTime: 0
  });

  // Damped pendulum swing with pointer velocity & idle sway
  useEffect(() => {
    let animId: number;

    const loop = (timestamp: number) => {
      const state = stateRef.current;

      // Spring damping physics
      const spring = 0.08;
      const damping = 0.92;

      const idleSway = Math.sin(timestamp * 0.0018) * 1.5;
      const force = (state.targetAngle - state.currentAngle) * spring;
      state.velocity = (state.velocity + force) * damping;
      state.currentAngle += state.velocity;
      state.targetAngle *= 0.96;

      const totalAngle = Math.max(-16, Math.min(16, state.currentAngle + idleSway));
      setAngle(totalAngle);

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent) => {
    const state = stateRef.current;
    const now = performance.now();
    const dt = now - state.lastTime;

    if (dt > 16 && state.lastX !== 0) {
      const dx = e.clientX - state.lastX;
      state.targetAngle = Math.max(-20, Math.min(20, state.targetAngle + dx * 0.12));
    }

    state.lastX = e.clientX;
    state.lastTime = now;
  };

  const handlePointerLeave = () => {
    stateRef.current.lastX = 0;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <section
      id="about"
      aria-label="About section"
      className="section-spacing container-custom relative"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <style>{`
        .lanyard-strap {
          width: 30px;
          height: 56px;
          background: #181818;
          border-left: 1px solid rgba(255, 255, 255, 0.15);
          border-right: 1px solid rgba(255, 255, 255, 0.15);
          position: relative;
          overflow: hidden;
        }
        .strap-text-track {
          display: flex;
          flex-direction: column;
          animation: strapScroll 6s linear infinite;
        }
        @keyframes strapScroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .metal-clip {
          width: 22px;
          height: 14px;
          background: linear-gradient(180deg, #d0d0d0 0%, #888888 50%, #555555 100%);
          border-radius: 2px 2px 4px 4px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);
        }
        .id-card-perspective {
          perspective: 1200px;
        }
        .id-card-inner {
          width: 300px;
          height: 404px;
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .id-card-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border-radius: 20px;
          background-color: #ffffff;
          box-shadow: inset 0 0 0 1px rgba(13, 13, 13, 0.1), 0 20px 40px -15px rgba(13, 13, 13, 0.12);
        }
        .id-card-back {
          transform: rotateY(180deg);
        }
        .holo-badge {
          background: linear-gradient(135deg, rgba(230,230,230,0.8) 0%, rgba(180,180,180,0.5) 50%, rgba(240,240,240,0.9) 100%);
          border: 1px solid rgba(0,0,0,0.08);
        }
      `}</style>

      <SectionHeading
        index="01"
        tag="Profile & identity"
        title="Engineering with"
        italicWord="precision."
      />

      {/* Three-column grid: minmax(0,1fr) 320px minmax(0,1fr) */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Hi, I'm HEMANTH + Verbatim Summary + Links */}
        <div className="card-surface p-8 sm:p-10 flex flex-col justify-between rv">
          <div>
            <span className="font-mono text-xs text-[var(--mute)] uppercase tracking-wider block mb-3">
              Introduction
            </span>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[var(--ink)] mb-6 leading-tight">
              Hi, I&apos;m{" "}
              <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-neutral-950 via-indigo-600 to-blue-600 tracking-tight">
                HEMANTH
              </span>
              .
            </h3>
            <p className="text-[var(--ink-2)] text-base sm:text-lg leading-relaxed mb-4">
              {PROFILE.resumeSummary}
            </p>
            <p className="text-[var(--mute)] text-sm leading-relaxed">
              {PROFILE.secondarySummary}
            </p>
          </div>

          <div className="pt-8 border-t border-[var(--line)] mt-8 flex flex-wrap gap-3">
            <a
              href={PROFILE.resumeUrl}
              download="Hemanth_Manubolu_Resume.pdf"
              className="btn-primary text-xs"
            >
              Résumé ↓
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Centre Column: Hanging Lanyard ID Card */}
        <div
          ref={containerRef}
          className="flex flex-col items-center justify-start py-2 rv"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          {/* Hanging Pendulum Assembly */}
          <div
            className="flex flex-col items-center transition-transform duration-75 select-none"
            style={{
              transform: `rotate(${angle}deg)`,
              transformOrigin: "top center"
            }}
          >
            {/* Lanyard Strap: 32x58 px */}
            <div className="lanyard-strap rounded-t-sm flex items-center justify-center bg-[#0d0d0d] shadow-sm">
              <div className="strap-text-track">
                <span className="font-mono font-bold text-[8px] text-white uppercase tracking-widest writing-mode-vertical py-1">
                  DEV · HEMANTH ·
                </span>
                <span className="font-mono font-bold text-[8px] text-white uppercase tracking-widest writing-mode-vertical py-1">
                  DEV · HEMANTH ·
                </span>
              </div>
            </div>

            {/* Metal Clip */}
            <div className="metal-clip" />

            {/* Card Perspective Box */}
            <div
              className="id-card-perspective mt-2"
              tabIndex={0}
              role="button"
              aria-label="Developer ID card. Press Enter or Space to flip between front and back."
              onKeyDown={handleKeyDown}
              onMouseEnter={() => setIsFlipped(true)}
              onMouseLeave={() => setIsFlipped(false)}
              onTouchEnd={() => setIsFlipped((prev) => !prev)}
            >
              <div
                className="id-card-inner cursor-pointer"
                style={{
                  transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
                }}
              >
                {/* --- FRONT OF ID CARD --- */}
                <div className="id-card-face p-5 flex flex-col justify-between overflow-hidden">
                  {/* Top Black Header Band */}
                  <div>
                    <div className="bg-[var(--ink)] text-white rounded-t-xl px-3 py-1.5 flex items-center justify-between">
                      <span className="font-mono text-[9px] tracking-widest uppercase font-semibold">
                        DEVELOPER ID
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>

                    {/* Centered Portrait */}
                    <div className="flex justify-center mt-4">
                      <div className="relative w-[128px] h-[156px] rounded-xl overflow-hidden p-[2px] bg-gradient-to-b from-neutral-400 to-neutral-200 shadow-md group">
                        <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-neutral-100">
                          <Image
                            src={PROFILE.bustPhotoUrl}
                            alt={PROFILE.name}
                            fill
                            sizes="128px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Person Details: Bold Thick HEMANTH MANUBOLU */}
                    <div className="text-center mt-3.5">
                      <h4 className="font-black text-lg sm:text-xl tracking-tight text-black leading-none uppercase">
                        HEMANTH MANUBOLU
                      </h4>
                      <p className="font-mono text-[11px] font-semibold text-[var(--ink-2)] mt-1.5">
                        AI FullStack Developer
                      </p>
                    </div>

                    {/* Rows: ID No, Dept, Valid Till */}
                    <div className="mt-3 px-1 font-mono text-[9px] text-[var(--ink-2)] border-t border-[var(--line)] pt-2 space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[var(--mute)]">ID NO:</span>
                        <span className="font-semibold">{PROFILE.idNo}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--mute)]">DEPT:</span>
                        <span className="font-semibold">CSE</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--mute)]">VALID TILL:</span>
                        <span className="font-semibold">{PROFILE.validTill}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom: Barcode & Holo Sticker */}
                  <div className="flex items-center justify-between border-t border-[var(--line)] pt-2 px-1">
                    {/* Minimal Barcode */}
                    <div className="flex items-center gap-[2px] h-6 opacity-80">
                      {[3, 1, 4, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3].map(
                        (w, i) => (
                          <span
                            key={i}
                            className="bg-[var(--ink)] h-full"
                            style={{ width: `${w}px` }}
                          />
                        )
                      )}
                    </div>
                    {/* Holo Sticker */}
                    <div className="holo-badge w-9 h-7 rounded flex items-center justify-center text-[7px] font-mono text-neutral-600 shadow-inner">
                      SECURE
                    </div>
                  </div>
                </div>

                {/* --- BACK OF ID CARD --- */}
                <div className="id-card-face id-card-back p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--line)] pb-2 mb-4">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--mute)] font-semibold">
                        What I Am
                      </span>
                      <span className="font-mono text-[9px] text-[var(--faint)]">
                        SRM·2026
                      </span>
                    </div>

                    {/* 4-5 lines drawn strictly from resume */}
                    <div className="space-y-3 font-mono text-[11px] text-[var(--ink-2)] leading-relaxed">
                      <p>
                        <strong className="text-[var(--ink)]">Role:</strong>{" "}
                        AI FullStack Developer & AI Systems Engineer.
                      </p>
                      <p>
                        <strong className="text-[var(--ink)]">Degree:</strong>{" "}
                        B.Tech CSE (CGPA: {PROFILE.cgpa}).
                      </p>
                      <p>
                        <strong className="text-[var(--ink)]">Stack:</strong>{" "}
                        React, Next.js, Node, AWS, PostgreSQL, MongoDB.
                      </p>
                      <p>
                        <strong className="text-[var(--ink)]">Projects:</strong>{" "}
                        Project360, Drivea, SocialPilot AI.
                      </p>
                      <p>
                        <strong className="text-[var(--ink)]">Certifications:</strong>{" "}
                        MongoDB Associate & Oracle Agentic AI.
                      </p>
                    </div>
                  </div>

                  {/* Signature and contact footnote */}
                  <div className="border-t border-[var(--line)] pt-3">
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="font-mono text-[9px] text-[var(--mute)]">
                        AUTHORIZED
                      </span>
                      <span className="font-serif italic text-sm text-[var(--ink)]">
                        Hemanth M.
                      </span>
                    </div>
                    <p className="font-mono text-[8px] text-[var(--faint)] text-center">
                      If found, say hello · {PROFILE.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="font-mono text-[10px] text-[var(--mute)] mt-3">
              Hover or tap to flip card ↺
            </p>
          </div>
        </div>

        {/* Right Column: Quick Facts & Paraphrased Quote */}
        <div className="card-surface p-8 sm:p-10 flex flex-col justify-between rv" style={{ "--i": 2 } as React.CSSProperties}>
          <div>
            <span className="font-mono text-xs text-[var(--mute)] uppercase tracking-wider block mb-3">
              Overview
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)] mb-6">
              Quick Facts
            </h3>

            {/* Quick Fact Rows */}
            <div className="divide-y divide-[var(--line)] font-mono text-xs sm:text-sm">
              <div className="py-3 flex justify-between gap-4">
                <span className="text-[var(--mute)]">Location</span>
                <span className="text-[var(--ink)] font-medium text-right">
                  {PROFILE.location}
                </span>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <span className="text-[var(--mute)]">Education</span>
                <span className="text-[var(--ink)] font-medium text-right">
                  B.Tech CSE (2022–2026)
                </span>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <span className="text-[var(--mute)]">University</span>
                <span className="text-[var(--ink)] font-medium text-right">
                  SRM University, AP
                </span>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <span className="text-[var(--mute)]">Internship</span>
                <span className="text-[var(--ink)] font-medium text-right">
                  AI FullStack Intern · Edunet
                </span>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <span className="text-[var(--mute)]">Direct Contact</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="min-w-0 break-all text-right text-[var(--ink)] font-medium underline hover:text-[var(--ink-2)]"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </div>

          {/* Paraphrased Quote */}
          <div className="pt-6 border-t border-[var(--line)] mt-6">
            <blockquote className="italic font-serif text-lg text-[var(--ink-2)] leading-snug">
              &ldquo;Engineering concurrency-safe distributed applications, automated AI pipelines, and protected cloud microservices.&rdquo;
            </blockquote>
            <span className="font-mono text-[10px] text-[var(--mute)] uppercase tracking-wider block mt-2">
              — Architecture Focus
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
