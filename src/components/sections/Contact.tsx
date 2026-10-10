"use client";

import React, { useState } from "react";
import { PROFILE } from "@/lib/data";
import { SectionHeading } from "@/ui/SectionHeading";

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
    }
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const headingLine1 = "Let's build";
  const headingLine2 = "something together.";

  return (
    <section
      id="contact"
      aria-label="Contact section"
      className="section-spacing container-custom relative pt-24 pb-12"
    >
      <style>{`
        .letter-hop {
          display: inline-block;
          transition: transform 0.25s var(--ease);
          cursor: default;
        }
        .letter-hop:hover {
          transform: translateY(-12px);
          color: var(--ink-2);
        }
        .badge-spin {
          animation: badgeSpin 18s linear infinite;
        }
        @keyframes badgeSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <SectionHeading
        index="07"
        tag="Collaboration"
        title="Get in"
        italicWord="touch."
      />

      <div className="card-surface p-8 sm:p-14 lg:p-20 relative overflow-hidden mb-16 rv">
        {/* Interactive Hopping Heading */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[var(--ink)] leading-[0.95]">
            <span className="block mb-2">
              {headingLine1.split("").map((char, i) => (
                <span
                  key={`l1-${i}`}
                  className="letter-hop"
                  style={{ marginRight: char === " " ? "0.3em" : "0" }}
                >
                  {char}
                </span>
              ))}
            </span>
            <span className="block">
              {headingLine2.split("").map((char, i) => (
                <span
                  key={`l2-${i}`}
                  className="letter-hop"
                  style={{ marginRight: char === " " ? "0.3em" : "0" }}
                >
                  {char}
                </span>
              ))}
            </span>
          </h2>
        </div>

        {/* Email with Underline & Copy Chip */}
        <div className="mb-12 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-xl sm:text-3xl md:text-4xl font-mono text-[var(--ink)] underline underline-offset-8 decoration-1 hover:decoration-2 transition-all break-all"
          >
            {PROFILE.email}
          </a>

          <button
            onClick={copyEmail}
            aria-live="polite"
            className="px-3.5 py-1.5 rounded-full bg-[var(--paper)] text-xs font-mono text-[var(--ink)] border border-[var(--line)] hover:bg-[var(--ink)] hover:text-white transition-colors duration-200"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>

        {/* Contact Links Grid & Spinning Badge */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-8 border-t border-[var(--line)]">
          {/* Direct channels */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs">
            <div>
              <span className="text-[var(--mute)] uppercase tracking-wider block mb-1">
                Direct Line
              </span>
              <a
                href={PROFILE.phoneHref}
                className="text-[var(--ink)] hover:underline font-medium text-sm"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div>
              <span className="text-[var(--mute)] uppercase tracking-wider block mb-1">
                GitHub
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] hover:underline font-medium text-sm"
              >
                HemanthManubolu ↗
              </a>
            </div>

            <div>
              <span className="text-[var(--mute)] uppercase tracking-wider block mb-1">
                LinkedIn
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] hover:underline font-medium text-sm"
              >
                hemanth-manubolu ↗
              </a>
            </div>
          </div>

          {/* Circular Spinning "Say Hello" Badge on Right */}
          <div className="md:col-span-4 flex justify-start md:justify-end">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                width="112"
                height="112"
                className="badge-spin pointer-events-none select-none"
              >
                <path
                  id="circlePath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text className="font-mono text-[9px] uppercase tracking-[0.22em] fill-[var(--ink-2)]">
                  <textPath href="#circlePath">
                    · SAY HELLO · SAY HELLO · SAY HELLO
                  </textPath>
                </text>
              </svg>
              <div className="absolute w-3 h-3 rounded-full bg-[var(--ink)]" />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="pt-8 border-t border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[var(--mute)]">
        <div>
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={scrollToTop}
            className="hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
          <span>·</span>
          <span>Built with Next.js</span>
        </div>
      </footer>
    </section>
  );
};
