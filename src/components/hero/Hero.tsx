"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { useScroll } from "@/lib/scroll";

export const Hero: React.FC = () => {
  const { scrollTo } = useScroll();
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // 1. Initial attempt: try unmuted
    video.muted = false;
    video
      .play()
      .then(() => {
        setIsMuted(false);
        setAutoplayBlocked(false);
      })
      .catch(() => {
        // Autoplay with audio was blocked: fallback to muted playback
        video.muted = true;
        setIsMuted(true);
        setAutoplayBlocked(true);
        video.play().catch(() => {});
      });

    // 2. Unlock sound on user's first pointerdown, keydown, or touchend
    const handleUserInteraction = () => {
      if (video) {
        video.muted = false;
        setIsMuted(false);
        setAutoplayBlocked(false);
        video.play().catch(() => {});
      }
      removeInteractionListeners();
    };

    const removeInteractionListeners = () => {
      window.removeEventListener("pointerdown", handleUserInteraction);
      window.removeEventListener("keydown", handleUserInteraction);
      window.removeEventListener("touchend", handleUserInteraction);
    };

    window.addEventListener("pointerdown", handleUserInteraction, { once: true });
    window.addEventListener("keydown", handleUserInteraction, { once: true });
    window.addEventListener("touchend", handleUserInteraction, { once: true });

    // 3. Pause video when less than 35% of the hero is visible, resume when back
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.intersectionRatio < 0.35) {
          video.pause();
        } else {
          video.play().catch(() => {});
        }
      },
      {
        threshold: [0, 0.35, 1.0]
      }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      removeInteractionListeners();
      observer.disconnect();
    };
  }, []);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.muted) {
      video.muted = false;
      setIsMuted(false);
      setAutoplayBlocked(false);
      video.play().catch(() => {});
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Hero Introduction"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden pt-24 pb-8"
    >
      <style>{`
        .ghost-text {
          -webkit-text-stroke: 3px rgba(13, 13, 13, 0.22);
          color: rgba(13, 13, 13, 0.05);
          font-family: var(--font-inter-tight), sans-serif;
          font-weight: 900;
          letter-spacing: -0.04em;
          text-transform: uppercase;
          line-height: 0.85;
          user-select: none;
          pointer-events: none;
        }
        @media (max-width: 640px) {
          .ghost-text {
            -webkit-text-stroke: 2px rgba(13, 13, 13, 0.18);
            color: rgba(13, 13, 13, 0.04);
          }
        }
      `}</style>

      {/* Giant outlined ghost word behind person */}
      <div
        className="absolute inset-x-0 top-[10svh] md:top-[12svh] flex items-center justify-center z-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span className="ghost-text text-[18vw] sm:text-[19vw] md:text-[20vw] leading-none text-center">
          {PROFILE.firstName}
        </span>
      </div>

      {/* Video in the center: grounded and scaled so it doesn't hide HEMANTH */}
      <div className="relative z-10 flex-1 flex items-end justify-center pointer-events-none pb-0 md:pb-2">
        <div className="relative h-[52svh] sm:h-[58svh] md:h-[min(68svh,700px)] aspect-[768/960] max-w-full">
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="auto"
            aria-label={`${PROFILE.name} video introduction`}
            className="w-full h-full object-contain pointer-events-auto"
          >
            <source src="/hero/hero.webm" type="video/webm" />
            <source src="/hero/hero.mp4" type="video/mp4" />
          </video>

          {/* Sound Control Button: 46px round solid ink button */}
          <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-30 pointer-events-auto">
            <div className="relative flex items-center justify-center">
              {autoplayBlocked && (
                <span
                  className="absolute inset-0 rounded-full animate-ping bg-[var(--ink)] opacity-20 pointer-events-none"
                  aria-hidden="true"
                />
              )}
              <button
                onClick={toggleSound}
                aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
                className="w-[46px] h-[46px] rounded-full bg-[var(--ink)] text-white flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
              >
                {isMuted ? (
                  /* Play Triangle ▶ */
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <polygon points="7,4 20,12 7,20" />
                  </svg>
                ) : (
                  /* Pause Bars ❚❚ */
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="5" y="4" width="4" height="16" rx="1" />
                    <rect x="15" y="4" width="4" height="16" rx="1" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Header & CTAs at bottom */}
      <div className="relative z-20 container-custom mt-auto pt-4 pb-2">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-t border-[var(--line)] pt-6">
          {/* Role Heading */}
          <div>
            <p className="font-mono text-xs text-[var(--mute)] uppercase tracking-wider mb-2">
              Portfolio / 2026
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.045em] leading-tight text-[var(--ink)]">
              AI FullStack{" "}
              <span className="font-serif italic font-normal text-[var(--mute)]">
                Developer.
              </span>
            </h1>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => scrollTo("#work", { offset: -40 })}
              className="btn-primary"
            >
              Explore work
            </button>
            <button
              onClick={() => scrollTo("#contact", { offset: -40 })}
              className="btn-secondary"
            >
              Let&apos;s talk
            </button>
            <a
              href="/resume.pdf"
              download="Hemanth_Manubolu_Resume.pdf"
              className="btn-secondary group flex items-center gap-2"
              aria-label="Download Résumé PDF"
            >
              <span>Résumé</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
