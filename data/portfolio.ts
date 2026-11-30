export type S0ThemeName = "Black";

export interface S0ThemeConfig {
  name: S0ThemeName;
  accent: string;
  accentRgb: { r: number; g: number; b: number };
  activeTabBg: string;
  activeTabBorder: string;
  activeTabInk: string;
  caseDividerLine: string;
  caseFrameLine: string;
  dividerColor: string;
  footerActiveTabBg: string;
  footerActiveTabBorder: string;
  footerActiveTabInk: string;
  footerBg: string;
  footerHeaderBg: string;
  footerHeaderHover: string;
  footerHeaderInk: string;
  footerHover: string;
  footerInk: string;
  headerHover: string;
  headerInk: string;
  heroText: string;
  heroTyping: string;
}

export const S0_THEMES: Record<S0ThemeName, S0ThemeConfig> = {
  Black: {
    name: "Black",
    accent: "#000000",
    accentRgb: { r: 0, g: 0, b: 0 },
    activeTabBg: "#000000",
    activeTabBorder: "transparent",
    activeTabInk: "#ffffff",
    caseDividerLine: "#D3D2D2",
    caseFrameLine: "#D3D2D2",
    dividerColor: "#D3D2D2",
    footerActiveTabBg: "#ffffff",
    footerActiveTabBorder: "transparent",
    footerActiveTabInk: "#000000",
    footerBg: "#000000",
    footerHeaderBg: "#000000",
    footerHeaderHover: "#A3A3A3",
    footerHeaderInk: "#ffffff",
    footerHover: "#A3A3A3",
    footerInk: "#ffffff",
    headerHover: "#525252",
    headerInk: "#000000",
    heroText: "#000000",
    heroTyping: "#404040",
  },
};

export const PROFILE = {
  brand: "ASWIN VISHAL A",
  shortName: "ASWIN",
  fullName: "Aswin Vishal A",
  roleLine: "Software Developer · Web & Mobile (MERN · PERN · Next.js · Hono · Bun · Flutter)",
  location: "India · UTC+05:30",
  email: "aswinvishal402@gmail.com",
  phone: "+91 93845 14564",
  phoneHref: "tel:+919384514564",
  github: "https://github.com/aswin402",
  linkedin: "https://linkedin.com/in/aswin-vishal",
  website: "https://my-protfolio-beryl-psi.vercel.app/",
  metaLeft: "SOFTWARE DEVELOPER",
  metaRight: "WEB & MOBILE · FLUTTER",
  heroStaticWord: "DEVELOPER",
  heroCycleWords: [
    "SOFTWARE",
    "FULLSTACK",
    "NEXT.JS",
    "FLUTTER",
    "MERN STACK",
    "HONO + BUN",
  ],
  bioLead:
    "I'm Aswin Vishal A — a motivated ECE student and Software Developer building responsive, performance-focused web and mobile applications.",
  bioFull:
    "Skilled across the MERN and PERN stacks, Next.js, TypeScript, Tailwind CSS, shadcn/ui, Node.js, Express.js, Bun, Hono, Prisma, PostgreSQL, MongoDB, and Flutter. Experienced with HTML, CSS, SCSS, Bootstrap, Java, C, C++, Python, MySQL, Figma, Lunacy, Git, and GitHub. A quick learner with strong problem-solving abilities — comfortable integrating REST APIs, debugging complex issues, and collaborating effectively in team environments. Currently seeking an opportunity to apply my skills and grow in a professional IT role.",
  metrics: [
    { value: "MERN", label: "& PERN Full-Stack", accent: true },
    { value: "3+", label: "Shipped Web & Mobile Apps", accent: false },
    { value: "WEB", label: "& Flutter Cross-Platform", accent: false },
    { value: "ECE", label: "Engineering Student", accent: true },
  ],
  skillGroups: [
    {
      label: "Frontend",
      items: "HTML · CSS · SCSS · JavaScript · TypeScript · React.js · Next.js · Tailwind CSS · Bootstrap · shadcn/ui",
    },
    {
      label: "Backend",
      items: "Node.js · Express.js · Bun · Hono · Prisma",
    },
    {
      label: "Mobile",
      items: "Dart · Flutter (Android & Web)",
    },
    {
      label: "Database",
      items: "PostgreSQL · MongoDB · MySQL (basic)",
    },
    {
      label: "Languages",
      items: "TypeScript · JavaScript · Dart · Java · C · C++ (basic) · Python (basic)",
    },
    {
      label: "Tools & Design",
      items: "Figma · Lunacy · Git & GitHub",
    },
  ],
};

