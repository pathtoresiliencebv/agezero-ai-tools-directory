import { allTools } from "@/data/tools";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const base = siteConfig.url;
  const sorted = [...allTools].sort((a, b) => b.stars - a.stars);

  const items = sorted
    .map(
      (t) => `
    <item>
      <title>${escapeXml(t.name)} — ${escapeXml(t.tagline)}</title>
      <link>${base}/tools/${t.slug}</link>
      <guid isPermaLink="true">${base}/tools/${t.slug}</guid>
      <description>${escapeXml(t.description)}</description>
      <category>${escapeXml(t.category)}</category>
      <dc:creator>${escapeXml(siteConfig.organization.name)}</dc:creator>
    </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${base}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>${siteConfig.localeShort}</language>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
