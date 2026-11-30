import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";

const funtastic = localFont({
  src: "../public/fonts/Funtastic-Regular.woff2",
  variable: "--font-titles",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aswin Vishal A — Software Developer (Web & Mobile)",
  description:
    "Portfolio of Aswin Vishal A — Software Developer specializing in MERN, PERN, Next.js, TypeScript, Hono, Bun, Prisma, PostgreSQL, and Flutter web & mobile apps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="black"
      suppressHydrationWarning
      className={cn("antialiased", funtastic.variable)}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/characters/aswin-front.svg"
          fetchPriority="high"
        />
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
      <body className="min-h-screen selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  );
}
