import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { Markdown } from "@/lib/markdown";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Artikel niet gevonden" };
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    type: "article",
    publishedTime: post.publishedTime,
    modifiedTime: post.modifiedTime,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <nav
        className="text-sm text-muted mb-6 flex items-center gap-1.5"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <span aria-hidden>›</span>
        <Link href="/blog" className="hover:text-foreground">
          Blog
        </Link>
        <span aria-hidden>›</span>
        <span className="text-foreground line-clamp-1">{post.title}</span>
      </nav>

      <header className="mb-8">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-[var(--accent-5)]">
          {post.category} · {post.readingMinutes} min lezen
        </div>
        <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">
          {post.title}
        </h1>
        <p className="text-muted mt-3 text-lg">{post.description}</p>
        <div className="text-xs text-muted mt-4 flex items-center gap-3 flex-wrap">
          <span>Door {post.author}</span>
          <span>·</span>
          <time dateTime={post.publishedTime}>
            Gepubliceerd {post.publishedTime}
          </time>
          {post.modifiedTime && post.modifiedTime !== post.publishedTime && (
            <>
              <span>·</span>
              <time dateTime={post.modifiedTime}>
                Bijgewerkt {post.modifiedTime}
              </time>
            </>
          )}
        </div>
      </header>

      <div className="text-base">
        <Markdown source={post.body} />
      </div>

      <div className="mt-12 pt-6 border-t border-[var(--border)] flex items-center justify-between text-sm flex-wrap gap-3">
        <Link
          href="/blog"
          className="text-muted hover:text-foreground transition-colors"
        >
          ← Alle artikelen
        </Link>
        <Link
          href="/tools"
          className="text-[var(--accent)] hover:underline"
        >
          Naar de tools →
        </Link>
      </div>

      <JsonLd
        data={[
          ld.article({
            path: `/blog/${post.slug}`,
            title: post.title,
            description: post.description,
            publishedTime: post.publishedTime,
            modifiedTime: post.modifiedTime,
            author: post.author,
          }),
          ld.breadcrumbs([
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: post.title, href: `/blog/${post.slug}` },
          ]),
        ]}
        id={`post-${post.slug}`}
      />
    </article>
  );
}
