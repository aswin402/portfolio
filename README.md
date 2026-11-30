<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->
[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/aswin402/portfolio">
    <img src="public/logo.svg" alt="AV Monogram Logo" width="84" height="84">
  </a>

  <h3 align="center">Aswin Vishal A — Developer Portfolio</h3>

  <p align="center">
    A minimal monochrome software developer portfolio featuring a Three.js 3D rotating showcase ring, interactive 4-view SVG character turnaround, sticky framed case studies, and smooth Lenis scrolling.
    <br />
    <a href="#getting-started"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://my-protfolio-beryl-psi.vercel.app/">View Live Demo</a>
    &middot;
    <a href="https://github.com/aswin402/portfolio/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/aswin402/portfolio/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#key-features">Key Features</a></li>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#architecture">Architecture</a>
      <ul>
        <li><a href="#directory-structure">Directory Structure</a></li>
        <li><a href="#routes">Routes</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
        <li><a href="#environment-variables">Environment Variables</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage &amp; Scripts</a></li>
    <li><a href="#deployment">Deployment</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->
## About The Project

[![Aswin Vishal Portfolio Screenshot][product-screenshot]](https://my-protfolio-beryl-psi.vercel.app/)

Built for **Aswin Vishal A — Software Developer (Web & Mobile)**, this portfolio combines Swiss monochrome editorial typography with interactive WebGL motion and crisp vector illustration. Every section, case study, and skill entry is structured around real shipped projects across **MERN**, **PERN**, **Next.js**, **Hono + Bun**, **PostgreSQL / Prisma**, and **Flutter**.

### Key Features

- **3D WebGL Carousel & Curved Typography (`HeroCarousel3D`)**: Full 360° rotating cylinder of 13 custom-rendered canvas project/skill cards, animated curved 3D headline typing, drag-to-spin physics, and optical edge blur lenses.
- **4-View Vector Character Turnaround (`HeroCharacterSVG`)**: Crisp multi-layer vector SVGs (`front`, `left`, `right`, `back`) synchronized pixel-for-pixel with the 3D scene anchor, featuring natural eyelid blinking, idle breathing, mouse parallax, horizontal drag turnaround, and double-click 360° sweep.
- **Sticky Double-Hairline Case Stack (`CaseStack`)**: Full-viewport framed case studies for **Secu Device Security App (Flutter)**, **Art Gallery Full-Stack Web (Next.js + Hono + Bun + Prisma + PostgreSQL)**, and **Art Gallery Flutter App (Android & Web)** with deep-dive chapters, animated stats, and direct GitHub links.
- **Custom Minimal `AV` Monogram**: Original 27×22 geometric `AV` mark with a 3-piece animated intro loader, contour-inverting header mask, About emblem, and interactive 2-part hover-split footer curtain.
- **Skills & Build Lab (`LabPanel`)**: Interactive monochrome ASCII HUD canvas paired with 6 selectable engineering focus nodes and a 6-category technical skills matrix.
- **Direct Contact Dispatch (`/api/contact`)**: Zod-validated contact endpoint with optional Nodemailer SMTP delivery and structured request logging.
- **Silky Smooth Scrolling**: Lenis smooth scroll with live document height tracking (`naiveDimensions` + `ResizeObserver`), horizontal/vertical trackpad intent separation, and mobile touch axis-locking.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

* [![Next.js][Next.js]][Next-url]
* [![React][React.js]][React-url]
* [![TypeScript][TypeScript]][TypeScript-url]
* [![Tailwind CSS][TailwindCSS]][Tailwind-url]
* [![Three.js][Three.js]][Three-url]
* [![Bun][Bun]][Bun-url]
* [![Zod][Zod]][Zod-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ARCHITECTURE -->
## Architecture

### Directory Structure

```text
├── app/
│   ├── about/page.tsx                # About, skills matrix & contact view
│   ├── api/contact/route.ts          # Zod-validated contact dispatch API
│   ├── design/
│   │   ├── page.tsx                  # Work / 3D hero & sticky case stack
│   │   └── [slug]/page.tsx           # Direct deep-dive case study route
│   ├── lab/page.tsx                  # Skills & Build Lab view
│   ├── globals.css                   # Monochrome design tokens & animations
│   ├── layout.tsx                    # Root layout, Google Fonts & metadata
│   └── page.tsx                      # Entry route rendering PortfolioShell
├── components/s0/
│   ├── AboutPanel.tsx                # Bio, AV emblem, skills & contact form
│   ├── CaseStack.tsx                 # Sticky framed case studies & deep dives
│   ├── CaseVisuals.tsx               # Live monochrome UI mockups & ASCII HUD
│   ├── HeroCarousel3D.tsx            # Three.js WebGL ring & curved 3D text
│   ├── HeroCharacterSVG.tsx          # Interactive 4-view SVG character rig
│   ├── IntroLoader.tsx               # Radial iris intro & 3-part AV assembly
│   ├── LabPanel.tsx                  # Interactive Lab workspace & tech stack
│   ├── PortfolioShell.tsx            # SPA-synced shell, tabs & History API
│   ├── SiteFooter.tsx                # Sticky black curtain footer + AV mark
│   └── SiteHeader.tsx                # Fixed contour-inverting navigation bar
├── data/
│   └── portfolio.ts                  # Single source of truth for profile & work
├── hooks/
│   └── useS0Engine.ts                # Lenis, scroll metrics, cursor & bursts
├── lib/
│   ├── api-logger.ts                 # API request timing wrapper
│   ├── carousel-textures.ts          # Procedural 2D canvas card generator
│   ├── logger.ts                     # Client/server formatted logger
│   ├── mailer.ts                     # Optional Nodemailer SMTP transport
│   ├── pino-logger.ts                # Structured server logger
│   └── utils.ts                      # Tailwind class merge helper
└── public/
    ├── characters/                   # 4 pure vector SVG turnaround views
    ├── fonts/                        # Local display font asset
    ├── logo.svg                      # Standalone minimal AV monogram
    └── preview.png                   # Portfolio preview screenshot
```

### Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Main portfolio experience (3D Hero, Sticky Case Stack, Curtain Footer) |
| `/design` | Work showcase view (synced via History API) |
| `/design/[slug]` | Direct case study deep dive (`secu-flutter`, `art-gallery-web`, `art-gallery-flutter`) |
| `/lab` | Interactive Skills & Build Lab + Core Stack & Tooling |
| `/about` | Biography, contact links, Technical Skills matrix, and direct message form |
| `POST /api/contact` | Validated contact submission with optional SMTP email forwarding |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->
## Getting Started

Follow these steps to run the portfolio locally.

### Prerequisites

- [Bun](https://bun.sh/) `1.2+` (recommended) or [Node.js](https://nodejs.org/) `20+`

```sh
curl -fsSL https://bun.sh/install | bash
```

### Installation

1. Clone the repository
   ```sh
   git clone https://github.com/aswin402/portfolio.git
   cd portfolio
   ```
2. Install dependencies
   ```sh
   bun install
   ```
3. *(Optional)* Configure SMTP credentials for contact form email delivery
   ```sh
   cp .env.example .env.local
   ```
4. Start the development server
   ```sh
   bun run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

The portfolio runs out of the box with **zero required environment variables**. To forward `/api/contact` messages to your inbox via Nodemailer, set the optional SMTP keys in `.env.local`:

| Variable | Required | Description | Default |
| :--- | :---: | :--- | :--- |
| `SMTP_HOST` | No | SMTP server hostname | `smtp.mailtrap.io` |
| `SMTP_PORT` | No | SMTP server port (`465` enables TLS) | `2525` |
| `SMTP_USER` | No | SMTP account username (enables sending when paired with `SMTP_PASS`) | — |
| `SMTP_PASS` | No | SMTP account password or app password | — |
| `MAIL_FROM` | No | Sender address used by Nodemailer | `aswinvishal402@gmail.com` |
| `CONTACT_TO_EMAIL` | No | Destination inbox for portfolio inquiries | `aswinvishal402@gmail.com` |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE -->
## Usage & Scripts

| Command | Action |
| :--- | :--- |
| `bun run dev` | Start Next.js development server with Turbopack |
| `bun run build` | Compile TypeScript and build the production bundle |
| `bun run start` | Serve the optimized production build |
| `bun run lint` | Run ESLint across the codebase |

### Updating Content

All profile details, hero headline words, 3D carousel cards, case studies, skills, and Lab entries live in a single typed file: [`data/portfolio.ts`](data/portfolio.ts). Edit that file to update content across every route automatically.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- DEPLOYMENT -->
## Deployment

This project is zero-config ready for **Vercel**:

1. Push the repository to GitHub (`main` branch).
2. Import `aswin402/portfolio` in the [Vercel Dashboard](https://vercel.com/new).
3. *(Optional)* Add the `SMTP_*` environment variables under **Project Settings → Environment Variables**.
4. Click **Deploy** — Vercel automatically runs `bun install` and `next build`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->
## Roadmap

- [x] Interactive Three.js 3D card cylinder & curved typography engine
- [x] 4-view interactive vector SVG hero character turnaround
- [x] Sticky double-hairline case study stack & deep-dive views
- [x] Resume-aligned project catalog, technical skills matrix & Lab workspace
- [x] Custom minimal `AV` geometric monogram & pure monochrome black palette
- [x] Lenis smooth scroll with dynamic height sync & touch/trackpad intent locking
- [ ] Add live preview links as new deployments ship
- [ ] Add downloadable resume action in About panel

See the [open issues][issues-url] for a full list of proposed features and known issues.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTRIBUTING -->
## Contributing

Suggestions and improvements are always welcome:

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/your-improvement`)
3. Commit your changes (`git commit -m 'feat: add your improvement'`)
4. Push to the branch (`git push origin feat/your-improvement`)
5. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->
## License

Distributed under the **MIT License**. See [CHANGELOG.md](CHANGELOG.md) for the full release history.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->
## Contact

**Aswin Vishal A** — Software Developer (Web & Mobile)

- Email: `aswinvishal402@gmail.com`
- LinkedIn: [linkedin.com/in/aswin-vishal][linkedin-url]
- GitHub: [github.com/aswin402](https://github.com/aswin402)
- Project Link: [https://github.com/aswin402/portfolio](https://github.com/aswin402/portfolio)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [Next.js](https://nextjs.org/)
* [Three.js](https://threejs.org/)
* [Lenis Smooth Scroll](https://lenis.darkroom.engineering/)
* [Tailwind CSS](https://tailwindcss.com/)
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/aswin402/portfolio.svg?style=for-the-badge
[contributors-url]: https://github.com/aswin402/portfolio/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/aswin402/portfolio.svg?style=for-the-badge
[forks-url]: https://github.com/aswin402/portfolio/network/members
[stars-shield]: https://img.shields.io/github/stars/aswin402/portfolio.svg?style=for-the-badge
[stars-url]: https://github.com/aswin402/portfolio/stargazers
[issues-shield]: https://img.shields.io/github/issues/aswin402/portfolio.svg?style=for-the-badge
[issues-url]: https://github.com/aswin402/portfolio/issues
[license-shield]: https://img.shields.io/badge/License-MIT-000000.svg?style=for-the-badge
[license-url]: https://github.com/aswin402/portfolio
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-000000.svg?style=for-the-badge&logo=linkedin&colorB=111111
[linkedin-url]: https://linkedin.com/in/aswin-vishal
[product-screenshot]: public/preview.png
[Next.js]: https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React_19-111111?style=for-the-badge&logo=react&logoColor=white
[React-url]: https://react.dev/
[TypeScript]: https://img.shields.io/badge/TypeScript_5-000000?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[TailwindCSS]: https://img.shields.io/badge/Tailwind_CSS_v4-111111?style=for-the-badge&logo=tailwindcss&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[Three.js]: https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white
[Three-url]: https://threejs.org/
[Bun]: https://img.shields.io/badge/Bun-111111?style=for-the-badge&logo=bun&logoColor=white
[Bun-url]: https://bun.sh/
[Zod]: https://img.shields.io/badge/Zod-000000?style=for-the-badge&logo=zod&logoColor=white
[Zod-url]: https://zod.dev/
