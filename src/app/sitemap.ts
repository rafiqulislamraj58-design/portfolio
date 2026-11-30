
import type { MetadataRoute } from "next";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const SITE_URL = "https://portfolio-woad-beta-31.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectUrls = PORTFOLIO_DATA.projects.map((project) => ({
    url: `${SITE_URL}/work/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectUrls,
  ];
}