export interface CarouselCardSpec {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  bg: string;
  fg: string;
  accent: string;
  pattern:
    | "biometric"
    | "dietitian"
    | "hud"
    | "shader"
    | "squircle"
    | "swarm"
    | "ascii"
    | "edge"
    | "stack"
    | "type"
    | "tokens"
    | "spatial"
    | "metrics";
}

export const CAROUSEL_CARDS: CarouselCardSpec[] = [
  {
    id: "card-01",
    index: "01",
    title: "SECU APP",
    subtitle: "Offline Device Locator · Flutter",
    category: "SECURITY",
    bg: "#0a0a0a",
    fg: "#ffffff",
    accent: "#ffffff",
    pattern: "biometric",
  },
  {
    id: "card-02",
    index: "02",
    title: "ART GALLERY",
    subtitle: "Next.js + Hono + Prisma CRUD",
    category: "FULLSTACK",
    bg: "#f5f5f5",
    fg: "#0a0a0a",
    accent: "#000000",
    pattern: "dietitian",
  },
  {
    id: "card-03",
    index: "03",
    title: "FLUTTER ART",
    subtitle: "Cross-Platform Mobile & Web",
    category: "MOBILE APP",
    bg: "#111111",
    fg: "#ffffff",
    accent: "#e5e5e5",
    pattern: "hud",
  },
  {
    id: "card-04",
    index: "04",
    title: "HONO × BUN",
    subtitle: "Fast TypeScript REST API",
    category: "BACKEND",
    bg: "#171717",
    fg: "#ffffff",
    accent: "#d4d4d4",
    pattern: "shader",
  },
  {
    id: "card-05",
    index: "05",
    title: "POSTGRESQL",
    subtitle: "Prisma ORM & Data Models",
    category: "DATABASE",
    bg: "#efefef",
    fg: "#0a0a0a",
    accent: "#000000",
    pattern: "squircle",
  },
  {
    id: "card-06",
    index: "06",
    title: "MERN & PERN",
    subtitle: "Full-Stack Web Systems",
    category: "ARCHITECTURE",
    bg: "#fafafa",
    fg: "#0a0a0a",
    accent: "#171717",
    pattern: "swarm",
  },
  {
    id: "card-07",
    index: "07",
    title: "FLUTTER DART",
    subtitle: "Android & Web Responsive UI",
    category: "MOBILE",
    bg: "#141414",
    fg: "#ffffff",
    accent: "#ffffff",
    pattern: "ascii",
  },
  {
    id: "card-08",
    index: "08",
    title: "NEXT.JS + TS",
    subtitle: "React.js · TypeScript · SSR",
    category: "FRONTEND",
    bg: "#f2f2f2",
    fg: "#0a0a0a",
    accent: "#000000",
    pattern: "edge",
  },
  {
    id: "card-09",
    index: "09",
    title: "NODE + EXPRESS",
    subtitle: "REST APIs & Integrations",
    category: "SERVER",
    bg: "#0a0a0a",
    fg: "#ffffff",
    accent: "#d4d4d4",
    pattern: "stack",
  },
  {
    id: "card-10",
    index: "10",
    title: "TAILWIND UI",
    subtitle: "SCSS · Bootstrap · shadcn/ui",
    category: "STYLING",
    bg: "#f5f5f5",
    fg: "#0a0a0a",
    accent: "#171717",
    pattern: "type",
  },
  {
    id: "card-11",
    index: "11",
    title: "MONGO + SQL",
    subtitle: "MongoDB · MySQL · Postgres",
    category: "STORAGE",
    bg: "#121212",
    fg: "#ffffff",
    accent: "#ffffff",
    pattern: "tokens",
  },
  {
    id: "card-12",
    index: "12",
    title: "FIGMA · LUNACY",
    subtitle: "Design to Production Code",
    category: "DESIGN",
    bg: "#f4f4f4",
    fg: "#0a0a0a",
    accent: "#000000",
    pattern: "spatial",
  },
  {
    id: "card-13",
    index: "13",
    title: "ECE × CODE",
    subtitle: "Java · C · C++ · Python · Git",
    category: "CORE CS",
    bg: "#0d0d0d",
    fg: "#ffffff",
    accent: "#e5e5e5",
    pattern: "metrics",
  },
];

