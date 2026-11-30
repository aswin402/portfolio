# Changelog

All notable changes to **Aswin Vishal A — Developer Portfolio** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-11-30

### Added
- **Interactive 3D Hero Stage (`HeroCarousel3D`)**: Built a Three.js 360° rotating cylinder of 13 procedural canvas cards, curved 3D headline typing animation, drag-to-spin momentum, and optical edge-blur lenses.
- **4-View Vector Character Turnaround (`HeroCharacterSVG`)**: Created 4 crisp multi-layer pure vector SVG assets (`aswin-front.svg`, `aswin-left.svg`, `aswin-right.svg`, `aswin-back.svg`) synced to the 3D scene center with natural blinking, breathing motion, pointer parallax, horizontal drag turnaround, and double-click 360° sweep.
- **Custom Minimal `AV` Monogram**: Designed an original geometric `AV` monogram (`viewBox="0 0 27 22"`) and applied it across the fixed header mask, 3-part animated `IntroLoader`, About emblem, interactive 2-part hover-split `SiteFooter`, and standalone `public/logo.svg`.
- **Sticky Double-Hairline Case Studies (`CaseStack` & `CaseVisuals`)**: Implemented full-viewport framed case study cards and deep-dive routes (`/design/[slug]`) for:
  - **01 — Secu Device Security App (`secu-flutter`)**: Offline-capable Flutter & Dart lost-device locator via registered phone number.
  - **02 — Art Gallery Full-Stack Web (`art-gallery-web`)**: `NEXT.JS_CRUD_with_HONO` built with Next.js, Hono, Bun, Prisma ORM, and PostgreSQL.
  - **03 — Art Gallery Flutter App (`art-gallery-flutter`)**: `artgallery_FlutterApp` cross-platform Android & Web art gallery application.
- **Skills & Build Lab (`LabPanel`)**: Added interactive monochrome ASCII HUD canvas, 6 selectable engineering focus nodes, and a 6-category technical skills breakdown.
- **Resume-Aligned About & Contact (`AboutPanel` & `/api/contact`)**: Populated real profile bio, contact details (`aswinvishal402@gmail.com`, `+91 93845 14564`, GitHub, LinkedIn), 6-group Technical Skills matrix, and Zod-validated contact dispatch API with optional Nodemailer SMTP forwarding.
- **Documentation & Repository Hygiene**: Added `.env.example`, updated `.gitignore`, created `CHANGELOG.md`, and wrote a complete `README.md` with architecture tree, live preview screenshot, and deployment instructions.

### Changed
- **Monochrome Black Palette**: Locked the entire portfolio strictly to pure black, white, and neutral monochrome tones across global CSS tokens, 3D carousel textures, case study mockups, Lab visuals, and About sections.
- **Clean Hero Framing**: Removed the bottom turnaround preset pill HUD (`FRONT / LEFT / BACK / RIGHT / SPIN`) and header theme color dots to keep the hero and navigation uncluttered.
- **Streamlined Package & Manifest Metadata**: Updated `package.json` and `onpkg.json` to match the portfolio structure and removed unused database scripts.

### Fixed
- **Vertical Scroll Freeze Across Sections & Tab Switches**:
  - Removed `h-full` from `<html>` in `app/layout.tsx` so `document.documentElement` height updates dynamically instead of staying locked to `100vh`.
  - Enabled `naiveDimensions: true`, `anchors: true`, and a `document.body` `ResizeObserver` in `useLenisScroll` (`hooks/useS0Engine.ts`) plus post-commit `lenis.resize()` in `PortfolioShell.tsx` so Lenis scroll limits never get stuck when switching between **About**, **Lab**, **Work**, and opened case studies.
  - Updated `HeroCarousel3D` wheel handling to intercept strictly horizontal trackpad gestures (`absX > 2 && absX > absY * 1.5`) or Shift+wheel instead of blocking vertical scrolling on slight horizontal drift.
  - Switched `.carousel-canvas` from `touch-action: none` to `touch-action: pan-y` and added touch axis-locking to `HeroCharacterSVG` so vertical touch swipes scroll smoothly.
  - Added `html.lenis { scroll-behavior: auto !important; }` to prevent native smooth-scroll conflicts with Lenis.
- **3D Curved Hero Text Centering**: Fixed `createTextCanvasTexture` in `HeroCarousel3D.tsx` to measure text metrics after setting `ctx.textAlign = "center"`, preventing left-half clipping on curved 3D titles.
- **About Biography Entrance Opacity**: Replaced main-thread `color` keyframe animation on `.about-panel__text-col` with pure GPU-composited opacity/transform animation (`about-panel-rise-in`).
- **Next.js 16 Turbopack Manifest Stability**: Configured `turbopack.root` in `next.config.ts` and cleaned stale `.next` caches to resolve React Client Manifest resolution issues in dev mode.

### Removed
- Removed unused starter template API routes (`app/api/auth`, `app/api/posts`, `app/api/db/seed`), Prisma/Redis/S3/Cron/JWT/Docker boilerplate (`prisma/`, `docker-compose.yml`, `instrumentation.ts`, unused `lib/*` and `hooks/*`), and unused Zustand/React Query provider wrapper (`components/providers.tsx`, `store/`, `types/`).
- Removed obsolete pre-redesign prototype components (`components/HeroSection.tsx`, `ProjectShowcase.tsx`, `AboutAndContact.tsx`, `VisualLab.tsx`, `TechStack.tsx`, `Navbar.tsx`, `ThemeToggle.tsx`, `HUDFrame.tsx`, `AnimatedWord.tsx`, `components/ui/`).
- Removed unused starter assets (`assets/`, `src/`, `public/*.svg` defaults, `public/characters/hero-character.webp`, `public/characters/glasses.webp`).
- Deleted unwanted/redundant markdown files (`AGENTS.md`, `CLAUDE.md`, `design.md`, `docs/`, `onpkg_docs/`).
