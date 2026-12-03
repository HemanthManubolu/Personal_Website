import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ScrollProvider } from "@/lib/scroll";

const interTight = localFont({
  src: "../fonts/InterTight-Variable.woff2",
  variable: "--font-inter-tight",
  display: "swap"
});

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal"
    },
    {
      path: "../fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic"
    }
  ],
  variable: "--font-instrument-serif",
  display: "swap"
});

const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains-mono",
  display: "swap"
});

const SITE_URL = "https://hemanth-manubolu-portfolio.vercel.app";

// Schema.org Person data so search engines can link the profiles together
const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hemanth Manubolu",
  jobTitle: "AI FullStack Developer",
  url: SITE_URL,
  image: `${SITE_URL}/developer-photo.webp`,
  sameAs: [
    "https://github.com/HemanthManubolu",
    "https://www.linkedin.com/in/hemanth-manubolu/",
    "https://leetcode.com/u/Hemanth_2606/"
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "SRM University, Amaravathi"
  },
  knowsAbout: ["React.js", "Python", "FastAPI", "Flask", "Node.js", "PostgreSQL", "LangGraph", "Agentic AI"]
};

export const metadata: Metadata = {
  title: "Hemanth Manubolu — AI FullStack Developer",
  description:
    "Portfolio of Hemanth Manubolu. AI FullStack Developer specializing in AI-driven platforms, modern web architecture, and scalable cloud solutions.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Hemanth Manubolu — AI FullStack Developer",
    description:
      "AI FullStack Developer specializing in AI-driven platforms, modern web architecture, and scalable cloud solutions.",
    url: SITE_URL,
    siteName: "Hemanth Manubolu Portfolio",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Hemanth Manubolu — AI FullStack Developer"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Hemanth Manubolu — AI FullStack Developer",
    description: "AI FullStack Developer specializing in AI-driven platforms and modern web architecture.",
    images: ["/og.jpg"]
  },
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/favicon.ico"
  }
};

export const viewport: Viewport = {
  themeColor: "#f4f2ee",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-[#0d0d0d] selection:text-[#f4f2ee]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <ScrollProvider>{children}</ScrollProvider>
      </body>
    </html>
  );
}
