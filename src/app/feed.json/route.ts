import { allTools } from "@/data/tools";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const base = siteConfig.url;
  const sorted = [...allTools].sort((a, b) => b.stars - a.stars);

  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: siteConfig.name,
    home_page_url: base,
    feed_url: `${base}/feed.json`,
    description: siteConfig.description,
    language: siteConfig.localeShort,
    items: sorted.map((t) => ({
      id: `${base}/tools/${t.slug}`,
      url: `${base}/tools/${t.slug}`,
      title: `${t.name} — ${t.tagline}`,
      summary: t.tagline,
      content_text: t.description,
      tags: [t.category, ...t.tags],
      language: siteConfig.localeShort,
    })),
  };

  return new Response(JSON.stringify(feed, null, 2), {
    headers: {
      "Content-Type": "application/feed+json; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