export interface CaseStoryPoint {
  kicker: string;
  kickerTone?: "red";
  text: string;
}

export interface CaseStoryBlock {
  side: "left" | "right";
  kicker?: string;
  kickerTone?: "red";
  text?: string;
  points?: CaseStoryPoint[];
  visualType:
    | "screens-stack"
    | "reel-3d"
    | "flow-deadend"
    | "design-system-wall"
    | "ar-deck"
    | "hud-pipeline"
    | "telemetry-riser";
  cue?: string;
  cueRed?: boolean;
  flow?: string[];
  badge?: string;
  screens?: { title: string; subtitle: string; metric: string; tone: string }[];
}

export interface CaseChapter {
  title: string;
  blocks: CaseStoryBlock[];
}

export interface CaseStat {
  value: string;
  label: string;
  trend?: "up";
}

export interface CaseStudy {
  slug: string;
  number: string;
  eyebrow: string;
  brand: string;
  title: string;
  titleVariant: "editorial" | "sans" | "anton";
  layout: "right" | "left" | "center";
  tags: string[];
  platform: string;
  role: string;
  wins: string;
  ink: string;
  statColor: string;
  intro: string;
  chapters: CaseChapter[];
  stats: CaseStat[];
  coda: string;
  links: {
    live?: string;
    github: string;
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "secu-flutter",
    number: "01",
    eyebrow: "Mobile Security · 07/2025 – Present",
    brand: "SECU",
    title: "Secu Device Security App",
    titleVariant: "editorial",
    layout: "right",
    tags: ["#FLUTTER", "#DART", "#OFFLINE-FIRST", "#SECURITY"],
    platform: "Mobile (Flutter · Android)",
    role: "Mobile App Developer",
    wins: "Offline-Capable Location · Phone-Number Recovery · Active Build",
    ink: "#000000",
    statColor: "#000000",
    intro:
      "SECU — a mobile security application built with Flutter and Dart designed to help users locate their lost device using their registered phone number. Engineered around an offline-capable system architecture so device location detection stays reliable even when internet connectivity is unavailable.",
    chapters: [
      {
        title: "Offline-First Recovery",
        blocks: [
          {
            side: "right",
            kicker: "Core Challenge: Standard Trackers Fail When Devices Go Offline",
            kickerTone: "red",
            text: "Conventional find-my-device trackers depend entirely on continuous mobile data or Wi-Fi. When a phone is lost in low-signal zones or its data is toggled off, cloud-only tracking goes dark right when recovery matters most.",
            visualType: "screens-stack",
            cue: "OFFLINE-CAPABLE DESIGN",
            cueRed: true,
            screens: [
              { title: "Phone Lost", subtitle: "Mobile Data Disabled", metric: "No Internet", tone: "#f5f5f5" },
              { title: "Cloud Ping", subtitle: "Server Unreachable", metric: "Timeout", tone: "#f5f5f5" },
              { title: "Location Blind", subtitle: "Standard Tracker Fails", metric: "Zero Signal", tone: "#f5f5f5" },
            ],
          },
          {
            side: "left",
            points: [
              {
                kicker: "Registered Phone-Number Device Lookup",
                text: "Built a streamlined recovery workflow allowing verified owners to trigger location lookups directly through their registered phone number without complex dashboard setup.",
              },
              {
                kicker: "Offline-Capable Location Detection Architecture",
                text: "Designed resilient offline-capable location capture and relay logic in Flutter & Dart so coordinates remain retrievable under intermittent or disconnected network states.",
              },
              {
                kicker: "Clean, Lightweight Flutter Interface",
                text: "Focused on fast cold-start responsiveness, clear security permissions onboarding, and low background battery overhead for everyday reliability.",
              },
            ],
            visualType: "reel-3d",
            screens: [
              { title: "Number Bind", subtitle: "Registered Phone Setup", metric: "Verified", tone: "#f5f5f5" },
              { title: "Offline Engine", subtitle: "Resilient Location Flow", metric: "Zero Data", tone: "#fafafa" },
              { title: "Signal Relay", subtitle: "Fast Coordinate Fetch", metric: "Reliable", tone: "#f4f4f4" },
              { title: "Alert Status", subtitle: "Live Recovery State", metric: "Flutter", tone: "#f5f5f5" },
            ],
          },
        ],
      },
    ],
    stats: [
      { value: "100%", label: "Offline-Capable Flow", trend: "up" },
      { value: "24/7", label: "Recovery Readiness" },
      { value: "07/25", label: "Active Development" },
    ],
    coda:
      "Security tools only earn trust when they work under worst-case conditions. Designing SECU around offline resilience and phone-number simplicity turns device recovery from a cloud-dependent hope into a dependable everyday utility.",
    links: {
      github: "https://github.com/aswin402",
    },
  },
  {
    slug: "art-gallery-web",
    number: "02",
    eyebrow: "Full-Stack CRUD · 01/2026",
    brand: "ART GALLERY WEB",
    title: "Art Gallery Full-Stack Web",
    titleVariant: "sans",
    layout: "left",
    tags: ["#NEXT.JS", "#HONO", "#BUN", "#POSTGRESQL", "#PRISMA"],
    platform: "Web (Admin Panel + Frontend)",
    role: "Full-Stack Web Developer",
    wins: "Next.js + Hono API · Bun Runtime · PostgreSQL + Prisma ORM",
    ink: "#000000",
    statColor: "#000000",
    intro:
      "ART GALLERY WEB (NEXT.JS_CRUD_with_HONO) — a modern full-stack CRUD web application for managing digital artworks across an integrated Art Gallery Admin and public Frontend platform. Built with Next.js, TypeScript, Tailwind CSS, a high-speed Hono REST API powered by Bun, and PostgreSQL with Prisma ORM.",
    chapters: [
      {
        title: "Modern Full-Stack CRUD",
        blocks: [
          {
            side: "right",
            kicker: "Engineering Goal: Clean Separation Between UI, API & Schema",
            text: "Managing an art collection demands reliable Create, Read, Update, and Delete workflows backed by strict type safety from the PostgreSQL schema all the way to the Next.js admin and gallery views.",
            visualType: "flow-deadend",
            flow: ["Next.js UI", "Hono REST API", "Prisma + Postgres"],
          },
          {
            side: "left",
            points: [
              {
                kicker: "Next.js + TypeScript Gallery & Admin Interface",
                text: "Built a clean, responsive gallery showcase and management interface for browsing, creating, editing, and deleting artwork entries smoothly with modern React and Tailwind CSS.",
              },
              {
                kicker: "Hono Backend REST API on Bun Runtime",
                text: "Engineered clean, modular REST API routes using Hono on Bun — keeping routing lightweight, fast, and end-to-end typed with TypeScript tooling.",
              },
              {
                kicker: "PostgreSQL Persistence with Prisma ORM",
                text: "Modeled relational artwork records in PostgreSQL through Prisma for predictable migrations, schema validation, and reliable CRUD operations.",
              },
            ],
            visualType: "reel-3d",
            screens: [
              { title: "Gallery Feed", subtitle: "Curated Artwork Grid", metric: "GET /art", tone: "#f5f5f5" },
              { title: "Add Artwork", subtitle: "Validated Create Form", metric: "POST /art", tone: "#fafafa" },
              { title: "Edit Metadata", subtitle: "Instant Record Update", metric: "PUT /art", tone: "#f4f4f4" },
              { title: "Admin Delete", subtitle: "Safe Record Removal", metric: "DELETE", tone: "#f5f5f5" },
            ],
          },
          {
            side: "right",
            kicker: "End-to-End TypeScript Stack & Reusable UI Primitives",
            text: "Combined Next.js App Router, Tailwind CSS, shadcn/ui conventions, Hono API handlers, and Prisma models into a clean, maintainable full-stack architecture ready to scale.",
            visualType: "design-system-wall",
          },
        ],
      },
    ],
    stats: [
      { value: "4", label: "Full CRUD Operations" },
      { value: "100%", label: "TypeScript End-to-End", trend: "up" },
      { value: "01/26", label: "Shipped Build" },
    ],
    coda:
      "Pairing Next.js on the frontend with Bun, Hono, Prisma, and PostgreSQL on the backend proves how fast and clean modern full-stack TypeScript development can be when every layer shares clear contracts.",
    links: {
      github: "https://github.com/aswin402/NEXT.JS_CRUD_with_HONO",
    },
  },
  {
    slug: "art-gallery-flutter",
    number: "03",
    eyebrow: "Cross-Platform App · 01/2026",
    brand: "ART GALLERY APP",
    title: "Art Gallery Flutter App",
    titleVariant: "anton",
    layout: "center",
    tags: ["#FLUTTER", "#DART", "#REST-API", "#MOBILE-WEB"],
    platform: "Android & Web (Flutter)",
    role: "Flutter Full-Stack Developer",
    wins: "Single Codebase Mobile + Web · Live API CRUD · Responsive UI",
    ink: "#000000",
    statColor: "#000000",
    intro:
      "ART GALLERY APP (artgallery_FlutterApp) — a cross-platform full-stack art gallery application built with Flutter and Dart that lets users browse, upload, edit, and manage collections of digital artworks with a clean, responsive UI tailored for both Android mobile and web platforms.",
    chapters: [
      {
        title: "One Codebase, Mobile & Web",
        blocks: [
          {
            side: "right",
            kicker: "Cross-Platform Art Management with Live Backend Sync",
            text: "Designed a responsive Flutter interface connected directly to a full-stack REST API and database so users can upload new digital pieces, update listings, and explore galleries seamlessly on both phones and desktop browsers.",
            visualType: "ar-deck",
            screens: [
              { title: "Artwork Browser", subtitle: "Adaptive Mobile & Web Grid", metric: "Flutter UI", tone: "#f5f5f5" },
              { title: "Upload Studio", subtitle: "Direct Digital Art Upload", metric: "Multipart", tone: "#fafafa" },
              { title: "Collection CRUD", subtitle: "Edit & Organize Entries", metric: "REST Sync", tone: "#f4f4f4" },
              { title: "Database Layer", subtitle: "Live Backend Persistence", metric: "Full-Stack", tone: "#f8f8f8" },
            ],
          },
          {
            side: "left",
            kicker: "Adaptive Layout Engineering Across Android & Web Viewports",
            text: "Structured reusable Dart widgets and responsive layout breakpoints so touch-first mobile navigation and wide-screen web browsing share the same clean state management and API integration layer.",
            visualType: "hud-pipeline",
          },
        ],
      },
    ],
    stats: [
      { value: "2", label: "Platforms (Android + Web)" },
      { value: "1", label: "Unified Dart Codebase" },
      { value: "100%", label: "API-Backed CRUD", trend: "up" },
    ],
    coda:
      "Building the Art Gallery across both Next.js + Hono and Flutter demonstrated how a clean REST API contract lets web and mobile experiences evolve together without duplicating core backend logic.",
    links: {
      github: "https://github.com/aswin402/artgallery_FlutterApp",
    },
  },
];

