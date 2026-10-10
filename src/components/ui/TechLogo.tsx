import React from "react";

export type LogoKey =
  | "python"
  | "cplusplus"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwindcss"
  | "html5"
  | "css3"
  | "fastapi"
  | "flask"
  | "nodejs"
  | "express"
  | "aws"
  | "awss3"
  | "git"
  | "github"
  | "vercel"
  | "mongodb"
  | "postgresql"
  | "mysql"
  | "pandas"
  | "numpy"
  | "langchain"
  | "chromadb"
  | "leetcode"
  | "cloudinary"
  | "stripe"
  | "oracle"
  | "api"
  | "jwt"
  | "oop"
  | "dbms"
  | "os"
  | "design"
  | "sql"
  | "ai"
  | "rag"
  | "genai"
  | "agentic"
  | "grad";

export const BRAND_KEYS: Set<string> = new Set([
  "python",
  "cplusplus",
  "javascript",
  "typescript",
  "react",
  "nextjs",
  "tailwindcss",
  "html5",
  "css3",
  "fastapi",
  "flask",
  "nodejs",
  "express",
  "aws",
  "awss3",
  "git",
  "github",
  "vercel",
  "mongodb",
  "postgresql",
  "mysql",
  "pandas",
  "numpy",
  "langchain",
  "chromadb",
  "leetcode",
  "cloudinary",
  "stripe",
  "oracle"
]);

export function isBrand(key: string): boolean {
  return BRAND_KEYS.has(key.toLowerCase());
}

export interface TechLogoProps {
  name: string;
  className?: string;
  size?: number;
}

