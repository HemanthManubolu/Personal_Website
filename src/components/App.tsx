"use client";

import React, { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { Certifications } from "@/components/sections/Certifications";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import type { LeetCodeStats } from "@/lib/leetcode";

export const App: React.FC<{ leetcode?: LeetCodeStats | null }> = ({ leetcode = null }) => {
  // Global RevealObserver: adds .is-in to .rv and .rv-mask once only
  useEffect(() => {
    const elements = document.querySelectorAll(".rv, .rv-mask");

    const revealElement = (el: Element) => {
      el.classList.add("is-in");
      observer.unobserve(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            revealElement(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "100px 0px 100px 0px"
      }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        el.classList.add("is-in");
      } else {
        observer.observe(el);
      }
    });

    const checkPassedElements = () => {
      elements.forEach((el) => {
        if (!el.classList.contains("is-in")) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight + 100) {
            revealElement(el);
          }
        }
      });
    };

    window.addEventListener("scroll", checkPassedElements, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkPassedElements);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Certifications />
        <Experience />
        <Achievements leetcode={leetcode} />
        <Contact />
      </main>
    </div>
  );
};