export interface LabExperiment {
  number: string;
  title: string;
  category: string;
  tag: string;
  accent: string;
  toneBg: string;
  toneText: string;
  description: string;
  metric: string;
}

export const VISUAL_LAB_ITEMS: LabExperiment[] = [
  {
    number: "01",
    title: "Offline Device Location Architecture",
    category: "MOBILE SECURITY",
    tag: "#Flutter #Dart",
    accent: "#ffffff",
    toneBg: "#0a0a0a",
    toneText: "#ffffff",
    description:
      "Designing offline-capable lost-device detection flows triggered via registered phone numbers for the Secu Flutter security app.",
    metric: "OFFLINE FIRST",
  },
  {
    number: "02",
    title: "Hono + Bun Type-Safe REST APIs",
    category: "BACKEND",
    tag: "#Hono #Bun #Prisma",
    accent: "#ffffff",
    toneBg: "#0a0a0a",
    toneText: "#ffffff",
    description:
      "Ultra-fast CRUD endpoints built with Hono on the Bun runtime, wired cleanly to PostgreSQL via Prisma ORM.",
    metric: "BUN + HONO",
  },
  {
    number: "03",
    title: "Responsive Next.js + shadcn/ui Systems",
    category: "FRONTEND",
    tag: "#NextJS #Tailwind #TS",
    accent: "#ffffff",
    toneBg: "#0a0a0a",
    toneText: "#ffffff",
    description:
      "Accessible, responsive web interfaces crafted with React.js, Next.js, TypeScript, Tailwind CSS, SCSS, and shadcn/ui.",
    metric: "RESPONSIVE",
  },
  {
    number: "04",
    title: "Cross-Platform Flutter Mobile & Web UI",
    category: "CROSS-PLATFORM",
    tag: "#Flutter #Android #Web",
    accent: "#ffffff",
    toneBg: "#0a0a0a",
    toneText: "#ffffff",
    description:
      "Unified Dart widget architectures powering clean artwork browsing, uploading, and CRUD management on Android and Web.",
    metric: "2 PLATFORMS",
  },
  {
    number: "05",
    title: "Relational & Document Data Modeling",
    category: "DATABASE",
    tag: "#PostgreSQL #MongoDB",
    accent: "#ffffff",
    toneBg: "#0a0a0a",
    toneText: "#ffffff",
    description:
      "Practical database design across PostgreSQL, MongoDB, and MySQL for MERN and PERN stack applications.",
    metric: "SQL + NOSQL",
  },
  {
    number: "06",
    title: "Figma & Lunacy to Production Code",
    category: "UI DESIGN",
    tag: "#Figma #Lunacy #Git",
    accent: "#ffffff",
    toneBg: "#0a0a0a",
    toneText: "#ffffff",
    description:
      "Translating clean UI wireframes from Figma and Lunacy into crisp, maintainable frontend code with Git & GitHub workflows.",
    metric: "PIXEL CRAFT",
  },
];

