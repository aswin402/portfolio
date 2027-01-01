import type { Metadata } from "next";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { buildPageMetadata, buildPrivacyJsonLd } from "@/lib/seo";
import { KurohiDocShell } from "@/components/s0/KurohiDocShell";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for aswin402.github.io — static portfolio hosted on GitHub Pages with zero ad-tracking cookies, local-only theme preference storage, and transparent contact message handling.",
  path: "/privacy",
});

const PRIVACY_JSON_LD = JSON.stringify(buildPrivacyJsonLd()).replace(
  /</g,
  "\\u003c"
);

export default function PrivacyPage() {
  return (
    <>
      <script type="application/ld+json">{PRIVACY_JSON_LD}</script>
      <KurohiDocShell activePath="privacy">
        <article className="space-y-8">
          <header className="space-y-4">
            <p className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-[0.18em] text-[var(--kurohi-blood)]">
              Transparency &amp; Data Handling
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.94] text-[var(--kurohi-text)]">
              Privacy Policy
            </h1>
            <p className="text-base text-[var(--kurohi-text-muted)] max-w-2xl leading-relaxed">
              This Privacy Policy explains how{" "}
              <strong className="text-[var(--kurohi-text)]">
                aswin402.github.io
              </strong>{" "}
              (the personal engineering portfolio of {PROFILE.fullName}) handles
              visitor information. This site is designed to be static, fast, and
              privacy-first.
            </p>
          </header>

          <section className="space-y-6 text-sm sm:text-base text-[var(--kurohi-text-muted)] leading-relaxed max-w-3xl">
            <div className="bg-[var(--kurohi-bg-elevated)] border border-[var(--kurohi-border)] p-6 space-y-2">
              <h2 className="text-base font-bold text-[var(--kurohi-text)]">
                1. No Advertising Cookies or Behavioral Tracking
              </h2>
              <p>
                This website does not set advertising cookies, third-party
                behavioral trackers, cross-site fingerprinting scripts, or
                analytics pixels. You can read every case study, explore the
                interactive 3D showcase, and inspect projects without any user
                account or consent-wall tracking.
              </p>
            </div>

            <div className="bg-[var(--kurohi-bg-elevated)] border border-[var(--kurohi-border)] p-6 space-y-2">
              <h2 className="text-base font-bold text-[var(--kurohi-text)]">
                2. Local Browser Storage (Theme &amp; Game High Score)
              </h2>
              <p>
                The site stores only minimal client-side preferences in your
                browser&apos;s <code>localStorage</code>: your selected visual
                theme (<code>kurohi-portfolio-theme</code> — Dark Obsidian or
                Light Washi) and, if you play the optional offline Tancho Flight
                mini-game, your local high score. This data never leaves your
                device and can be cleared at any time in your browser settings.
              </p>
            </div>

            <div className="bg-[var(--kurohi-bg-elevated)] border border-[var(--kurohi-border)] p-6 space-y-2">
              <h2 className="text-base font-bold text-[var(--kurohi-text)]">
                3. Contact Form Submissions
              </h2>
              <p>
                When you voluntarily submit the contact form on{" "}
                <Link href="/about/#contact" className="text-[var(--kurohi-blood)] hover:underline">
                  /about/#contact
                </Link>
                , your name, email address, and message are transmitted over
                HTTPS via Web3Forms (or opened in your own Gmail compose tab if
                you select the Gmail fallback) solely to deliver your message to{" "}
                <strong className="text-[var(--kurohi-text)]">
                  {PROFILE.email}
                </strong>{" "}
                and reply to your inquiry. Contact details are never sold,
                rented, or shared with marketing brokers.
              </p>
            </div>

            <div className="bg-[var(--kurohi-bg-elevated)] border border-[var(--kurohi-border)] p-6 space-y-2">
              <h2 className="text-base font-bold text-[var(--kurohi-text)]">
                4. Hosting &amp; Read-Only Public APIs
              </h2>
              <p>
                This static site is served via GitHub Pages (GitHub, Inc.),
                which may process standard HTTP server logs (such as IP address
                and user agent) for infrastructure reliability and DDoS
                mitigation under GitHub&apos;s Privacy Statement. The About page
                also fetches Aswin&apos;s own public GitHub contribution graph
                (<code>@aswin402</code>) from a read-only public endpoint without
                sending any personal visitor identifiers.
              </p>
            </div>

            <div className="bg-[var(--kurohi-bg-elevated)] border border-[var(--kurohi-border)] p-6 space-y-2">
              <h2 className="text-base font-bold text-[var(--kurohi-text)]">
                5. Privacy Inquiries &amp; Deletion Requests
              </h2>
              <p>
                If you previously sent a message and would like it deleted from
                email records, or have any question about this policy, email{" "}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[var(--kurohi-blood)] hover:underline"
                >
                  {PROFILE.email}
                </a>{" "}
                or visit the{" "}
                <Link href="/contact/" className="text-[var(--kurohi-blood)] hover:underline">
                  Contact page
                </Link>
                .
              </p>
            </div>
          </section>
        </article>
      </KurohiDocShell>
    </>
  );
}
