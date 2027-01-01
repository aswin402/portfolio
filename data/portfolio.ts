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