export interface TechStackItem {
  code: string;
  name: string;
  role: string;
  status: string;
  metric: string;
}

export const TECH_STACK_ITEMS: TechStackItem[] = [
  {
    code: "SKL_01",
    name: "Frontend Development",
    role: "HTML · CSS · SCSS · JavaScript · TypeScript",
    status: "CORE_WEB",
    metric: "React.js · Next.js · Tailwind · Bootstrap · shadcn/ui",
  },
  {
    code: "SKL_02",
    name: "Backend Development",
    role: "REST APIs · Server Tooling · ORM",
    status: "FULLSTACK",
    metric: "Node.js · Express.js · Bun · Hono · Prisma",
  },
  {
    code: "SKL_03",
    name: "Mobile App Development",
    role: "Cross-Platform Android & Web Apps",
    status: "FLUTTER",
    metric: "Dart · Flutter · Offline Architecture",
  },
  {
    code: "SKL_04",
    name: "Databases",
    role: "Relational & Document Persistence",
    status: "DATA_LAYER",
    metric: "PostgreSQL · MongoDB · MySQL (basic)",
  },
  {
    code: "SKL_05",
    name: "Programming Languages",
    role: "Web, Mobile & Systems Foundations",
    status: "MULTI_LANG",
    metric: "TS · JS · Dart · Java · C · C++ · Python",
  },
  {
    code: "SKL_06",
    name: "Tools & UI Design",
    role: "Design Prototyping & Version Control",
    status: "WORKFLOW",
    metric: "Figma · Lunacy · Git & GitHub",
  },
];
