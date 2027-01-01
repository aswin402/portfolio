import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aswin Vishal A — Systems, Full-Stack & AI Software Engineer",
    short_name: "Aswin Vishal",
    description:
      "Portfolio of Aswin Vishal A (@aswin402) — Systems, Full-Stack & AI Software Engineer building zero-dependency Rust & Blood engines, React 19 / Next.js / Hono / FastAPI services, Flutter apps, and MCP tooling.",
    start_url: "/",
    display: "standalone",
    background_color: "#0c090a",
    theme_color: "#0c090a",
    categories: ["developer", "portfolio", "technology", "software"],
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