export const TechLogo: React.FC<TechLogoProps> = ({ name, className = "", size = 24 }) => {
  const key = name.toLowerCase();

  switch (key) {
    // --- BRAND LOGOS (Official Brand Colors) ---
    case "python":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#3776AB" d="M63.7 3.5c-28.5 0-26.7 12.3-26.7 12.3l.03 12.8h27.2v3.8H26.3c-15.6 0-23 9.4-23 23.3 0 13.9 6.4 23.7 22.8 23.7h7.2v-11.2c0-12.8 11-12.8 11-12.8h26.4c10.8 0 11.2-10.4 11.2-10.4V14.6c0-11.1-18.2-11.1-18.2-11.1zm-14.7 7.7a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4z" />
          <path fill="#FFD438" d="M64.3 124.5c28.5 0 26.7-12.3 26.7-12.3l-.03-12.8H63.8v-3.8h37.9c15.6 0 23-9.4 23-23.3 0-13.9-6.4-23.7-22.8-23.7h-7.2v11.2c0 12.8-11 12.8-11 12.8H54.3c-10.8 0-11.2 10.4-11.2 10.4v21.5c0 11.1 18.2 11.1 18.2 11.1zm14.7-7.7a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4z" />
        </svg>
      );

    case "cplusplus":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#00599C" d="M117.7 44.5L67.6 15.6a7.2 7.2 0 0 0-7.2 0L10.3 44.5a7.2 7.2 0 0 0-3.6 6.2v57.7a7.2 7.2 0 0 0 3.6 6.2l50.1 28.9a7.2 7.2 0 0 0 7.2 0l50.1-28.9a7.2 7.2 0 0 0 3.6-6.2V50.7a7.2 7.2 0 0 0-3.6-6.2z" />
          <path fill="#FFFFFF" d="M64 36c-15.5 0-28 12.5-28 28s12.5 28 28 28c11.6 0 21.6-7 25.8-17.1l-11.9-4.8c-2.3 5.4-7.7 9.1-13.9 9.1-8.4 0-15.2-6.8-15.2-15.2S55.6 48.8 64 48.8c6.2 0 11.6 3.7 13.9 9.1l11.9-4.8C85.6 43 75.6 36 64 36z" />
          <path fill="#004482" d="M92 60h4v-4h4v4h4v4h-4v4h-4v-4h-4zm16 0h4v-4h4v4h4v4h-4v4h-4v-4h-4z" />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#F7DF1E" d="M0 0h128v128H0z" />
          <path fill="#000000" d="M67.3 100c3.5 6 8.5 9.8 17.5 9.8 7.3 0 12-3.7 12-8.8 0-6.1-4.8-8.3-13-11.8l-4.5-1.9c-12.8-5.5-21.3-12.4-21.3-27.1 0-13.4 10.3-23.7 26.5-23.7 11.5 0 19.8 4.2 25.4 14.3l-10.7 6.8c-2.9-5.1-6-7.1-14.7-7.1-6 0-10.2 3.6-10.2 8 0 5.5 4.1 7.6 11.7 10.9l4.5 1.9c15.2 6.5 22.9 13.2 22.9 28.2 0 16.1-12.6 25-28.7 25-16.2 0-25.3-7.8-29.6-17.7zm-40.4 1.4l11.4-7c3.2 5.5 6.4 9.4 13.1 9.4 6.7 0 10.9-2.7 10.9-13.3V48h13.7v42.4c0 18.2-10.7 26.1-25.8 26.1-11.3 0-19.1-5.6-23.3-15.1z" />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#3178C6" d="M0 0h128v128H0z" />
          <path fill="#FFFFFF" d="M57.6 57.8H41.5V107H28.8V57.8H12.7V48h44.9v9.8zm14.3 35.8c3.2 4.6 7.6 7.6 15.6 7.6 6.5 0 10.7-3.2 10.7-7.6 0-5.3-4.3-7.2-11.6-10.3l-4-1.7c-11.4-4.8-19-10.8-19-23.6 0-11.7 9.2-20.7 23.6-20.7 10.3 0 17.7 3.7 22.7 12.5l-9.6 5.9c-2.6-4.5-5.4-6.2-13.1-6.2-5.4 0-9.1 3.1-9.1 7 0 4.8 3.7 6.6 10.4 9.5l4 1.7c13.6 5.7 20.4 11.5 20.4 24.6 0 14-11.2 21.7-25.6 21.7-14.5 0-22.6-6.8-26.4-15.5l11-5.3z" />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" width={size} height={size} className={className}>
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <circle cx="64" cy="64" r="64" fill="#000000" />
          <path fill="url(#next_grad)" d="M85.5 96.5L46.3 46H36v36h8V56.7l35.8 46.2c1.9-1.9 3.8-3.9 5.7-6.4z" />
          <path fill="#FFFFFF" d="M83 46h8v36h-8z" />
          <defs>
            <linearGradient id="next_grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "tailwindcss":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#06B6D4" d="M32 48c5.3-21.3 18.7-26.7 40-16-10.7 8-16 16-16 24 10.7-2.7 21.3 2.7 26.7 13.3 5.3 10.7 0 21.3-16 32-16 10.7-32 5.3-37.3-10.7 10.7-5.3 16-13.3 16-24-8 0-13.3-8-13.4-18.6zm32 32c5.3-21.3 18.7-26.7 40-16-10.7 8-16 16-16 24 10.7-2.7 21.3 2.7 26.7 13.3 5.3 10.7 0 21.3-16 32-16 10.7-32 5.3-37.3-10.7 10.7-5.3 16-13.3 16-24-8 0-13.3-8-13.4-18.6z" />
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#E34F26" d="M19.2 11.2l9.1 102.4L64 125l35.7-11.4 9.1-102.4H19.2z" />
          <path fill="#EF652A" d="M64 116.3l27.9-8.9 7.6-86.2H64v95.1z" />
          <path fill="#ECECEC" d="M64 47.7H47.4l-1.2-13.5H64V21.4H31.8l3.6 40.5H64V47.7zm0 37.9l-.2.1-13.8-3.7-.9-10h-13l1.8 19.8L64 97.4v-11.8z" />
          <path fill="#FFFFFF" d="M64 47.7h16.6l-1.6 17.8-15 4.1v12.2l27-7.4 3.7-40.2H64V47.7zm0-26.3v12.8h30.8l1.1-12.8H64z" />
        </svg>
      );

    case "css3":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#1572B6" d="M19.2 11.2l9.1 102.4L64 125l35.7-11.4 9.1-102.4H19.2z" />
          <path fill="#33A9DC" d="M64 116.3l27.9-8.9 7.6-86.2H64v95.1z" />
          <path fill="#ECECEC" d="M64 47.7H47.4l-1.2-13.5H64V21.4H31.8l3.6 40.5H64V47.7zm0 37.9l-.2.1-13.8-3.7-.9-10h-13l1.8 19.8L64 97.4v-11.8z" />
          <path fill="#FFFFFF" d="M64 47.7h16.6l-1.6 17.8-15 4.1v12.2l27-7.4 3.7-40.2H64V47.7zm0-26.3v12.8h30.8l1.1-12.8H64z" />
        </svg>
      );

    case "fastapi":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <circle cx="64" cy="64" r="60" fill="#009688" />
          <path fill="#FFFFFF" d="M68 24L38 72h22L46 104l44-52H66l14-28z" />
        </svg>
      );

    case "flask":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#000000" d="M72 16h-4v28l28 48c4 7 1 16-6 20-2 1-5 2-8 2H46c-8 0-14-6-14-14 0-3 1-6 3-8l27-48V16h-4c-2 0-4-2-4-4s2-4 4-4h22c2 0 4 2 4 4s-2 4-4 4zm-16 36l-24 42c-2 4-1 8 3 10 1 1 3 1 5 1h56c4 0 7-3 7-7 0-1 0-3-1-4L78 52H56z" />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#5FA04E" d="M64 8l54.8 31.6v63.2L64 124.4 9.2 102.8V39.6L64 8z" />
          <path fill="#333333" d="M64 24.3l40.8 23.6v47.2L64 118.7 23.2 95.1V47.9L64 24.3z" />
          <path fill="#FFFFFF" d="M64 42c-12 0-21.6 9.6-21.6 21.6 0 8.4 4.8 15.6 12 19.2l4.8-8.4c-4.8-2.4-7.2-6-7.2-10.8 0-6.6 5.4-12 12-12s12 5.4 12 12c0 4.8-2.4 8.4-7.2 10.8l4.8 8.4c7.2-3.6 12-10.8 12-19.2C85.6 51.6 76 42 64 42z" />
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <rect width="128" height="128" rx="20" fill="#000000" />
          <text x="64" y="74" fill="#FFFFFF" fontSize="34" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">ex</text>
        </svg>
      );

    case "aws":
    case "awss3":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#FF9900" d="M64 12c-28.7 0-52 23.3-52 52s23.3 52 52 52 52-23.3 52-52-23.3-52-52-52zm0 94c-23.2 0-42-18.8-42-42s18.8-42 42-42 42 18.8 42 42-18.8 42-42 42z" />
          <path fill="#232F3E" d="M34 68c15 12 36 12 56 0 2-1 4 1 3 3-17 14-41 14-59 0-2-1 0-3 2-3z" />
          <path fill="#FF9900" d="M89 67c1 3 4 8 8 10-1 1-6 2-9 1-2-1-2-5-1-8l2-3z" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#F05032" d="M125.4 56.6L71.4 2.6a10.5 10.5 0 0 0-14.8 0L38.4 20.8l18.7 18.7a12.5 12.5 0 0 1 15.8 15.8l18 18a12.5 12.5 0 1 1-7.4 7.4L56.7 63.8v25.2a12.5 12.5 0 1 1-10.4 0V62.4a12.5 12.5 0 0 1-6.7-16.4L20.8 27.2 2.6 45.4a10.5 10.5 0 0 0 0 14.8l54 54a10.5 10.5 0 0 0 14.8 0l54-54a10.5 10.5 0 0 0 0-14.8z" />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#181717" d="M64 5.3C28.7 5.3 0 34 0 69.3c0 28.3 18.3 52.3 43.8 60.8 3.2.6 4.4-1.4 4.4-3.1v-12c-17.8 3.9-21.6-7.6-21.6-7.6-2.9-7.4-7.1-9.4-7.1-9.4-5.8-4 .4-3.9.4-3.9 6.4.5 9.8 6.6 9.8 6.6 5.7 9.8 15 7 18.6 5.3.6-4.1 2.2-7 4-8.6-14.2-1.6-29.2-7.1-29.2-31.6 0-7 2.5-12.7 6.6-17.2-.7-1.6-2.9-8.1.6-17 0 0 5.4-1.7 17.6 6.6 5.1-1.4 10.6-2.1 16-2.1s10.9.7 16 2.1c12.2-8.3 17.6-6.6 17.6-6.6 3.5 8.9 1.3 15.4.6 17 4.1 4.5 6.6 10.2 6.6 17.2 0 24.6-15 30-29.3 31.6 2.3 2 4.3 5.9 4.3 11.9v17.7c0 1.7 1.2 3.7 4.4 3.1 25.4-8.5 43.7-32.5 43.7-60.8C128 34 99.3 5.3 64 5.3z" />
        </svg>
      );

    case "vercel":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <polygon points="64,16 120,112 8,112" fill="#000000" />
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#47A248" d="M63.8 3.5c-1.2 1.4-15 15.6-21.4 33.2C34.6 58.6 37 77.2 47 93.3c7.5 12.1 14.5 19.8 16.4 28.5.5-2.8 1.4-5.6 2.7-8.2 10.5-21.2 18.2-36.6 18.2-56.1 0-21.3-9.5-40.2-20.5-54z" />
          <path fill="#499D4A" d="M63.8 3.5c-.3 0-.6.1-.8.3v119.5c.3-.6.6-1.3.8-2 1.9-8.7 8.9-16.4 16.4-28.5 10-16.1 12.4-34.7 4.6-56.6C78.4 19.1 65 4.9 63.8 3.5z" />
          <path fill="#FFFFFF" d="M63.8 77.3c-.3 1.9-.6 3.8-.9 5.7-.3-1.9-.6-3.8-.9-5.7.3-3.6 1-7.2 1.8-10.7.8 3.5 1.5 7.1 1.8 10.7z" />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <circle cx="64" cy="64" r="58" fill="#4169E1" />
          <path fill="#FFFFFF" d="M64 22c-20 0-36 16-36 36 0 14 8 26 20 32v16h8V94h16v12h8V88c12-6 20-18 20-32 0-20-16-36-36-36zm-14 36c0-7.7 6.3-14 14-14s14 6.3 14 14-6.3 14-14 14-14-6.3-14-14z" />
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#4479A1" d="M64 12c-28.7 0-52 23.3-52 52s23.3 52 52 52 52-23.3 52-52-23.3-52-52-52zm22 62c-4 12-16 18-28 18-10 0-19-5-24-13l8-5c3 5 8 8 16 8 8 0 15-4 18-12H44v-9h48v6l-6 7z" />
        </svg>
      );

    case "pandas":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <rect x="20" y="24" width="20" height="80" rx="6" fill="#150458" />
          <rect x="54" y="16" width="20" height="96" rx="6" fill="#FF4A00" />
          <rect x="88" y="32" width="20" height="72" rx="6" fill="#E70488" />
        </svg>
      );

    case "numpy":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <polygon points="64,16 112,44 112,96 64,124 16,96 16,44" fill="#013243" />
          <polygon points="64,24 104,48 104,92 64,116 24,92 24,48" fill="#4DABCF" />
          <polygon points="64,36 92,54 92,86 64,104 36,86 36,54" fill="#013243" />
        </svg>
      );

    case "langchain":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <circle cx="64" cy="64" r="56" fill="#1C3C3C" />
          <circle cx="48" cy="64" r="14" fill="#FFFFFF" />
          <circle cx="80" cy="64" r="14" fill="#2ECC71" />
          <rect x="48" y="58" width="32" height="12" fill="#2ECC71" />
        </svg>
      );

    case "chromadb":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <circle cx="64" cy="64" r="56" fill="#FF4F00" />
          <circle cx="64" cy="64" r="34" fill="#FFFFFF" />
          <circle cx="64" cy="64" r="18" fill="#FF4F00" />
        </svg>
      );

    case "leetcode":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#FFA116" d="M78.6 30.4l-31 31.4a8.2 8.2 0 0 0 0 11.6l31 31.4a8.2 8.2 0 0 0 11.6-11.6L65 67.6l25.2-25.6a8.2 8.2 0 0 0-11.6-11.6z" />
          <path fill="#282828" d="M38.2 64a8.2 8.2 0 0 0 8.2-8.2V32.4a8.2 8.2 0 1 0-16.4 0v23.4a8.2 8.2 0 0 0 8.2 8.2z" />
        </svg>
      );

    case "cloudinary":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <circle cx="64" cy="64" r="56" fill="#3448C5" />
          <path fill="#FFFFFF" d="M84 76H46c-7.7 0-14-6.3-14-14 0-6.8 4.9-12.4 11.4-13.7C45.2 39.5 53.7 32 64 32c11.9 0 21.6 9.3 22.4 21.1 6.5.9 11.6 6.5 11.6 13.3 0 7.7-6.3 14-14 14z" />
        </svg>
      );

    case "stripe":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <rect width="128" height="128" rx="20" fill="#635BFF" />
          <path fill="#FFFFFF" d="M57.6 57.8H41.5V107H28.8V57.8H12.7V48h44.9v9.8zm14.3 35.8c3.2 4.6 7.6 7.6 15.6 7.6 6.5 0 10.7-3.2 10.7-7.6 0-5.3-4.3-7.2-11.6-10.3l-4-1.7c-11.4-4.8-19-10.8-19-23.6 0-11.7 9.2-20.7 23.6-20.7 10.3 0 17.7 3.7 22.7 12.5l-9.6 5.9c-2.6-4.5-5.4-6.2-13.1-6.2-5.4 0-9.1 3.1-9.1 7 0 4.8 3.7 6.6 10.4 9.5l4 1.7c13.6 5.7 20.4 11.5 20.4 24.6 0 14-11.2 21.7-25.6 21.7-14.5 0-22.6-6.8-26.4-15.5l11-5.3z" />
        </svg>
      );

    case "oracle":
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#F80000" d="M41.7 36h44.6c15.8 0 28.7 12.5 28.7 28s-12.9 28-28.7 28H41.7C25.9 92 13 79.5 13 64s12.9-28 28.7-28zm43.3 43.6c8.5 0 15.4-6.9 15.4-15.6s-6.9-15.6-15.4-15.6H43c-8.5 0-15.4 6.9-15.4 15.6S34.5 79.6 43 79.6h42z" />
        </svg>
      );

    // --- CONCEPTS (Clean, Thin Monochrome Line Icons) ---
    case "api":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M6 12h2m4-3v6m6-4l-3 4m0-4l3 4" />
        </svg>
      );

    case "jwt":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="3" y="11" width="18" height="10" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          <circle cx="12" cy="16" r="1" />
        </svg>
      );

    case "oop":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <path d="M10 6.5h4M6.5 10v4M17.5 10v4M10 17.5h4" />
        </svg>
      );

    case "dbms":
    case "sql":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );

    case "os":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );

    case "design":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );

    case "ai":
    case "llms":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
          <circle cx="12" cy="12" r="5" />
          <path d="M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
        </svg>
      );

    case "rag":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <line x1="10" y1="7" x2="16" y2="7" />
          <line x1="10" y1="11" x2="14" y2="11" />
        </svg>
      );

    case "genai":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M12 3l1.912 5.885a1 1 0 0 0 .951.691H21l-4.956 3.6a1 1 0 0 0-.364 1.118L17.5 20.5l-5.044-3.662a1 1 0 0 0-1.176 0L6.236 20.5l1.82-6.206a1 1 0 0 0-.364-1.118L2.736 9.576h6.137a1 1 0 0 0 .951-.691L12 3z" />
        </svg>
      );

    case "agentic":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );

    case "grad":
    case "srm":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M9 9h6v6H9z" />
        </svg>
      );
  }
};
