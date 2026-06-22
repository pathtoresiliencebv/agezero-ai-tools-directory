import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Blog",
  description:
    "Long-form artikelen over open-source AI — vergelijkingen, gidsen en tutorials.",
  path: "/blog",
  keywords: [
    "AI blog",
    "open source AI artikelen",
    "AI tutorials",
    "LLM gidsen",
  ],
});

const categoryLabels = {
  guide: "Gids",
  comparison: "Vergelijking",
  tutorial: "Tutorial",
  opinion: "Opinie",
} as const;

const categoryColors = {
  guide: "text-[var(--accent-2)]",
  comparison: "text-[var(--accent-5)]",
  tutorial: "text-[var(--accent-3)]",
  opinion: "text-[var(--accent-4)]",
} as const;

export default function BlogPage() {
  const posts = [...blogPosts].sort(
    (a, b) =>
      new Date(b.publishedTime).getTime() - new Date(a.publishedTime).getTime(),
  );

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          <span className="text-gradient">Blog</span>
        </h1>
        <p className="text-muted mt-2 max-w-2xl">
          Long-form artikelen over open-source AI — vergelijkingen, gidsen en
          tutorials om je te helpen het juiste gereedschap te kiezen.
        </p>
      </header>

      <div className="grid gap-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="card p-6 group"
          >
            <div
              className={`text-xs uppercase tracking-wide font-medium ${categoryColors[post.category]}`}
            >
              {categoryLabels[post.category]} · {post.readingMinutes} min lezen
            </div>
            <h2 className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight group-hover:text-gradient transition-colors">
              {post.title}
            </h2>
            <p className="text-muted mt-2">{post.description}</p>
            <div className="text-xs text-muted mt-4">
              Gepubliceerd op {post.publishedTime} · Bijgewerkt op{" "}
              {post.modifiedTime}
            </div>
          </Link>
        ))}
      </div>

      <JsonLd
        data={[
          ld.webPage({
            path: "/blog",
            name: `Blog — ${siteConfig.name}`,
            description: "Artikelen over open-source AI tools.",
          }),
          ld.collectionPage({
            path: "/blog",
            name: `Blog — ${siteConfig.name}`,
            description: "Long-form artikelen over open-source AI.",
            tools: [],
          }),
        ]}
        id="blog"
      />
    </div>
  );
}
