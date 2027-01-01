<a id="readme-top"></a>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.jpg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.jpg">
  <img alt="Aswin Vishal — Systems, Full-Stack & AI Software Engineer Portfolio" src="./assets/hero-dark.jpg" width="100%">
</picture>

<br /><br />

[![Live Demo][demo-shield]][demo-url]
[![Stack][stack-shield]][quickstart-url]
[![Kurohi Theme][theme-shield]][theme-url]
[![Stars][stars-shield]][stars-url]
[![License][license-shield]][license-url]

</div>

---

### Japanese Neo-Traditional Craft Meets 3D WebGL & Systems Engineering

> *Most developer portfolios drown real engineering work in generic card templates, badge clutter, and stock vectors. This portfolio stages 13 shipped repositories as hand-inked Japanese Neo-Traditional emblems inside a zero-flash Kurohi Obsidian and Washi editorial showcase.*

**Aswin Vishal A — Portfolio** is an interactive software engineering portfolio built with **Next.js 16**, **React 19**, **Three.js**, **Lenis**, and **Tailwind CSS v4**. Every emblem, case study, and technical entry maps directly to shipped open-source systems across **Rust**, **Blood**, **TypeScript**, **Flutter**, **Vulkan**, and **MCP**.

---

## Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>3D WebGL Showcase &amp; 13 GitHub-Faithful Emblems</h3>
      <p>Interactive 360-degree Three.js card cylinder with procedural 2D canvas textures, optical edge-blur lenses, curved 3D typography, drag-to-spin physics, and 13 transparent Japanese Neo-Traditional ink-and-watercolor emblems matching each project's real GitHub brand identity.</p>
    </td>
    <td width="50%" valign="top">
      <h3>8-Angle Flat-Anime 360-Degree Avatar Turnaround</h3>
      <p>Crisp flat-anime character anchored pixel-for-pixel inside the 3D ring using an 8-angle sequence (<code>000</code>–<code>315</code> degrees) with horizontal drag rotation, double-click 360-degree spin, idle breathing, and zero WebGL shading distortion.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Kurohi Obsidian &amp; Washi Zero-Flash Theme Engine</h3>
      <p>Official dark (<code>#0c090a</code> Obsidian) and light (<code>#f5efea</code> Washi) tokens synced from <code>aswin402/kurohi</code>, pre-hydrated via <code>public/kurohi/theme-init.js</code> before first paint alongside theme-adaptive borderless <code>AV</code> Enso marks.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Editorial Case Stack, Lab &amp; Direct Contact API</h3>
      <p>Full-viewport sticky case studies for <strong>Zenko</strong>, <strong>zdoctor</strong>, <strong>Kakera</strong>, and <strong>ZStudio</strong>, an interactive 6-project Build Lab, a resume-aligned About &amp; Skills workspace, and a Zod-validated <code>POST /api/contact</code> route with optional Nodemailer SMTP dispatch.</p>
    </td>
  </tr>
</table>

<div align="center">
  <img src="./public/preview.png" alt="Aswin Vishal Portfolio Preview — Kurohi Obsidian Dark Theme" width="96%">
  <br />
  <sub>Kurohi Obsidian hero stage featuring the 3D WebGL emblem ring, 8-angle flat-anime avatar turnaround, and borderless AV monogram header.</sub>
</div>

---

## Quick Start

### Human Quick Start (30 Seconds)

```sh
git clone https://github.com/aswin402/aswin402.github.io.git
cd aswin402.github.io
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). The portfolio runs out of the box with zero required environment variables.

> [!TIP]
> All profile data, hero cycle words, 13 carousel projects, 4 flagship case studies, 6 Lab entries, and 6 skill categories live in a single typed file: [`data/portfolio.ts`](./data/portfolio.ts).

### For AI Coding Agents & LLMs

> [!NOTE]
> **Agent Entrypoint:** Before editing this repository, inspect [`onpkg.json`](./onpkg.json), [`data/portfolio.ts`](./data/portfolio.ts) (content single source of truth), [`components/s0/PortfolioShell.tsx`](./components/s0/PortfolioShell.tsx) (shell, History API routing & theme store), and [`app/globals.css`](./app/globals.css) (Kurohi Obsidian & Washi design tokens).

**One-Line Setup Prompt** *(paste into Claude Code, Antigravity, or Cursor)*:

```text
Inspect onpkg.json, data/portfolio.ts, and components/s0/PortfolioShell.tsx; install dependencies with bun install; verify with next build, eslint, and zdoctor . --diff HEAD --scope contextual --no-md before reporting changes.
```

---

## Architecture & Execution Pipeline

```mermaid
flowchart LR
    A["Pre-Paint Theme Script<br/>public/kurohi/theme-init.js"] --> B["PortfolioShell + Lenis<br/>SPA Tabs & History Sync"]
    B --> C["Hero Stage<br/>Three.js Ring + 8-Angle Avatar"]
    B --> D["Editorial Views<br/>CaseStack · Lab · About"]
    D --> E[("Contact API<br/>Zod + Nodemailer SMTP")]
```

| Stage | Module | Strategy |
| :--- | :--- | :--- |
| Pre-Paint Theme | `public/kurohi/theme-init.js` | Applies saved `Dark` (`Kurohi Obsidian`) or `Light` (`Kurohi Washi`) theme class and variables before React hydration to prevent white-flash flicker. |
| Shell & Scroll Engine | `PortfolioShell.tsx` + `useS0Engine.ts` | Synchronizes `/`, `/design`, `/design/[slug]`, `/lab`, and `/about` via History API, Lenis smooth scrolling, and `useSyncExternalStore` theme state. |
| 3D Ring & Avatar | `HeroCarousel3D.tsx` + `HeroCharacterSVG.tsx` | Renders 13 transparent project cutouts onto procedural 2D canvases wrapped around a Three.js cylinder around an 8-angle (`000`–`315`) flat-anime turnaround. |
| Case Stack & Lab | `CaseStack.tsx` + `LabPanel.tsx` + `AboutPanel.tsx` | Typographically driven editorial layouts using transparent cutouts without card-in-card nesting, pill badges, or decorative HUD chrome. |
| Contact Dispatch | `app/api/contact/route.ts` + `lib/mailer.ts` | Validates payloads with Zod, HTML-escapes user content, logs via Pino, and conditionally dispatches email when `SMTP_USER` and `SMTP_PASS` are present. |

---

## Configuration & Secrets Contract

> [!CAUTION]
> Never commit real SMTP passwords, app passwords, or personal credentials to version control. Configure secrets via `.env.local` locally or encrypted environment variables in your deployment provider.

| Environment Variable | Type | Default | Sensitive | Validation / Notes |
| :--- | :---: | :--- | :---: | :--- |
| `SMTP_HOST` | `string` | `smtp.mailtrap.io` | No | Optional SMTP relay hostname (e.g. `smtp.gmail.com`). |
| `SMTP_PORT` | `number` | `2525` | No | SMTP port (`465` automatically enables `secure: true` TLS). |
| `SMTP_USER` | `string` | *(empty)* | Yes | Required alongside `SMTP_PASS` to activate live email sending. |
| `SMTP_PASS` | `string` | *(empty)* | Yes | SMTP password or provider app password. |
| `MAIL_FROM` | `string` | `aswinvishal402@gmail.com` | No | Envelope sender address passed to Nodemailer. |
| `CONTACT_TO_EMAIL` | `string` | `aswinvishal402@gmail.com` | No | Destination inbox for `/api/contact` messages (falls back to `MAIL_FROM`). |

---

## Deep-Dive Accordion

<details>
<summary><strong>Routes &amp; Directory Structure</strong></summary>
<br />

| Route | Purpose |
| :--- | :--- |
| `/` | Primary portfolio experience (Intro Loader, 3D Hero, Sticky Case Stack, Curtain Footer) |
| `/design` | Work showcase view synced via History API |
| `/design/[slug]` | Direct case study deep dive (`zenko`, `zdoctor`, `kakera`, `zstudio`) |
| `/lab` | Interactive 6-project Build Lab and 6-domain Technical Capabilities matrix |
| `/about` | Biography, AV Enso mark, experience, skills, contact links, and direct message form |
| `POST /api/contact` | Zod-validated inquiry handler with optional Nodemailer SMTP delivery |

```text
├── app/
│   ├── about/page.tsx                # About, experience, skills & contact route
│   ├── api/contact/route.ts          # Zod-validated contact dispatch API
│   ├── design/
│   │   ├── page.tsx                  # Work view & 3D showcase route
│   │   └── [slug]/page.tsx           # Direct deep-dive case study route
│   ├── lab/page.tsx                  # Interactive Lab & systems matrix route
│   ├── globals.css                   # Kurohi Obsidian & Washi tokens + motion
│   ├── layout.tsx                    # Root layout, fonts & pre-paint theme init
│   └── page.tsx                      # Entry route rendering PortfolioShell
├── assets/
│   ├── hero-dark.jpg                 # Kurohi Obsidian panoramic README banner
│   ├── hero-light.jpg                # Kurohi Washi panoramic README banner
│   ├── logo.png                      # Japanese Neo-Traditional AV Enso crest
│   └── footer-kurohi-sumie-waves-*.png
├── components/s0/
│   ├── AboutPanel.tsx                # Bio, AV crest, skills & contact form
│   ├── CaseStack.tsx                 # Sticky framed case studies & deep dives
│   ├── CaseVisuals.tsx               # Editorial case artwork & architecture views
│   ├── HeroCarousel3D.tsx            # Three.js WebGL ring & curved 3D typography
│   ├── HeroCharacterSVG.tsx          # 8-angle flat-anime 360-degree avatar rig
│   ├── IntroLoader.tsx               # Radial iris intro featuring AV Enso crest
│   ├── LabPanel.tsx                  # 6-project Build Lab & capability rows
│   ├── PortfolioShell.tsx            # SPA shell, theme toggle & History sync
│   ├── SiteFooter.tsx                # Minimal obsidian curtain footer + AV crest
│   └── SiteHeader.tsx                # Fixed navigation bar & Dark/Light switch
├── data/
│   └── portfolio.ts                  # Typed source of truth for all content
├── hooks/
│   └── useS0Engine.ts                # Lenis scroll, velocity & viewport metrics
├── lib/
│   ├── carousel-textures.ts          # Procedural WebGL card canvas renderer
│   ├── mailer.ts                     # Optional Nodemailer SMTP transport
│   └── svg-avatar-sequence.ts        # 8-angle avatar sequence math & preloader
└── public/
    ├── characters/seq/               # 8 flat-anime turnaround frames (000–315)
    ├── kurohi/                       # Pre-paint theme script & dark/light AV marks
    ├── projects/cutout/              # 13 transparent Japanese Neo-Traditional emblems
    └── preview.png                   # Portfolio preview screenshot
```

</details>

<details>
<summary><strong>Commands &amp; Verification Workflows</strong></summary>
<br />

| Command | Purpose |
| :--- | :--- |
| `bun run dev` | Start Next.js 16 development server with Turbopack |
| `bun run build` | Type-check and compile the production bundle |
| `bun run start` | Serve the optimized production build locally |
| `bun run lint` | Run ESLint across `app`, `components`, `data`, `hooks`, and `lib` |
| `zdoctor . --diff HEAD --scope contextual --no-md` | Run offline static code-health verification on modified files |

</details>

<details>
<summary><strong>Deployment on GitHub Pages</strong></summary>
<br />

1. Push changes to the `main` branch on `aswin402/aswin402.github.io`.
2. GitHub Actions (`.github/workflows/deploy.yml`) installs dependencies with Bun, builds the static export (`next build` → `out/`), and deploys directly to [https://aswin402.github.io/](https://aswin402.github.io/).
3. *(Optional)* Set `NEXT_PUBLIC_CONTACT_ENDPOINT` as a repository variable if you want to route contact submissions to a custom Formspree / Web3Forms endpoint instead of the default FormSubmit delivery to `aswinvishal402@gmail.com`.

</details>

<details>
<summary><strong>Roadmap, Contributing &amp; Contact</strong></summary>
<br />

- [x] Interactive Three.js 3D emblem cylinder with 13 GitHub-faithful Japanese Neo-Traditional logos
- [x] Smooth 8-angle flat-anime 360-degree hero character turnaround
- [x] Kurohi Obsidian (Dark) & Kurohi Washi (Light) dual theme engine with zero-flash pre-paint init
- [x] Sticky case studies (`Zenko`, `zdoctor`, `Kakera`, `ZStudio`), Lab workspace, and About/Contact panel
- [x] Anti-slop editorial visual polish and Kurohi Master README identity
- [ ] Add live interactive architecture walkthroughs as new flagship tools ship
- [ ] Add direct downloadable PDF resume action inside the About panel

**Contributing:** Fork `aswin402/aswin402.github.io`, branch from `main` (`feat/your-change`), run `bun run lint` and `bun run build`, and open a pull request.

**Contact:** Aswin Vishal A &middot; `aswinvishal402@gmail.com` &middot; [GitHub](https://github.com/aswin402) &middot; [LinkedIn](https://linkedin.com/in/aswin-vishal)

</details>

---

<div align="center">

[![Next.js][nextjs-badge]][nextjs-url]
[![React 19][react-badge]][react-url]
[![TypeScript][typescript-badge]][typescript-url]
[![Tailwind CSS v4][tailwind-badge]][tailwind-url]
[![Three.js][threejs-badge]][threejs-url]
[![Lenis][lenis-badge]][lenis-url]
[![Zod][zod-badge]][zod-url]
[![Bun][bun-badge]][bun-url]

<br />

<sub>Built with Kurohi craftsmanship by <a href="https://github.com/aswin402">Aswin Vishal A</a> &middot; Distributed under the <strong>MIT License</strong> &middot; <a href="#readme-top">Back to top ↑</a></sub>

<br /><br />
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/footer-kurohi-sumie-waves-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/footer-kurohi-sumie-waves-light.png">
  <img alt="Kurohi Sumi-e Ink & Watercolor Waves Footer" src="./assets/footer-kurohi-sumie-waves-dark.png" width="100%">
</picture>

</div>

<!-- MARKDOWN LINKS & IMAGES -->
[demo-shield]: https://img.shields.io/badge/LIVE_DEMO-PORTFOLIO-ff2414?style=for-the-badge&labelColor=0d090a
[demo-url]: https://aswin402.github.io/
[stack-shield]: https://img.shields.io/badge/STACK-NEXT.JS_16_%C2%B7_THREE.JS-ff8c42?style=for-the-badge&labelColor=0d090a
[quickstart-url]: #quick-start
[theme-shield]: https://img.shields.io/badge/THEME-KUROHI_OBSIDIAN_%26_WASHI-ffd07b?style=for-the-badge&labelColor=0d090a
[theme-url]: https://github.com/aswin402/kurohi
[stars-shield]: https://img.shields.io/github/stars/aswin402/aswin402.github.io?style=for-the-badge&labelColor=0d090a&color=5ee6b0
[stars-url]: https://github.com/aswin402/aswin402.github.io/stargazers
[license-shield]: https://img.shields.io/badge/LICENSE-MIT-78dcff?style=for-the-badge&labelColor=0d090a
[license-url]: https://github.com/aswin402/aswin402.github.io
[nextjs-badge]: https://img.shields.io/badge/Next.js_16-0d090a?style=for-the-badge&logo=nextdotjs&logoColor=ff2414
[nextjs-url]: https://nextjs.org/
[react-badge]: https://img.shields.io/badge/React_19-0d090a?style=for-the-badge&logo=react&logoColor=78dcff
[react-url]: https://react.dev/
[typescript-badge]: https://img.shields.io/badge/TypeScript_5-0d090a?style=for-the-badge&logo=typescript&logoColor=78dcff
[typescript-url]: https://www.typescriptlang.org/
[tailwind-badge]: https://img.shields.io/badge/Tailwind_CSS_v4-0d090a?style=for-the-badge&logo=tailwindcss&logoColor=5ee6b0
[tailwind-url]: https://tailwindcss.com/
[threejs-badge]: https://img.shields.io/badge/Three.js-0d090a?style=for-the-badge&logo=threedotjs&logoColor=ff8c42
[threejs-url]: https://threejs.org/
[lenis-badge]: https://img.shields.io/badge/Lenis-0d090a?style=for-the-badge&logoColor=ffd07b
[lenis-url]: https://lenis.darkroom.engineering/
[zod-badge]: https://img.shields.io/badge/Zod-0d090a?style=for-the-badge&logo=zod&logoColor=c482ff
[zod-url]: https://zod.dev/
[bun-badge]: https://img.shields.io/badge/Bun-0d090a?style=for-the-badge&logo=bun&logoColor=ffd07b
[bun-url]: https://bun.sh/
