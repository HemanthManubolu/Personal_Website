import type { NextConfig } from "next";

// The Vercel project serves the static `out/` directory, so every build
// must emit a static export.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
