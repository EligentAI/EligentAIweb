import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { clientProjects } from "@/lib/work";
import { SITE_URL as SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((p) => ({
    url: `${SITE}/blog/${p.slug}`,
    lastModified: new Date(p.updated || p.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: `${SITE}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/development`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/ai-automation`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/marketing`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/work`, changeFrequency: "monthly", priority: 0.9 },
    ...clientProjects.map(({ slug }) => ({
      url: `${SITE}/work/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: SITE,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...posts,
  ];
}
