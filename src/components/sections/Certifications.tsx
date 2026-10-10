"use client";

import React from "react";
import { CERTIFICATIONS } from "@/lib/data";

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      aria-label="Certifications section"
      className="bg-white border-y border-[var(--line)] py-20 md:py-28"
    >
      <style>{`
        .cert-row {
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s ease;
        }
        .cert-row::before {
          content: "";
          position: absolute;
          inset: 0;
          background-color: var(--ink);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 0;
        }
        .cert-row:hover::before,
        .cert-row:focus-visible::before {
          transform: scaleX(1);
        }
        .cert-content {
          position: relative;
          z-index: 10;
          transition: color 0.35s ease;
        }
        .cert-row:hover .cert-text-main,
        .cert-row:focus-visible .cert-text-main {
          color: #ffffff;
        }
        .cert-row:hover .cert-text-sub,
        .cert-row:focus-visible .cert-text-sub {
          color: #a9a6a0;
        }
        .cert-arrow {
          transform: translateX(-12px);
          opacity: 0;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
        }
        .cert-row:hover .cert-arrow,
        .cert-row:focus-visible .cert-arrow {
          transform: translateX(0);
          opacity: 1;
        }
      `}</style>

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Sticky Heading & Count Line */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 rv">
            <div className="flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-wider text-[var(--mute)]">
              <span className="font-semibold text-[var(--ink)]">04</span>
              <span>/</span>
              <span>Accreditation</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--ink)] mb-4">
              Always{" "}
              <span className="font-serif italic font-normal text-[var(--mute)]">
                learning.
              </span>
            </h2>

            <p className="font-mono text-xs sm:text-sm text-[var(--mute)]">
              {String(CERTIFICATIONS.length).padStart(2, "0")} Verified Industry Certifications
            </p>
          </div>

          {/* Right: Numbered List with Ink-Flood Rows */}
          <div className="lg:col-span-7 divide-y divide-[var(--line)] border-y border-[var(--line)] rv">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                tabIndex={0}
                role="article"
                aria-label={`${cert.title} by ${cert.issuer}`}
                className="cert-row py-8 px-4 sm:px-6 cursor-pointer"
              >
                <div className="cert-content flex items-center justify-between gap-4">
                  {/* Left: Index & Details */}
                  <div className="flex items-baseline gap-6">
                    <span className="font-mono text-sm sm:text-base font-semibold text-[var(--mute)] cert-text-sub">
                      {cert.index}
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)] cert-text-main transition-colors">
                        {cert.title}
                      </h3>
                      <p className="font-mono text-xs text-[var(--mute)] cert-text-sub mt-1 tracking-wide">
                        ISSUER: {cert.issuer}
                      </p>
                    </div>
                  </div>

                  {/* Right: Sliding Arrow ↗ */}
                  <div className="cert-arrow font-mono text-xl text-white">
                    ↗
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
