import type { Metadata } from "next";
import { CaseStudy, PROFILE } from "@/data/portfolio";

export const SITE_URL = "https://aswin402.github.io";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

export function canonicalUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `${SITE_URL}/`;
  return clean.endsWith("/") ? `${SITE_URL}${clean}` : `${SITE_URL}${clean}/`;
}

export function buildPageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const url = canonicalUrl(opts.path);
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Aswin Vishal A — Portfolio",
      title: opts.title,
      description: opts.description,
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: `${opts.title} — Aswin Vishal A (@aswin402)`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE_URL],
    },
    robots: opts.noIndex
      ? { index: false, follow: false }
      : {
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
  };
}

/**
 * Global Schema.org graph (Organization + Person + WebSite + ProfilePage) for
 * Google Rich Results, Bing, OpenAI ChatGPT Search (OAI-SearchBot), and AI agents.
 */
export function buildGlobalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Aswin Vishal A Engineering",
        alternateName: ["aswin402", "@aswin402"],
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/kurohi/aswin-logo.webp`,
        },
        email: PROFILE.email,
        telephone: PROFILE.phone,
        founder: { "@id": `${SITE_URL}/#person` },
        address: {
          "@type": "PostalAddress",
          addressLocality: "India",
          addressCountry: "IN",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "hiring and engineering inquiries",
            email: PROFILE.email,
            telephone: PROFILE.phone,
            url: canonicalUrl("/contact"),
            availableLanguage: ["English"],
            areaServed: "Worldwide",
          },
        ],
        sameAs: [PROFILE.github, PROFILE.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Aswin Vishal A — Portfolio",
        alternateName: "@aswin402 Portfolio",
        description:
          "Official engineering portfolio of Aswin Vishal A — Systems, Full-Stack & AI Software Engineer building zero-dependency Rust & Blood engines, Next.js / Hono / FastAPI services, Flutter apps, and MCP tooling.",
        inLanguage: "en-US",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.fullName,
        alternateName: ["aswin402", "@aswin402", "Aswin Vishal"],
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/kurohi/aswin-logo.webp`,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        jobTitle: "Systems, Full-Stack & AI Software Engineer",
        description: PROFILE.bioLead,
        worksFor: { "@id": `${SITE_URL}/#organization` },
        address: {
          "@type": "PostalAddress",
          addressLocality: "India",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Bachelor of Engineering — Electronics & Communication Engineering (ECE)",
          address: {
            "@type": "PostalAddress",
            addressCountry: "IN",
          },
        },
        sameAs: [PROFILE.github, PROFILE.linkedin],
        knowsAbout: [
          "Rust",
          "Blood Programming Language",
          "TypeScript",
          "React 19",
          "Next.js",
          "Flutter",
          "Model Context Protocol (MCP)",
          "Autonomous AI Agents",
          "Static Code Analysis",
          "Vulkan GPU Rendering",
          "WebAssembly (WASM)",
          "FastAPI",
          "Hono",
          "Bun",
          "Cloud Architecture (Azure, AWS, Kubernetes, Terraform)",
          "Zero-Trust Cryptography",
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: "Aswin Vishal A — Systems, Full-Stack & AI Software Engineer",
        mainEntity: { "@id": `${SITE_URL}/#person` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ],
  };
}

/**
 * Per-case-study Schema.org graph (SoftwareApplication + BreadcrumbList)
 * so every /design/[slug]/ and /lab/[slug]/ route surfaces richly in Google & ChatGPT Search.
 */
export function buildCaseStudyJsonLd(
  study: CaseStudy,
  section: "design" | "lab"
) {
  const pageUrl = canonicalUrl(`/${section}/${study.slug}`);
  const sectionLabel = section === "design" ? "Selected Work" : "Open Systems & Lab";
  const sectionUrl = canonicalUrl(`/${section}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#software`,
        name: study.title,
        alternateName: study.brand,
        description: study.summary,
        url: pageUrl,
        applicationCategory: "DeveloperApplication",
        operatingSystem: study.platform,
        image: `${SITE_URL}${study.image}`,
        codeRepository: study.links.github,
        author: { "@id": `${SITE_URL}/#person` },
        creator: { "@id": `${SITE_URL}/#person` },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: sectionLabel,
            item: sectionUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: study.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

/**
 * FAQPage JSON-LD for /about/ to improve ChatGPT Search / AI Overview citations
 * for recruiter & engineering discovery queries.
 */
export function buildAboutFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Who is Aswin Vishal A (@aswin402)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `${PROFILE.bioLead} ${PROFILE.bioFull}`,
        },
      },
      {
        "@type": "Question",
        name: "What technologies and stacks does Aswin Vishal A specialize in?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Rust, Blood, TypeScript, React 19, Next.js, Bun, Hono, FastAPI, Flutter (Riverpod & Drift), Tauri v2, Three.js, Model Context Protocol (MCP), local SLMs, Azure, AWS, Kubernetes, Terraform, Docker, and zero-trust cryptography.",
        },
      },
      {
        "@type": "Question",
        name: "What flagship open-source projects has Aswin Vishal A built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Flagship open systems include Zenko (autonomous Rust AI agent runtime), zdoctor (1.5 MB offline polyglot static analyzer in Blood), Kakera (zero-LLM CodeGraph context compiler), ZStudio (native Vulkan PBR/path-tracing studio), zpkg (3-way template drift scaffolder), bloodytools (207 KB WASM tool-routing kernel), Kurohi (theme compiler), ELARA (offline Flutter vocabulary app), Zuno (local music player + MCP), and agent_wiki_rs (Rust bi-temporal hypergraph engine).",
        },
      },
      {
        "@type": "Question",
        name: "How can I contact or hire Aswin Vishal A?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Reach Aswin Vishal A via ${canonicalUrl("/contact")} or the direct contact form at ${SITE_URL}/about/#contact, email ${PROFILE.email}, phone ${PROFILE.phone}, LinkedIn (${PROFILE.linkedin}), or GitHub (${PROFILE.github}).`,
        },
      },
    ],
  };
}

export function buildContactJsonLd() {
  const pageUrl = canonicalUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#contactpage`,
        url: pageUrl,
        name: "Contact Aswin Vishal A (@aswin402)",
        description:
          "Direct engineering hiring, collaboration, and open-source inquiry channels for Aswin Vishal A.",
        mainEntity: { "@id": `${SITE_URL}/#organization` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Contact", item: pageUrl },
        ],
      },
    ],
  };
}

export function buildPrivacyJsonLd() {
  const pageUrl = canonicalUrl("/privacy");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#privacy`,
        url: pageUrl,
        name: "Privacy Policy — Aswin Vishal A Portfolio",
        description:
          "Privacy practices for aswin402.github.io: zero ad-tracking cookies, static GitHub Pages delivery, local theme preference storage, and direct contact submission handling.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Privacy Policy", item: pageUrl },
        ],
      },
    ],
  };
}
