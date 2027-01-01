import type { MetadataRoute } from "next";
import { CASE_STUDIES, LAB_CASE_STUDIES } from "@/data/portfolio";

export const dynamic = "force-static";

const SITE_URL = "https://aswin402.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/design/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/lab/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/privacy/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/402/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const workCaseRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((study) => ({
    url: `${SITE_URL}/design/${study.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const labCaseRoutes: MetadataRoute.Sitemap = LAB_CASE_STUDIES.map((study) => ({
    url: `${SITE_URL}/lab/${study.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...workCaseRoutes, ...labCaseRoutes];
}
