import React from "react";

export interface SectionHeadingProps {
  index: string;
  tag: string;
  title: string;
  italicWord: string;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  tag,
  title,
  italicWord,
  className = ""
}) => {
  return (
    <div className={`mb-12 md:mb-16 rv ${className}`}>
      {/* Mono Section Tag: 03 — Selected work */}
      <div className="flex items-center gap-2 mb-4 font-mono text-xs md:text-sm tracking-wider uppercase text-[var(--mute)]">
        <span className="font-semibold text-[var(--ink)]">{index}</span>
        <span className="text-[var(--line)]">/</span>
        <span>{tag}</span>
      </div>

      {/* Main Section Heading: Bold Inter Tight + One Instrument Serif Italic Word */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.045em] leading-[1.05] text-[var(--ink)]">
        {title}{" "}
        <span className="font-serif italic font-normal text-[var(--mute)]">
          {italicWord}
        </span>
      </h2>
    </div>
  );
};
