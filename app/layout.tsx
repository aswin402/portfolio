import type { Metadata, Viewport } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";
import { CASE_STUDIES, LAB_CASE_STUDIES, PROFILE } from "@/data/portfolio";
import { buildGlobalJsonLd, OG_IMAGE_URL, SITE_URL } from "@/lib/seo";
import { OfflineGuardian } from "@/components/s0/OfflineGuardian";
import { Toaster } from "@/components/ui/toast";

const funtastic = localFont({
  src: "../public/fonts/Funtastic-Regular.woff2",
  variable: "--font-titles",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c090a" },
    { media: "(prefers-color-scheme: light)", color: "#f5efea" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aswin Vishal A — Systems, Full-Stack & AI Software Engineer",
    template: "%s | Aswin Vishal A",
  },
  description:
    "Portfolio of Aswin Vishal A (@aswin402) — Systems, Full-Stack & AI Software Engineer building zero-dependency Rust & Blood engines, React 19 / Next.js / Hono / FastAPI services, Flutter apps, and MCP agent tooling.",
  applicationName: "Aswin Vishal A Portfolio",
  authors: [{ name: PROFILE.fullName, url: `${SITE_URL}/` }],
  creator: PROFILE.fullName,
  publisher: PROFILE.fullName,
  keywords: [
    "Aswin Vishal",
    "Aswin Vishal A",
    "aswin402",
    "Systems Engineer",
    "Full-Stack Engineer",
    "AI Software Engineer",
    "Rust Engineer",
    "Blood Programming Language",
    "Model Context Protocol",
    "MCP Developer",
    "Next.js Portfolio",
    "Flutter Developer",
    "Zenko Autonomous Agent",
    "zdoctor",
    "Kakera",
    "ZStudio",
    "zpkg",
    "Kurohi Theme",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "Aswin Vishal A — Portfolio",
    title: "Aswin Vishal A — Systems, Full-Stack & AI Software Engineer",
    description:
      "150+ public repositories & 4,200+ annual contributions spanning Rust & Blood native engines, React 19 / Next.js / FastAPI / Flutter apps, and autonomous MCP AI tooling.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Aswin Vishal A — Systems, Full-Stack & AI Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aswin Vishal A — Systems, Full-Stack & AI Software Engineer",
    description:
      "Systems, Full-Stack & AI Software Engineer building zero-dependency Rust & Blood engines, Next.js / Flutter apps, and MCP tooling.",
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

const GLOBAL_JSON_LD = JSON.stringify(buildGlobalJsonLd()).replace(
  /</g,
  "\\u003c"
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={cn("dark antialiased", funtastic.variable)}
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/kurohi/theme-init.js" />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs Context Summary"
          href="/llms.txt"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs Full Engineering Profile"
          href="/llms-full.txt"
        />
        <link
          rel="preload"
          as="image"
          href="/characters/seq/aswin-000.webp"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/kurohi/aswin-logo-dark.webp"
          fetchPriority="high"
        />
        {/* Direct Google Fonts stylesheet trimmed to active weights for CSS & WebGL Canvas 2D */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@500;700&family=Montserrat:wght@400;500;600;700;800;900&family=Playfair+Display:wght@700;800&family=Poppins:wght@500;600&display=swap"
        />
        <script type="application/ld+json">{GLOBAL_JSON_LD}</script>
      </head>
      <body className="min-h-screen selection:bg-[var(--kurohi-blood)] selection:text-[#faf5f5]">
        {children}
        {/* Crawlable static directory for non-JS search & AI crawlers (OAI-SearchBot, GPTBot, Googlebot) */}
        <noscript>
          <nav aria-label="Portfolio directory">
            <h2>{PROFILE.fullName} — {PROFILE.roleLine}</h2>
            <p>{PROFILE.bioLead} {PROFILE.bioFull}</p>
            <ul>
              <li><Link href="/">Home &amp; Selected Work</Link></li>
              <li><Link href="/lab/">Open Systems &amp; Lab</Link></li>
              <li><Link href="/about/">About, Experience &amp; Contact</Link></li>
              <li><Link href="/contact/">Contact &amp; Engineering Availability</Link></li>
              <li><Link href="/privacy/">Privacy Policy</Link></li>
              {CASE_STUDIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/design/${c.slug}/`}>{c.title} — {c.summary}</Link>
                </li>
              ))}
              {LAB_CASE_STUDIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/lab/${c.slug}/`}>{c.title} — {c.summary}</Link>
                </li>
              ))}
              <li><a href="/llms.txt">LLMs Index (llms.txt)</a></li>
            </ul>
          </nav>
        </noscript>
        <OfflineGuardian />
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
