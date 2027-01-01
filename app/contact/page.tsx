import type { Metadata } from "next";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { buildContactJsonLd, buildPageMetadata } from "@/lib/seo";
import { KurohiDocShell } from "@/components/s0/KurohiDocShell";
import { EmailCopyButton } from "@/components/s0/SiteHeader";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Engineering Availability",
  description:
    "Contact Aswin Vishal A (@aswin402) for Systems Engineering, Full-Stack TypeScript, AI Agent / MCP Tooling, Cloud, and Flutter Mobile Engineering roles or open-source collaboration.",
  path: "/contact",
  keywords: [
    "Contact Aswin Vishal A",
    "Hire Rust Systems Engineer",
    "Hire Full-Stack AI Engineer",
    "aswin402 contact",
  ],
});

const CONTACT_JSON_LD = JSON.stringify(buildContactJsonLd()).replace(
  /</g,
  "\\u003c"
);

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json">{CONTACT_JSON_LD}</script>
      <KurohiDocShell activePath="contact">
        <article className="space-y-10">
          <header className="space-y-4">
            <p className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-[0.18em] text-[var(--kurohi-blood)]">
              Direct Engineering Inquiries
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.94] text-[var(--kurohi-text)]">
              Contact Aswin Vishal A
            </h1>
            <p className="text-base sm:text-lg text-[var(--kurohi-text-muted)] max-w-2xl leading-relaxed">
              Available for full-time engineering roles, technical architecture
              collaborations, and open-source partnerships across Systems
              Engineering (Rust, Blood, C/C++), Full-Stack TypeScript (React 19,
              Next.js, Bun, Hono, FastAPI), AI Agent &amp; Model Context
              Protocol (MCP) infrastructure, Cloud/DevOps, and offline-first
              Flutter mobile development.
            </p>
          </header>

          <section
            aria-label="Direct contact channels"
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <div className="bg-[var(--kurohi-bg-elevated)] border border-[var(--kurohi-border)] p-6 space-y-2.5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--kurohi-blood)]">
                Email
              </h2>
              <p className="text-sm text-[var(--kurohi-text-muted)] leading-relaxed">
                Best channel for hiring conversations, role descriptions,
                architecture inquiries, and security reports. Typical response
                time is within 24 hours.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4 text-sm font-semibold">
                <EmailCopyButton className="about-link" />
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    PROFILE.email
                  )}`}
                  target="_blank" rel="noopener noreferrer"
                  className="text-[var(--kurohi-blood)] hover:underline"
                >
                  Open Gmail Compose ↗
                </a>
              </div>
            </div>

            <div className="bg-[var(--kurohi-bg-elevated)] border border-[var(--kurohi-border)] p-6 space-y-2.5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--kurohi-blood)]">
                Phone &amp; Location
              </h2>
              <p className="text-sm text-[var(--kurohi-text-muted)] leading-relaxed">
                Based in {PROFILE.location} (IST / UTC+5:30), collaborating
                remotely with distributed engineering teams worldwide across
                Americas, Europe, and APAC time zones.
              </p>
              <div className="pt-1 text-sm font-semibold">
                <a href={PROFILE.phoneHref} className="about-link">
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="bg-[var(--kurohi-bg-elevated)] border border-[var(--kurohi-border)] p-6 space-y-2.5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--kurohi-blood)]">
                GitHub &amp; Open Source
              </h2>
              <p className="text-sm text-[var(--kurohi-text-muted)] leading-relaxed">
                Browse 150+ public repositories and 4,200+ annual contributions
                including Zenko, zdoctor, Kakera, ZStudio, zpkg, bloodytools,
                Kurohi, ELARA, Zuno, and agent_wiki_rs.
              </p>
              <div className="pt-1 text-sm font-semibold">
                <a
                  href={PROFILE.github}
                  target="_blank" rel="noopener noreferrer"
                  className="about-link"
                >
                  github.com/aswin402 ↗
                </a>
              </div>
            </div>

            <div className="bg-[var(--kurohi-bg-elevated)] border border-[var(--kurohi-border)] p-6 space-y-2.5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--kurohi-blood)]">
                LinkedIn Profile
              </h2>
              <p className="text-sm text-[var(--kurohi-text-muted)] leading-relaxed">
                Connect directly for recruiter outreach, engineering manager
                introductions, and background verification.
              </p>
              <div className="pt-1 text-sm font-semibold">
                <a
                  href={PROFILE.linkedin}
                  target="_blank" rel="noopener noreferrer"
                  className="about-link"
                >
                  linkedin.com/in/aswin-vishal ↗
                </a>
              </div>
            </div>
          </section>

          <section
            aria-label="Interactive message form"
            className="bg-[var(--kurohi-bg-elevated)] border border-[var(--kurohi-border)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-xl">
              <h2 className="font-[family-name:var(--font-anton)] text-2xl sm:text-3xl uppercase leading-none text-[var(--kurohi-text)]">
                Send a Direct Message Online
              </h2>
              <p className="text-sm text-[var(--kurohi-text-muted)] leading-relaxed">
                Prefer sending a message directly from the browser? Use the
                interactive contact form on the About page — messages route
                straight to {PROFILE.email} with no account required.
              </p>
            </div>
            <Link
              href="/about/#contact"
              data-click-bounce=""
              className="shrink-0 inline-flex items-center justify-center px-6 py-3 bg-[var(--kurohi-blood)] text-[#faf5f5] text-xs font-semibold uppercase tracking-wider hover:bg-[var(--accent-hover-fill)] transition-colors"
            >
              Open Contact Form ↗
            </Link>
          </section>
        </article>
      </KurohiDocShell>
    </>
  );
}
