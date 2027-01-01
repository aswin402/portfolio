import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";
import { OfflineGuardian } from "@/components/s0/OfflineGuardian";
import { Toaster } from "@/components/ui/toast";

const funtastic = localFont({
  src: "../public/fonts/Funtastic-Regular.woff2",
  variable: "--font-titles",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aswin Vishal A — Systems, Full-Stack & AI Software Engineer",
  description:
    "Portfolio of Aswin Vishal A — Systems, Full-Stack & AI Software Engineer building zero-dependency Rust & Blood engines, React 19 / Next.js / Hono / FastAPI services, Flutter apps, and MCP tooling.",
};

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
        <link rel="preload" as="image" href="/kurohi/aswin-logo-light.webp" />
        {/* Direct Google Fonts stylesheet registers exact family names for both CSS and WebGL Canvas 2D baking */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;0,800;0,900;1,600;1,700;1,800&family=Poppins:wght@400;500;600&display=swap"
        />
      </head>
      <body className="min-h-screen selection:bg-[var(--kurohi-blood)] selection:text-[#faf5f5]">
        {children}
        <OfflineGuardian />
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
