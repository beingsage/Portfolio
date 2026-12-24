import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, DM_Serif_Display, Anton, Caveat, Cinzel_Decorative } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { getPortfolioContent } from "@/lib/portfolio-content";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-cinzel-decorative",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { personal, skills, projects, media, copy } = await getPortfolioContent();
  const title = `${personal.name} | ${personal.role}`;
  const keywords = [...new Set([
    personal.name,
    personal.role,
    ...skills.map((skill) => skill.name),
    ...projects.map((project) => project.title),
    "Portfolio",
  ])];
  return {
    metadataBase: new URL(SITE_URL || "http://localhost:3000"),
    title: { default: title, template: `%s | ${personal.name}` },
    description: copy.siteDescription,
    category: "technology",
    ...(SITE_URL ? { alternates: { canonical: "/" } } : {}),
    icons: {
      icon: [
        { url: "/favicon.ico?v=2", sizes: "any" },
        { url: "/favicon.svg?v=2", type: "image/svg+xml" },
        { url: "/favicons/favicon-32x32.png?v=2", type: "image/png", sizes: "32x32" },
        { url: "/favicons/favicon-16x16.png?v=2", type: "image/png", sizes: "16x16" },
      ],
      shortcut: "/favicon.ico?v=2",
      apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/site.webmanifest",
    keywords,
    authors: [{ name: personal.name, ...(SITE_URL ? { url: SITE_URL } : {}) }],
    creator: personal.name,
    publisher: personal.name,
    openGraph: {
      type: "profile",
      firstName: personal.name.split(" ")[0],
      lastName: personal.name.split(" ").slice(1).join(" "),
      ...(SITE_URL ? { url: SITE_URL } : {}),
      siteName: title,
      title,
      description: copy.siteDescription,
      locale: "en_IN",
      images: [media.profileImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: copy.siteDescription,
      images: [media.profileImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" data-palette="rose" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} ${dmSerif.variable} ${anton.variable} ${caveat.variable} ${cinzelDecorative.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (() => {
            let theme = 'dark';
            document.documentElement.dataset.palette = 'rose';
            try {
              const saved = localStorage.getItem('portfolio-theme-v2');
              if (saved === 'dark' || saved === 'light') theme = saved;
            } catch {}
            document.documentElement.dataset.theme = theme;
            try {
              const palette = localStorage.getItem('portfolio-palette-v2');
              if (palette === 'sage' || palette === 'ocean' || palette === 'rose' || palette === 'amber') {
                document.documentElement.dataset.palette = palette;
              } else {
                document.documentElement.dataset.palette = 'rose';
              }
            } catch {}
          })();
        ` }} />
      </head>
      <body className={`${geist.className} noise-bg`}>
        <MotionConfig reducedMotion="user">
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
