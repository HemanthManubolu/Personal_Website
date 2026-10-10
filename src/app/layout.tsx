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

export const metadata: Metadata = {
  title: "Hemanth Manubolu — AI FullStack Developer",
  description:
    "Portfolio of Hemanth Manubolu. AI FullStack Developer specializing in AI-driven platforms, modern web architecture, and scalable cloud solutions.",
  metadataBase: new URL("https://hemanthmanubolu.dev"),
  openGraph: {
    title: "Hemanth Manubolu — AI FullStack Developer",
    description:
      "AI FullStack Developer specializing in AI-driven platforms, modern web architecture, and scalable cloud solutions.",
    url: "https://hemanthmanubolu.dev",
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
        <ScrollProvider>{children}</ScrollProvider>
      </body>
    </html>
  );
}
