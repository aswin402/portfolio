export type S0ThemeName = "Dark" | "Light";

export interface S0ThemeConfig {
  name: S0ThemeName;
  label: string;
  bg: string;
  bgElevated: string;
  bgSurface: string;
  text: string;
  textMuted: string;
  comment: string;
  accent: string;
  accentCrimson: string;
  accentEmber: string;
  accentGold: string;
  accentMint: string;
  accentCyan: string;
  accentViolet: string;
  accentHoverFill: string;
  accentRgb: { r: number; g: number; b: number };
  activeTabBg: string;
  activeTabBorder: string;
  activeTabInk: string;
  caseDividerLine: string;
  caseFrameLine: string;
  dividerColor: string;
  selection: string;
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

/**
 * Official Kurohi Theme System (from github.com/aswin402/kurohi):
 * - Dark: Kurohi Obsidian (#0c090a) + OLED curtain (#000000) + Crimson Ember (#ff2414 / #ff8c42 / #ffd07b)
 * - Light: Kurohi Washi (#f6f1ee) / Shiro (#fcfafa) + Deep Sumi Ink (#141011) + Lacquer Crimson (#c4160c / #a64600)
 */
export const S0_THEMES: Record<S0ThemeName, S0ThemeConfig> = {
  Dark: {
    name: "Dark",
    label: "Kurohi Obsidian",
    bg: "#0c090a",
    bgElevated: "#140f11",
    bgSurface: "#1f171a",
    text: "#f0e9e9",
    textMuted: "#a39598",
    comment: "#7f6e72",
    accent: "#ff2414",
    accentCrimson: "#ff4533",
    accentEmber: "#ff8c42",
    accentGold: "#ffd07b",
    accentMint: "#5ee6b0",
    accentCyan: "#78dcff",
    accentViolet: "#c482ff",
    accentHoverFill: "#ff4533",
    accentRgb: { r: 255, g: 36, b: 20 },
    activeTabBg: "#ff2414",
    activeTabBorder: "transparent",
    activeTabInk: "#faf5f5",
    caseDividerLine: "#2e2024",
    caseFrameLine: "#38272c",
    dividerColor: "#2e2024",
    selection: "#47181f",
    footerActiveTabBg: "#ff2414",
    footerActiveTabBorder: "transparent",
    footerActiveTabInk: "#faf5f5",
    footerBg: "#000000",
    footerHeaderBg: "#000000",
    footerHeaderHover: "#ff8c42",
    footerHeaderInk: "#f2ecec",
    footerHover: "#ff8c42",
    footerInk: "#f2ecec",
    headerHover: "#ff8c42",
    headerInk: "#f0e9e9",
    heroText: "#f0e9e9",
    heroTyping: "#ff4533",
  },
  Light: {
    name: "Light",
    label: "Kurohi Washi",
    bg: "#f5efea",
    bgElevated: "#fcfafa",
    bgSurface: "#eae1de",
    text: "#141011",
    textMuted: "#574a4d",
    comment: "#7d6c6f",
    accent: "#c4160c",
    accentCrimson: "#b82218",
    accentEmber: "#a64600",
    accentGold: "#825500",
    accentMint: "#0d7550",
    accentCyan: "#0a698a",
    accentViolet: "#6e33b3",
    accentHoverFill: "#a64600",
    accentRgb: { r: 196, g: 22, b: 12 },
    activeTabBg: "#141011",
    activeTabBorder: "transparent",
    activeTabInk: "#fcfafa",
    caseDividerLine: "#d6c7c9",
    caseFrameLine: "#cbbdc0",
    dividerColor: "#d6c7c9",
    selection: "#f7d4d8",
    footerActiveTabBg: "#ff2414",
    footerActiveTabBorder: "transparent",
    footerActiveTabInk: "#faf5f5",
    footerBg: "#0d090a",
    footerHeaderBg: "#0d090a",
    footerHeaderHover: "#ff8c42",
    footerHeaderInk: "#f2ecec",
    footerHover: "#ff8c42",
    footerInk: "#f2ecec",
    headerHover: "#c4160c",
    headerInk: "#141011",
    heroText: "#141011",
    heroTyping: "#c4160c",
  },
};

export const PROFILE = {
  brand: "ASWIN VISHAL A",
  shortName: "ASWIN",
  fullName: "Aswin Vishal A",
  logoImage: "/kurohi/aswin-logo.webp",
  roleLine:
    "Systems, Full-Stack & AI Software Engineer · Rust · Blood · TypeScript · Flutter · MCP",
  location: "India",
  email: "aswinvishal402@gmail.com",
  phone: "+91 93845 14564",
  phoneHref: "tel:+919384514564",
  github: "https://github.com/aswin402",
  linkedin: "https://linkedin.com/in/aswin-vishal",
  website: "https://my-protfolio-beryl-psi.vercel.app/",
  metaLeft: "SYSTEMS & AI ENGINEER",
  metaRight: "FLUTTER · CLOUD · FULLSTACK",
  heroStaticWord: "ENGINEER",
  heroCycleWords: [
    "SYSTEMS",
    "FLUTTER",
    "CLOUD",
    "FULLSTACK",
    "NEXT.JS",
    "AI AGENTS",
  ],
  bioLead:
    "Independent Systems, Full-Stack & AI Software Engineer specializing in zero-dependency native Rust & Blood engines, end-to-end typed TypeScript / React / Next.js / Hono / FastAPI services, and cross-platform Flutter apps.",
  bioFull:
    "Shipped 150+ public repositories with 4,200+ annual GitHub contributions spanning autonomous AI agent runtimes, deterministic context compilers, polyglot static analyzers, hardware-accelerated GPU studios, MCP servers, and cloud/DevOps automation across Azure, AWS, Kubernetes, Terraform, and Docker.",
  experience: {
    role: "Independent Software & Systems Engineer",
    org: "Open-Source & Product Engineering · Remote, India",
    period: "2025 – Present",
    highlights: [
      "Owned end-to-end architecture, security, benchmarking, and release engineering across 20+ flagship open-source tools covering AI agent orchestration, static analysis, GPU rendering, and cross-platform web/mobile apps.",
      "Standardized zero-trust security and deterministic verification across repositories: ChaCha20-Poly1305 & AES-256-GCM secret vaults, SARIF 2.1.0 CI gates, reproducible benchmark suites, and stdio MCP servers.",
      "Built full-stack TypeScript and Flutter products end-to-end (Next.js, React 19, Bun, Hono, FastAPI, PostgreSQL, Prisma, SQLite WAL, Supabase, Riverpod) with automated GitHub Actions pipelines and offline-first sync.",
    ],
  },
  education: {
    degree: "Bachelor of Engineering — Electronics & Communication Engineering (ECE)",
    location: "India",
  },
  metrics: [
    { value: "150+", label: "Public GitHub Repos", accent: true },
    { value: "4,200+", label: "Annual Contributions", accent: false },
    { value: "20+", label: "Flagship Open Systems", accent: false },
    { value: "7", label: "Audited Code Stacks", accent: true },
  ],
  skillGroups: [
    {
      label: "Languages",
      items:
        "Rust · TypeScript · JavaScript · Python · Java · Dart · C · C++ · Blood (0.0.24) · PowerShell · SQL · Bash",
    },
    {
      label: "Frontend & Mobile",
      items:
        "React 19 · Next.js · Tailwind CSS · Flutter (Riverpod, Drift) · Tauri v2 · Vite · Three.js · GSAP · shadcn/ui · HTML5/CSS3/SCSS",
    },
    {
      label: "Backend & Data",
      items:
        "Bun · Hono · Node.js · Express.js · FastAPI · PostgreSQL · Prisma · SQLite (WAL/FTS5) · MongoDB · MySQL · SQLAlchemy · Supabase",
    },
    {
      label: "Cloud, IaC & DevOps",
      items:
        "Azure (Entra ID, RBAC, VNet, Key Vault, ADLS Gen2, Bicep, Databricks) · AWS (IAM, S3, KMS, EMR) · Kubernetes · Terraform · Docker · GitHub Actions · Linux",
    },
    {
      label: "AI, Tooling & MCP",
      items:
        "Model Context Protocol (MCP) · Local SLMs (llama.cpp) · GBNF · GraphRAG · uv · Ruff · Biome · Zod · Pydantic · Playwright · Pytest · Tokio · Serde · Zed · Figma",
    },
    {
      label: "Security & Craft",
      items:
        "ChaCha20-Poly1305 · AES-256-GCM · SARIF 2.1.0 · Kurohi Theme System · Zero-Trust Vaults",
    },
  ],
};

export interface CarouselCardSpec {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  github: string;
  bg: string;
  fg: string;
  accent: string;
}

export const CAROUSEL_CARDS: CarouselCardSpec[] = [
  {
    id: "zenko",
    index: "01",
    title: "ZENKO",
    subtitle: "Autonomous Rust AI Orchestrator",
    category: "AI RUNTIME",
    image: "/projects/cutout/zenko.webp",
    github: "https://github.com/aswin402/zenko",
    bg: "#140f11",
    fg: "#f0e9e9",
    accent: "#ff2414",
  },
  {
    id: "zdoctor",
    index: "02",
    title: "ZDOCTOR",
    subtitle: "Offline Polyglot Code Doctor",
    category: "STATIC ANALYSIS",
    image: "/projects/cutout/zdoctor.webp",
    github: "https://github.com/aswin402/zdoctor",
    bg: "#f5efea",
    fg: "#141011",
    accent: "#c4160c",
  },
  {
    id: "kakera",
    index: "03",
    title: "KAKERA",
    subtitle: "Zero-LLM Context Compiler",
    category: "CODEGRAPH",
    image: "/projects/cutout/kakera.webp",
    github: "https://github.com/aswin402/kakera",
    bg: "#140f11",
    fg: "#f0e9e9",
    accent: "#ff8c42",
  },
  {
    id: "zstudio",
    index: "04",
    title: "ZSTUDIO",
    subtitle: "Vulkan 3D CAD & Media Studio",
    category: "GPU ENGINE",
    image: "/projects/cutout/zstudio.webp",
    github: "https://github.com/aswin402/zstudio",
    bg: "#f5efea",
    fg: "#141011",
    accent: "#c4160c",
  },
  {
    id: "zpkg",
    index: "05",
    title: "ZPKG",
    subtitle: "3-Way Drift Scaffolder · Blood",
    category: "SCAFFOLDER",
    image: "/projects/cutout/zpkg.webp",
    github: "https://github.com/aswin402/zpkg",
    bg: "#140f11",
    fg: "#f0e9e9",
    accent: "#ffd07b",
  },
  {
    id: "bloodytools",
    index: "06",
    title: "BLOODYTOOLS",
    subtitle: "WASM Tool-Lattice & Kernel",
    category: "ZERO-TRUST",
    image: "/projects/cutout/bloodytools.webp",
    github: "https://github.com/aswin402/bloodytools",
    bg: "#f5efea",
    fg: "#141011",
    accent: "#c4160c",
  },
  {
    id: "kurohi",
    index: "07",
    title: "KUROHI",
    subtitle: "Black Fire OLED & Washi Theme",
    category: "DESIGN SYSTEM",
    image: "/projects/cutout/kurohi.webp",
    github: "https://github.com/aswin402/kurohi",
    bg: "#0d090a",
    fg: "#f2ecec",
    accent: "#ff2414",
  },
  {
    id: "elara",
    index: "08",
    title: "ELARA",
    subtitle: "Offline-First Vocabulary · Flutter",
    category: "MOBILE APP",
    image: "/projects/cutout/elara.webp",
    github: "https://github.com/aswin402/elara",
    bg: "#f5efea",
    fg: "#141011",
    accent: "#a64600",
  },
  {
    id: "zuno",
    index: "09",
    title: "ZUNO",
    subtitle: "Offline Music Player + MCP",
    category: "AUDIO",
    image: "/projects/cutout/zuno.webp",
    github: "https://github.com/aswin402/zuno",
    bg: "#140f11",
    fg: "#f0e9e9",
    accent: "#ff4533",
  },
  {
    id: "zenko-browser",
    index: "10",
    title: "ZENKO WEB",
    subtitle: "AI-Native Rust Linux Browser",
    category: "RUNTIME",
    image: "/projects/cutout/zenko-browser.webp",
    github: "https://github.com/aswin402/zenko-browser",
    bg: "#f5efea",
    fg: "#141011",
    accent: "#c4160c",
  },
  {
    id: "bloody-voice",
    index: "11",
    title: "BLOODY VOICE",
    subtitle: "Local-First Native Speech Engine",
    category: "VOICE AI",
    image: "/projects/cutout/bloody-voice.webp",
    github: "https://github.com/aswin402/bloody_voice",
    bg: "#140f11",
    fg: "#f0e9e9",
    accent: "#ff8c42",
  },
  {
    id: "focuz",
    index: "12",
    title: "FOCUZ",
    subtitle: "Rust Screen & Demo Video Studio",
    category: "VIDEO DSP",
    image: "/projects/cutout/focuz.webp",
    github: "https://github.com/aswin402/focuz",
    bg: "#f5efea",
    fg: "#141011",
    accent: "#c4160c",
  },
  {
    id: "agent-wiki",
    index: "13",
    title: "AGENT WIKI",
    subtitle: "Bi-Temporal Hypergraph Memory",
    category: "GRAPHRAG",
    image: "/projects/cutout/agent-wiki.webp",
    github: "https://github.com/aswin402/agent_wiki_rs",
    bg: "#140f11",
    fg: "#f0e9e9",
    accent: "#ffd07b",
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
    | "hud-pipeline";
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
  summary: string;
  image: string;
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
    slug: "zenko",
    number: "01",
    eyebrow: "Autonomous Rust Runtime",
    brand: "ZENKO",
    title: "Zenko Autonomous Agent",
    summary:
      "Single-binary Rust agent runtime with embedded React 19 UI, Tauri desktop shell, Ratatui TUI, and encrypted local secret vault.",
    image: "/projects/cutout/zenko.webp",
    titleVariant: "editorial",
    layout: "right",
    tags: ["#RUST", "#REACT-19", "#TAURI-V2", "#SQLITE", "#MCP"],
    platform: "Single Binary (WebUI · Tauri v2 · Ratatui TUI · /v1/* API)",
    role: "Systems & AI Architect",
    wins: "14.6× Schema Cut · 95.0% Top-1 Routing · 100% Local 1.7B SLM Pass",
    ink: "#ff2414",
    statColor: "#ff2414",
    intro:
      "ZENKO — a single-binary native Rust 24/7 autonomous AI agent and multi-agent orchestrator embedding a React 19 WebUI via rust-embed, a Tauri v2 desktop shell, Ratatui TUI, OpenAI-compatible /v1/* API, and a zero-trust ChaCha20-Poly1305 encrypted secret vault (0600).",
    chapters: [
      {
        title: "Deterministic Local-First Orchestration",
        blocks: [
          {
            side: "right",
            kicker: "Core Bottleneck: Bloated Turn-1 Tool Schemas Break Local SLMs",
            kickerTone: "red",
            text: "Standard AI agent harnesses dump 12,000+ tokens of raw JSON tool schemas into every prompt, overwhelming local 1.7B–8B models and causing slow, inaccurate tool selection.",
            visualType: "screens-stack",
            cue: "14.6× SCHEMA REDUCTION",
            cueRed: true,
            screens: [
              {
                title: "Raw Schemas",
                subtitle: "12,766 Turn-1 Tokens",
                metric: "Bloated",
                tone: "#1f171a",
              },
              {
                title: "BM25+ / TDWA",
                subtitle: "Hybrid Tool Router",
                metric: "95% Top-1",
                tone: "#1f171a",
              },
              {
                title: "GBNF Decode",
                subtitle: "Constrained Output",
                metric: "874 Tokens",
                tone: "#1f171a",
              },
            ],
          },
          {
            side: "left",
            points: [
              {
                kicker: "Hybrid BM25+ / TDWA Routing & GBNF Decoding",
                text: "Cut Turn-1 schema payloads 14.6× (12,766 → 874 tokens), reaching 95.0% Top-1 and 100% Recall@3 across 40 domains with a 100% (6/6) local 1.7B SLM live task pass rate.",
              },
              {
                kicker: "Zero-Trust ChaCha20-Poly1305 Vault & SQLite WAL",
                text: "All API credentials live inside an encrypted 0600 vault with persistent SQLite WAL state and zero runtime dependency on external databases.",
              },
              {
                kicker: "Quad-Surface Native Binary",
                text: "One compiled Rust executable delivers the embedded React 19 WebUI, Tauri v2 desktop window, Ratatui terminal UI, and OpenAI-compatible HTTP endpoints.",
              },
            ],
            visualType: "reel-3d",
            screens: [
              {
                title: "rust-embed UI",
                subtitle: "React 19 Web Console",
                metric: "1 Binary",
                tone: "#1f171a",
              },
              {
                title: "BM25+ Router",
                subtitle: "40-Domain Benchmark",
                metric: "100% R@3",
                tone: "#1a1315",
              },
              {
                title: "Encrypted Vault",
                subtitle: "ChaCha20-Poly1305",
                metric: "0600 Mode",
                tone: "#1f171a",
              },
              {
                title: "Ratatui TUI",
                subtitle: "Live Swarm Monitor",
                metric: "24/7 Local",
                tone: "#1a1315",
              },
            ],
          },
        ],
      },
    ],
    stats: [
      { value: "14.6×", label: "Turn-1 Token Reduction", trend: "up" },
      { value: "95.0%", label: "Top-1 Tool Routing", trend: "up" },
      { value: "100%", label: "Local 1.7B Live Pass" },
    ],
    coda:
      "When tool routing is mathematical instead of brute-forced into a giant context window, even a 1.7B local model becomes fast, predictable, and genuinely autonomous.",
    links: {
      github: "https://github.com/aswin402/zenko",
    },
  },
  {
    slug: "zdoctor",
    number: "02",
    eyebrow: "Polyglot Static Analyzer",
    brand: "ZDOCTOR",
    title: "zdoctor Code Health Engine",
    summary:
      "1.5 MB offline native Blood analyzer auditing 7 stacks across 13 parallel engines and 58 string-aware rules with SARIF and MCP output.",
    image: "/projects/cutout/zdoctor.webp",
    titleVariant: "sans",
    layout: "left",
    tags: ["#BLOOD", "#SARIF-2.1", "#CI/CD", "#MCP", "#OFFLINE"],
    platform: "1.5 MB Native CLI · GitHub Code Scanning · MCP Stdio Server",
    role: "Creator & Systems Engineer",
    wins: "7 Stacks · 13 Parallel Engines · 58 Rules · 6.83× Warm Speedup",
    ink: "#ff8c42",
    statColor: "#ff8c42",
    intro:
      "ZDOCTOR — a 1.5 MB 100% offline native Blood static analyzer auditing 7 stacks (React, Flutter, Python, Rust, Bun, Hono, Blood) by orchestrating 13 parallel ecosystem tools and 58 string/comment-aware rules into deterministic 0–100 health scores.",
    chapters: [
      {
        title: "Polyglot Diagnostics at Native Speed",
        blocks: [
          {
            side: "right",
            kicker: "Unified CI & AI-Agent Verification Across 7 Languages",
            text: "Polyglot monorepos scatter lint, typecheck, and security checks across incompatible tools. zdoctor unifies 13 native analyzers behind one deterministic 0–100 score, hunk-level git diffs, and MCP tooling.",
            visualType: "flow-deadend",
            flow: ["Git Diff Hunks", "13 Parallel Engines", "SARIF + 0–100 Score"],
          },
          {
            side: "left",
            points: [
              {
                kicker: "Fast-Stat Caching & Hunk-Level Git Scoping",
                text: "Delivers a 6.83× warm speedup via stat fingerprinting and supports --diff HEAD contextual scoping so post-edit checks complete in milliseconds.",
              },
              {
                kicker: "58 String/Comment-Aware Built-In Rules + Safe --fix",
                text: "Avoids false positives inside comments and string literals while providing safe automated fixes, NEEDEDFIX checklists, and Kurohi HTML reports.",
              },
              {
                kicker: "Native SARIF 2.1.0 & MCP Stdio Server",
                text: "Plugs directly into GitHub Code Scanning pipelines and AI coding agents via zero-config stdio MCP tools (zdoctor_scan, zdoctor_detect, zdoctor_explain).",
              },
            ],
            visualType: "reel-3d",
            screens: [
              {
                title: "7 Stacks",
                subtitle: "React · Rust · Blood · Flutter",
                metric: "1.5 MB Bin",
                tone: "#1f171a",
              },
              {
                title: "Fast-Stat Cache",
                subtitle: "Incremental Fingerprints",
                metric: "6.83× Fast",
                tone: "#1a1315",
              },
              {
                title: "58 Built-in Rules",
                subtitle: "String & Comment Aware",
                metric: "0–100 Gate",
                tone: "#1f171a",
              },
              {
                title: "SARIF + MCP",
                subtitle: "CI & Agent Native",
                metric: "100% Local",
                tone: "#1a1315",
              },
            ],
          },
          {
            side: "right",
            kicker: "Kurohi Audit Reports & Deterministic CI Gates",
            text: "Every scan emits prioritized Highest-Impact Fixes, machine-readable JSON/SARIF, and dark/light Kurohi HTML audit dashboards ready for pull requests.",
            visualType: "design-system-wall",
          },
        ],
      },
    ],
    stats: [
      { value: "6.83×", label: "Warm Cache Speedup", trend: "up" },
      { value: "58", label: "String-Aware Rules" },
      { value: "7", label: "Supported Tech Stacks" },
    ],
    coda:
      "Fast, offline, deterministic health scoring turns code quality from a slow CI afterthought into an instant reflex for both humans and coding agents.",
    links: {
      github: "https://github.com/aswin402/zdoctor",
    },
  },
  {
    slug: "kakera",
    number: "03",
    eyebrow: "Deterministic Context Compiler",
    brand: "KAKERA",
    title: "Kakera Context Compiler",
    summary:
      "Zero-LLM CodeGraph and Stack-Graph symbol compiler in Blood with Tarjan SCC coupling analysis and AES-256-GCM hypergraph memory.",
    image: "/projects/cutout/kakera.webp",
    titleVariant: "anton",
    layout: "right",
    tags: ["#BLOOD", "#GRAPHRAG", "#AES-256-GCM", "#MCP", "#DAG"],
    platform: "Zero-Dep Native Engine · 84-Tool Progressive MCP Server",
    role: "Systems & Compiler Engineer",
    wins: "88.9% Schema Cut · 32.9%–46.1% Wire Compression · 90 Benchmarks",
    ink: "#d95b16",
    statColor: "#ff8c42",
    intro:
      "KAKERA — a zero-dependency deterministic context compiler and CodeGraph engine built natively in Blood 0.0.24, combining Stack-Graph symbol resolution, Tarjan SCC cycle/coupling analysis, bi-temporal hypergraph memory, and Merkle-verified AES-256-GCM persistence.",
    chapters: [
      {
        title: "Zero-LLM Deterministic Code Intelligence",
        blocks: [
          {
            side: "right",
            kicker: "Exact Symbol Graphs & Merkle-Verified Hypergraph Memory",
            text: "Instead of burning LLM tokens on blind grep loops, Kakera compiles exact cross-file symbol dependency graphs, detects cyclic coupling with Tarjan SCC, and persists tamper-evident AES-256-GCM memory snapshots.",
            visualType: "ar-deck",
            screens: [
              {
                title: "Stack-Graph",
                subtitle: "Deterministic Symbol Resolution",
                metric: "Zero LLM",
                tone: "#1f171a",
              },
              {
                title: "Tarjan SCC",
                subtitle: "Cycle & Coupling Analysis",
                metric: "O(V + E)",
                tone: "#1a1315",
              },
              {
                title: "84-Tool MCP",
                subtitle: "Progressive Disclosure",
                metric: "-88.9% Tok",
                tone: "#1f171a",
              },
              {
                title: "Wire Framing",
                subtitle: "Lossless Compact Payloads",
                metric: "-46.1% Size",
                tone: "#1a1315",
              },
            ],
          },
          {
            side: "left",
            kicker: "Verified Across a 90-Workload Benchmark Suite",
            text: "Progressive MCP disclosure slashes Turn-1 schema overhead up to 88.9%, while lossless compact wire framing shrinks structured responses by 32.9%–46.1%.",
            visualType: "hud-pipeline",
          },
        ],
      },
    ],
    stats: [
      { value: "88.9%", label: "Turn-1 Schema Overhead Cut", trend: "up" },
      { value: "46.1%", label: "Max Wire Shrinkage", trend: "up" },
      { value: "90", label: "Benchmark Workloads" },
    ],
    coda:
      "Deterministic compilers should supply exact structural truth to AI agents so language models spend tokens on reasoning, not rediscovering imports.",
    links: {
      github: "https://github.com/aswin402/kakera",
    },
  },
  {
    slug: "zstudio",
    number: "04",
    eyebrow: "Vulkan 3D CAD & Media Engine",
    brand: "ZSTUDIO",
    title: "ZStudio Vulkan Media Engine",
    summary:
      "Pure-native Vulkan PBR viewport, GPU path tracer, and 22-pass compositor exporting 25 media formats without external FFmpeg or Electron.",
    image: "/projects/cutout/zstudio.webp",
    titleVariant: "editorial",
    layout: "left",
    tags: ["#BLOOD", "#VULKAN", "#WGPU", "#3D-CAD", "#25-FORMATS"],
    platform: "Native Vulkan PBR Viewport · DSL · Transactional 5-Tool MCP",
    role: "Graphics & Systems Engineer",
    wins: "6.41× GPU Path Tracing · 4.82× Faster 1080p MP4 · SSIM ≥ 0.99986",
    ink: "#ff2414",
    statColor: "#ff2414",
    intro:
      "ZSTUDIO — a pure-Blood creative studio engine uniting a real-time Vulkan wgpu 3D PBR viewport, GPU path tracing, 7-brush sculpting, 22 GPU compositing passes, and pure-native encoding across 25 media formats controlled via a deterministic DSL and transactional 5-tool MCP server.",
    chapters: [
      {
        title: "Pure-Native GPU Rendering & 25-Format Export",
        blocks: [
          {
            side: "right",
            kicker: "Hardware-Accelerated Viewport, Path Tracing & Compositing",
            text: "Achieves 6.41× faster path tracing over CPU at 32–64 spp and 3.63×–4.82× faster 1080p MP4 compositing across 22 GPU passes at SSIM ≥ 0.99986 — all without external FFmpeg or Electron wrappers.",
            visualType: "ar-deck",
            screens: [
              {
                title: "Vulkan PBR",
                subtitle: "Real-Time 3D CAD & Sculpt",
                metric: "7 Brushes",
                tone: "#1f171a",
              },
              {
                title: "GPU Path Trace",
                subtitle: "32–64 spp Physically Based",
                metric: "6.41× CPU",
                tone: "#1a1315",
              },
              {
                title: "22 GPU Passes",
                subtitle: "1080p MP4 Compositor",
                metric: "4.82× Fast",
                tone: "#1f171a",
              },
              {
                title: "25 Native Codecs",
                subtitle: "MP4 · GLB · STEP · PSD · SVG",
                metric: "Zero Deps",
                tone: "#1a1315",
              },
            ],
          },
          {
            side: "left",
            kicker: "Deterministic DSL + Transactional 5-Tool MCP Control",
            text: "Unifies 2D vectors, SVG/Lottie, typography, watertight STEP AP214/GLB 3D CAD, FLAC audio, and H.264/FFV1 video into one reproducible pipeline for both humans and AI agents.",
            visualType: "hud-pipeline",
          },
        ],
      },
    ],
    stats: [
      { value: "6.41×", label: "GPU Path Trace Speedup", trend: "up" },
      { value: "4.82×", label: "Faster 1080p MP4", trend: "up" },
      { value: "25", label: "Pure-Native Formats" },
    ],
    coda:
      "Unifying 3D CAD, vector graphics, audio, and video under one native Vulkan engine and deterministic DSL makes programmatic media creation genuinely instant.",
    links: {
      github: "https://github.com/aswin402/zstudio",
    },
  },
];

export interface LabExperiment {
  slug: string;
  number: string;
  title: string;
  category: string;
  tag: string;
  image: string;
  github: string;
  accent: string;
  description: string;
  metric: string;
}

export const VISUAL_LAB_ITEMS: LabExperiment[] = [
  {
    slug: "zpkg",
    number: "01",
    title: "zpkg — 3-Way Drift Scaffolder",
    category: "SCAFFOLDING",
    tag: "#Blood #3WayMerge #zdocs",
    image: "/projects/cutout/zpkg.webp",
    github: "https://github.com/aswin402/zpkg",
    accent: "#ff2414",
    description:
      "Zero-hardcoded composable project scaffolder and Copier-style 3-way upstream template drift engine built natively in Blood.",
    metric: "3-WAY DRIFT",
  },
  {
    slug: "bloodytools",
    number: "02",
    title: "bloodytools — WASM Tool-Lattice",
    category: "ZERO-TRUST AI",
    tag: "#Blood #WASM #C11 #MCP",
    image: "/projects/cutout/bloodytools.webp",
    github: "https://github.com/aswin402/bloodytools",
    accent: "#ff8c42",
    description:
      "207 KB freestanding WASM/C11 mathematical tool-routing lattice, zero-trust security kernel, and progressive MCP/UTCP gateway.",
    metric: "207 KB WASM",
  },
  {
    slug: "kurohi",
    number: "03",
    title: "Kurohi — Black Fire Theme Family",
    category: "DESIGN SYSTEM",
    tag: "#TypeScript #Bun #WCAG-AAA",
    image: "/projects/cutout/kurohi.webp",
    github: "https://github.com/aswin402/kurohi",
    accent: "#ff2414",
    description:
      "Single-source OLED-black, Obsidian, Shiro, and Washi daylight theme engine powering Zed, Terax, and this portfolio with verified contrast.",
    metric: "6 VARIANTS",
  },
  {
    slug: "elara",
    number: "04",
    title: "ELARA — Offline Vocabulary App",
    category: "FLUTTER MOBILE",
    tag: "#Flutter #Drift #Riverpod #Supabase",
    image: "/projects/cutout/elara.webp",
    github: "https://github.com/aswin402/elara",
    accent: "#ffd07b",
    description:
      "Minimal editorial offline-first English vocabulary learning app built with Flutter, Drift SQLite, Riverpod, and seamless cloud sync.",
    metric: "OFFLINE SYNC",
  },
  {
    slug: "zuno",
    number: "05",
    title: "Zuno — Local Music Player + MCP",
    category: "AUDIO & MCP",
    tag: "#TypeScript #Offline #MCP",
    image: "/projects/cutout/zuno.webp",
    github: "https://github.com/aswin402/zuno",
    accent: "#ff4533",
    description:
      "Ultra-lightweight offline-first desktop music player engineered for instant playback control by both humans and AI agents via MCP.",
    metric: "MCP CONTROL",
  },
  {
    slug: "agent-wiki",
    number: "06",
    title: "agent_wiki_rs — Hypergraph Memory",
    category: "RUST GRAPHRAG",
    tag: "#Rust #Hypergraph #ZeroDep",
    image: "/projects/cutout/agent-wiki.webp",
    github: "https://github.com/aswin402/agent_wiki_rs",
    accent: "#5ee6b0",
    description:
      "Zero-dependency Rust bi-temporal hypergraph knowledge, skill, workflow, and self-improvement engine for autonomous AI agents.",
    metric: "BI-TEMPORAL",
  },
];

export const LAB_CASE_STUDIES: CaseStudy[] = [
  {
    slug: "zpkg",
    number: "05",
    eyebrow: "Composable Native Scaffolder",
    brand: "ZPKG",
    title: "zpkg 3-Way Drift Engine",
    summary:
      "Zero-hardcoded composable project scaffolder, reusable feature-brick engine, and Copier-style 3-way upstream template drift merger written natively in Blood.",
    image: "/projects/cutout/zpkg.webp",
    titleVariant: "editorial",
    layout: "right",
    tags: ["#BLOOD", "#3-WAY-MERGE", "#ZDOCS", "#MCP", "#SCAFFOLDING"],
    platform: "Native Blood CLI · Stdio MCP Server · zdocs Knowledge Engine",
    role: "Creator & Systems Architect",
    wins: "3-Way Upstream Drift · Composable Feature Bricks · Turn-1 Context",
    ink: "#ff2414",
    statColor: "#ff2414",
    intro:
      "ZPKG — a zero-hardcoded native Blood project scaffolder and Copier-style 3-way template drift engine that turns stack templates, composable feature layers, and progressive zdocs/ knowledge packs into maintainable long-lived repositories.",
    chapters: [
      {
        title: "Composable Bricks & 3-Way Upstream Sync",
        blocks: [
          {
            side: "right",
            kicker: "Problem: Copy-Pasted Boilerplates Rot the Moment You Scaffold",
            kickerTone: "red",
            text: "Traditional project generators dump files once and abandon them. When auth, linting, or CI conventions evolve upstream, every repo drifts silently and teams rebuild configs by hand.",
            visualType: "flow-deadend",
            flow: ["Base Stack", "Feature Bricks", "3-Way Drift Sync"],
          },
          {
            side: "left",
            points: [
              {
                kicker: "Deterministic 3-Way Template Merge",
                text: "Tracks exact ancestor snapshots in zpkg.json so zpkg diff and zpkg update merge upstream template improvements without overwriting local application code.",
              },
              {
                kicker: "Progressive zdocs/ Agent Knowledge Engine",
                text: "Generates Turn-1 project context (commands, paths, approved packages, invariants) accessible via CLI and native MCP tools while preserving team notes below <!-- zpkg:local -->.",
              },
              {
                kicker: "Explicit Trust Boundaries for Remote Taps",
                text: "Separates pure template rendering from executable hooks and installers so untrusted remote stacks can be inspected with zpkg show before ever executing a script.",
              },
            ],
            visualType: "reel-3d",
            screens: [
              {
                title: "zpkg new",
                subtitle: "Zero-Hardcoded Stacks",
                metric: "Native Bin",
                tone: "#1f171a",
              },
              {
                title: "zpkg apply",
                subtitle: "Composable Feature Bricks",
                metric: "Layered",
                tone: "#1a1315",
              },
              {
                title: "zpkg update",
                subtitle: "3-Way Ancestor Merge",
                metric: "Zero Clobber",
                tone: "#1f171a",
              },
              {
                title: "zdocs Engine",
                subtitle: "Turn-1 AI Agent Context",
                metric: "MCP Native",
                tone: "#1a1315",
              },
            ],
          },
        ],
      },
    ],
    stats: [
      { value: "3-Way", label: "Upstream Drift Merging", trend: "up" },
      { value: "0", label: "Hardcoded Stack Rules" },
      { value: "100%", label: "Native Blood Binary" },
    ],
    coda:
      "Scaffolding should be a living contract between upstream engineering standards and local product code — never a one-shot template copy.",
    links: {
      github: "https://github.com/aswin402/zpkg",
    },
  },
  {
    slug: "bloodytools",
    number: "06",
    eyebrow: "Zero-Trust WASM Tool Lattice",
    brand: "BLOODYTOOLS",
    title: "bloodytools WASM Kernel",
    summary:
      "207 KB freestanding WASM/C11 mathematical tool-routing lattice, capability security kernel, and progressive MCP/UTCP gateway.",
    image: "/projects/cutout/bloodytools.webp",
    titleVariant: "sans",
    layout: "left",
    tags: ["#BLOOD", "#WASM", "#C11", "#ZERO-TRUST", "#MCP"],
    platform: "207 KB Freestanding WASM · C11 Security Kernel · MCP/UTCP Gateway",
    role: "Systems & Security Engineer",
    wins: "207 KB Freestanding Binary · Lattice Routing · Zero-Trust Sandbox",
    ink: "#ff8c42",
    statColor: "#ff8c42",
    intro:
      "BLOODYTOOLS — a 207 KB freestanding WASM and C11 mathematical tool-routing lattice paired with a zero-trust capability kernel and progressive MCP/UTCP gateway designed for safe, minimal-overhead autonomous tool invocation.",
    chapters: [
      {
        title: "Freestanding Mathematical Tool Routing",
        blocks: [
          {
            side: "right",
            kicker: "Sub-Millisecond Routing Inside a 207 KB Freestanding Footprint",
            kickerTone: "red",
            text: "Replaces heavyweight Python/Node MCP routers with a freestanding WASM/C11 lattice that scores, filters, and gates agent tool calls deterministically before a single parameter reaches host execution.",
            visualType: "screens-stack",
            cue: "207 KB FREESTANDING WASM",
            cueRed: true,
            screens: [
              {
                title: "Lattice Index",
                subtitle: "Algebraic Tool Ranking",
                metric: "Deterministic",
                tone: "#1f171a",
              },
              {
                title: "Policy Kernel",
                subtitle: "Capability Verification",
                metric: "Zero Trust",
                tone: "#1a1315",
              },
              {
                title: "MCP / UTCP",
                subtitle: "Progressive Gateway",
                metric: "207 KB",
                tone: "#1f171a",
              },
            ],
          },
          {
            side: "left",
            points: [
              {
                kicker: "Freestanding C11 & WebAssembly Core",
                text: "Compiles without libc or runtime bloat so the exact same routing and policy kernel embeds in browsers, native CLI hosts, and sandboxed microVMs.",
              },
              {
                kicker: "Progressive Schema Disclosure",
                text: "Surfaces only mathematically matched tools per turn across MCP and UTCP transports, cutting prompt bloat while blocking unauthorized capability escalation.",
              },
            ],
            visualType: "hud-pipeline",
          },
        ],
      },
    ],
    stats: [
      { value: "207 KB", label: "Freestanding WASM Core", trend: "up" },
      { value: "0", label: "External Runtime Deps" },
      { value: "2", label: "Native Protocols (MCP + UTCP)" },
    ],
    coda:
      "Security and tool selection belong in a verifiable, tiny mathematical kernel — not ad-hoc regex filters bolted onto an LLM wrapper.",
    links: {
      github: "https://github.com/aswin402/bloodytools",
    },
  },
  {
    slug: "kurohi",
    number: "07",
    eyebrow: "Black Fire Editorial Design System",
    brand: "KUROHI",
    title: "Kurohi Theme Architecture",
    summary:
      "Single-source OLED-black, Obsidian, Shiro, and Washi daylight theme compiler powering Zed, Terax, and this portfolio with verified WCAG-AAA contrast.",
    image: "/projects/cutout/kurohi.webp",
    titleVariant: "editorial",
    layout: "right",
    tags: ["#TYPESCRIPT", "#BUN", "#WCAG-AAA", "#ZED", "#DESIGN-SYSTEM"],
    platform: "Single-Source Token Compiler · 6 Verified Dark & Light Variants",
    role: "Design Systems Architect",
    wins: "6 Coordinated Variants · WCAG-AAA Verified · Cross-Tool Token Sync",
    ink: "#ff2414",
    statColor: "#ff2414",
    intro:
      "KUROHI — a Japanese neo-traditional Black Fire color architecture compiling 6 calibrated surfaces (OLED Black, Obsidian, Sumi, Shiro, Washi Daylight, and Ember Accent) from one canonical token source into Zed, terminal emulators, documentation, and web interfaces.",
    chapters: [
      {
        title: "One Token Truth Across Editors & Web",
        blocks: [
          {
            side: "right",
            kicker: "Obsidian Warmth & Washi Daylight Without Sterile Greys",
            text: "Every dark neutral carries calibrated warm-crimson charcoal undertones (#0c090a → #1f171a), paired with vintage washi paper daylight tokens (#f5efea / #fcfafa) and verified WCAG contrast across code, prose, and UI chrome.",
            visualType: "design-system-wall",
          },
          {
            side: "left",
            points: [
              {
                kicker: "Automated Contrast & Semantic Palette Verification",
                text: "Compiled via Bun/TypeScript scripts that validate foreground/background luminance ratios for syntax scopes, diagnostics, and interactive focus states.",
              },
              {
                kicker: "Unified Visual DNA Across Products",
                text: "Drives Zed editor themes, Kurohi HTML audit dashboards in zdoctor, README identity banners, and this portfolio's live circular-blur dark/light switch.",
              },
            ],
            visualType: "ar-deck",
            screens: [
              {
                title: "Obsidian #0c090a",
                subtitle: "Warm Dark Primary Surface",
                metric: "WCAG AAA",
                tone: "#140f11",
              },
              {
                title: "Washi #f5efea",
                subtitle: "Vintage Paper Daylight",
                metric: "Zero Glare",
                tone: "#1f171a",
              },
              {
                title: "Blood #ff2414",
                subtitle: "Primary Crimson Accent",
                metric: "Ember Scale",
                tone: "#140f11",
              },
              {
                title: "6 Targets",
                subtitle: "Zed · Terminal · Web · Docs",
                metric: "1 Source",
                tone: "#1f171a",
              },
            ],
          },
        ],
      },
    ],
    stats: [
      { value: "6", label: "Calibrated Theme Variants" },
      { value: "AAA", label: "Contrast Verification", trend: "up" },
      { value: "1", label: "Canonical Token Source" },
    ],
    coda:
      "A single disciplined color system turns editors, CLIs, docs, and web applications into one unmistakably cohesive engineering signature.",
    links: {
      github: "https://github.com/aswin402/kurohi",
    },
  },
  {
    slug: "elara",
    number: "08",
    eyebrow: "Offline-First Mobile Product",
    brand: "ELARA",
    title: "ELARA Vocabulary Engine",
    summary:
      "Minimal editorial offline-first English vocabulary learning app built with Flutter, Drift SQLite, Riverpod, and seamless Supabase cloud sync.",
    image: "/projects/cutout/elara.webp",
    titleVariant: "editorial",
    layout: "left",
    tags: ["#FLUTTER", "#DRIFT-SQLITE", "#RIVERPOD", "#SUPABASE", "#OFFLINE"],
    platform: "Cross-Platform Flutter App · Local Drift SQLite · Supabase Sync",
    role: "Mobile & Full-Stack Engineer",
    wins: "100% Offline-First · Instant Local Search · Editorial Reading UX",
    ink: "#d98218",
    statColor: "#ffd07b",
    intro:
      "ELARA — a calm, minimal editorial English vocabulary trainer crafted in Flutter with local-first Drift SQLite storage, Riverpod reactive state architecture, spaced repetition scheduling, and automatic conflict-safe cloud sync via Supabase.",
    chapters: [
      {
        title: "Calm Editorial UX Backed by Offline-First Sync",
        blocks: [
          {
            side: "right",
            kicker: "Zero-Latency Local Reads with Background Cloud Continuity",
            text: "Language study fails when loading spinners interrupt daily habits. ELARA writes every word, mastery state, and review interval directly to local Drift SQLite first, synchronizing seamlessly to Supabase whenever connectivity returns.",
            visualType: "reel-3d",
            screens: [
              {
                title: "Daily Deck",
                subtitle: "Spaced Repetition Queue",
                metric: "0ms Load",
                tone: "#1f171a",
              },
              {
                title: "Drift SQLite",
                subtitle: "Typed Local Persistence",
                metric: "Offline 100%",
                tone: "#1a1315",
              },
              {
                title: "Riverpod",
                subtitle: "Reactive State Graph",
                metric: "60 FPS",
                tone: "#1f171a",
              },
              {
                title: "Supabase Sync",
                subtitle: "Multi-Device Continuity",
                metric: "Auto Merge",
                tone: "#1a1315",
              },
            ],
          },
          {
            side: "left",
            points: [
              {
                kicker: "Editorial Typography Over Gamified Clutter",
                text: "Strips away noisy streaks and cartoon popups in favor of crisp definitions, etymology context, usage sentences, and rapid gesture review.",
              },
              {
                kicker: "Type-Safe Reactive Mobile Architecture",
                text: "Combines compile-time Drift SQL queries with scoped Riverpod providers for predictable state rebuilds and zero UI jank on mid-range Android devices.",
              },
            ],
            visualType: "flow-deadend",
            flow: ["Local Drift Write", "Instant UI Update", "Supabase Delta Sync"],
          },
        ],
      },
    ],
    stats: [
      { value: "100%", label: "Offline Availability", trend: "up" },
      { value: "60", label: "FPS Fluid Interactions" },
      { value: "0ms", label: "Local Review Latency" },
    ],
    coda:
      "Great learning software respects attention: instant offline response, clear typography, and invisible background sync.",
    links: {
      github: "https://github.com/aswin402/elara",
    },
  },
  {
    slug: "zuno",
    number: "09",
    eyebrow: "Offline Audio & Agent Control",
    brand: "ZUNO",
    title: "Zuno Local Music Player",
    summary:
      "Ultra-lightweight offline-first desktop music player engineered for instant local library playback by both humans and AI coding agents via MCP.",
    image: "/projects/cutout/zuno.webp",
    titleVariant: "sans",
    layout: "right",
    tags: ["#TYPESCRIPT", "#OFFLINE-AUDIO", "#MCP", "#DESKTOP"],
    platform: "Offline Desktop Music Player · Native MCP Playback Server",
    role: "Creator & Full-Stack Engineer",
    wins: "Zero Cloud Lock-In · Native MCP Control · Instant Library Index",
    ink: "#ff4533",
    statColor: "#ff4533",
    intro:
      "ZUNO — an ultra-lightweight, zero-subscription offline music player built for developers who own their local audio files, pairing fast waveform/metadata indexing with a first-class Model Context Protocol server so AI assistants can queue, search, and control focus soundtracks natively.",
    chapters: [
      {
        title: "Human-First Playback Meets Agent-Native MCP",
        blocks: [
          {
            side: "right",
            kicker: "Own Your Library, Control It from Keyboard or Agent",
            text: "Streams local audio directly off disk with minimal RAM overhead while exposing clean MCP tools for track search, mood-based queuing, playback state, and playlist curation without leaving the terminal.",
            visualType: "screens-stack",
            cue: "LOCAL AUDIO + MCP",
            cueRed: false,
            screens: [
              {
                title: "Local Index",
                subtitle: "Instant Tag & Art Scan",
                metric: "100% Local",
                tone: "#1f171a",
              },
              {
                title: "Playback Engine",
                subtitle: "Gapless Queue & EQ",
                metric: "Low RAM",
                tone: "#1a1315",
              },
              {
                title: "MCP Server",
                subtitle: "Agent Queue & Search",
                metric: "Stdio API",
                tone: "#1f171a",
              },
            ],
          },
          {
            side: "left",
            points: [
              {
                kicker: "Zero Telemetry & Instant Startup",
                text: "No Electron bloat or account walls — opens straight into your local folders with crisp album metadata and keyboard-first transport controls.",
              },
              {
                kicker: "First-Class MCP Automation",
                text: "Lets AI coding workflows trigger deep-work playlists, skip tracks, or query currently playing metadata via structured MCP tool calls.",
              },
            ],
            visualType: "hud-pipeline",
          },
        ],
      },
    ],
    stats: [
      { value: "100%", label: "Offline Local Playback", trend: "up" },
      { value: "0", label: "Subscriptions or Ads" },
      { value: "MCP", label: "Native Agent Control" },
    ],
    coda:
      "Local-first desktop tools become dramatically more useful when they expose clean structured protocols for both hands-on UX and agent automation.",
    links: {
      github: "https://github.com/aswin402/zuno",
    },
  },
  {
    slug: "agent-wiki",
    number: "10",
    eyebrow: "Bi-Temporal Rust GraphRAG",
    brand: "AGENT_WIKI_RS",
    title: "agent_wiki_rs Hypergraph",
    summary:
      "Zero-dependency Rust bi-temporal hypergraph knowledge, skill, workflow, and self-improvement engine for autonomous AI agents.",
    image: "/projects/cutout/agent-wiki.webp",
    titleVariant: "anton",
    layout: "left",
    tags: ["#RUST", "#HYPERGRAPH", "#GRAPHRAG", "#ZERO-DEP", "#AI-MEMORY"],
    platform: "Zero-Dependency Rust Crate & CLI · Bi-Temporal Knowledge Store",
    role: "Systems & AI Memory Engineer",
    wins: "Bi-Temporal Versioning · Hyperedge Queries · Zero External Deps",
    ink: "#10b981",
    statColor: "#5ee6b0",
    intro:
      "AGENT_WIKI_RS — a zero-dependency Rust bi-temporal hypergraph knowledge engine enabling autonomous AI agents to store multi-entity relations, track when facts became true versus when they were learned, and distill validated skills across sessions.",
    chapters: [
      {
        title: "Bi-Temporal Hypergraph Memory in Pure Rust",
        blocks: [
          {
            side: "right",
            kicker: "Beyond Flat Vector Chunks: Time-Aware Multi-Entity Relations",
            text: "Flat vector stores lose causal structure and overwrite history when requirements evolve. agent_wiki_rs models n-ary hyperedges stamped with both valid-time and transaction-time axes so agents can audit exact historical state.",
            visualType: "ar-deck",
            screens: [
              {
                title: "Hyperedges",
                subtitle: "N-Ary Entity Relations",
                metric: "Pure Rust",
                tone: "#1f171a",
              },
              {
                title: "Bi-Temporal",
                subtitle: "Valid-Time × Tx-Time",
                metric: "Time Travel",
                tone: "#1a1315",
              },
              {
                title: "Skill Distiller",
                subtitle: "Validated Playbook Memory",
                metric: "Self-Evolve",
                tone: "#1f171a",
              },
              {
                title: "Zero Deps",
                subtitle: "Single Embeddable Engine",
                metric: "0 Crates",
                tone: "#1a1315",
              },
            ],
          },
          {
            side: "left",
            points: [
              {
                kicker: "Deterministic Subgraph Retrieval",
                text: "Resolves focused neighborhoods, skill prerequisites, and workflow lineage in microseconds without spinning up external graph databases.",
              },
              {
                kicker: "Closed-Loop Self-Improvement",
                text: "Links execution outcomes back to stored heuristics and workflows so agents promote proven procedures and retire stale assumptions cleanly.",
              },
            ],
            visualType: "flow-deadend",
            flow: ["Session Trace", "Bi-Temporal Hyperedge", "Validated Skill"],
          },
        ],
      },
    ],
    stats: [
      { value: "0", label: "External Crate Dependencies" },
      { value: "2D", label: "Bi-Temporal Time Axes", trend: "up" },
      { value: "N-Ary", label: "Hypergraph Relations" },
    ],
    coda:
      "Reliable agent memory needs time, provenance, and multi-way structure — compiled down to a fast zero-dependency Rust core.",
    links: {
      github: "https://github.com/aswin402/agent_wiki_rs",
    },
  },
];

export const ALL_CASE_STUDIES: CaseStudy[] = [
  ...CASE_STUDIES,
  ...LAB_CASE_STUDIES,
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
    code: "SYS_01",
    name: "Systems & Native Engines",
    role: "Zero-Dep Binaries · WASM · Compilers · GPU",
    status: "NATIVE_CORE",
    metric: "Rust · Blood (0.0.24) · C · C++ · Vulkan/wgpu",
  },
  {
    code: "WEB_02",
    name: "Frontend & Cross-Platform",
    role: "Type-Safe Web · Desktop · Mobile Interfaces",
    status: "UI_CRAFT",
    metric: "React 19 · Next.js · Flutter · Tauri v2 · Three.js",
  },
  {
    code: "API_03",
    name: "Backend & Data Persistence",
    role: "High-Speed APIs · WAL/FTS5 · Relational ORMs",
    status: "FULLSTACK",
    metric: "Bun · Hono · FastAPI · PostgreSQL · SQLite · Prisma",
  },
  {
    code: "CLD_04",
    name: "Cloud, IaC & DevOps",
    role: "Enterprise Cloud Security & Automated Pipelines",
    status: "INFRA_OPS",
    metric: "Azure · AWS · Kubernetes · Terraform · Docker",
  },
  {
    code: "AI_05",
    name: "AI Runtimes & MCP",
    role: "Local SLMs · Constrained Decoding · CodeGraphs",
    status: "AGENT_OS",
    metric: "MCP · llama.cpp · GBNF · GraphRAG · Tokio · Zod",
  },
  {
    code: "SEC_06",
    name: "Zero-Trust & Verification",
    role: "Encrypted Secret Vaults · Deterministic CI Gates",
    status: "VERIFIED",
    metric: "ChaCha20-Poly1305 · AES-256-GCM · SARIF 2.1.0",
  },
];
