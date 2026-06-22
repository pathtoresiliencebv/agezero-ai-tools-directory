import type { MetadataRoute } from "next";
import { allTools, toolsByCategory } from "@/data/tools";
import { categories } from "@/lib/categories";
import { siteConfig } from "@/lib/site";
import { blogPosts } from "@/data/blog";
import { allTagSlugs } from "@/lib/tags";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  // Top-level pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/tools`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/categories`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/tags`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/submit`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/licenses`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];

  // Tool detail pages
  const toolPages: MetadataRoute.Sitemap = allTools.map((t) => ({
    url: `${base}/tools/${t.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Category pages
  const categoryPages: MetadataRoute.Sitemap = categories
    .filter((c) => (toolsByCategory[c.slug] ?? []).length > 0)
    .map((c) => ({
      url: `${base}/categories/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  // Tag pages
  const tagPages: MetadataRoute.Sitemap = allTagSlugs().map((slug) => ({
    url: `${base}/tags/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  // Blog pages
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.modifiedTime ?? p.publishedTime),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...toolPages,
    ...categoryPages,
    ...tagPages,
    ...blogPages,
  ];
}

export const dynamic = "force-static";
