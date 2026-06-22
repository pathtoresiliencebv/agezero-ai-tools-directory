import { notFound } from "next/navigation";
import Link from "next/link";
import { allTagSlugs, tagDescriptions, tagLabels, toolsWithTag } from "@/lib/tags";
import { tagCounts } from "@/lib/tags";
import type { Tag } from "@/lib/types";
import { ToolCard } from "@/components/ToolCard";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  return allTagSlugs().map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: PageProps) {
  const { tag } = await params;
  if (!isValidTag(tag)) return { title: "Tag niet gevonden" };
  return buildMetadata({
    title: `${tagLabels[tag]} tools`,
    description: tagDescriptions[tag],
    path: `/tags/${tag}`,
    keywords: [tagLabels[tag], "open source AI", "AI tools"],
  });
}

function isValidTag(t: string): t is Tag {
  return (allTagSlugs() as string[]).includes(t);
}

export default async function TagDetailPage({ params }: PageProps) {
  const { tag } = await params;
  if (!isValidTag(tag)) notFound();
  const list = toolsWithTag(tag);
  const counts = tagCounts();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <nav
        className="text-sm text-muted mb-6 flex items-center gap-1.5"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <span aria-hidden>›</span>
        <Link href="/tags" className="hover:text-foreground">
          Tags
        </Link>
        <span aria-hidden>›</span>
        <span className="text-foreground">{tagLabels[tag]}</span>
      </nav>

      <header className="mb-8">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            <span className="text-gradient">{tagLabels[tag]}</span>
          </h1>
          <span className="chip chip-accent">
            {list.length} tool{list.length === 1 ? "" : "s"}
          </span>
        </div>
        <p className="text-muted mt-2 max-w-2xl">{tagDescriptions[tag]}</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>

      {/* Related tags */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight mb-3">
          Andere populaire tags
        </h2>
        <div className="flex flex-wrap gap-2">
          {allTagSlugs()
            .filter((t) => t !== tag)
            .sort((a, b) => counts[b] - counts[a])
            .slice(0, 12)
            .map((t) => (
              <Link
                key={t}
                href={`/tags/${t}`}
                className="chip hover:chip-accent"
              >
                {tagLabels[t]} <span className="text-muted">· {counts[t]}</span>
              </Link>
            ))}
        </div>
      </section>

      <JsonLd
        data={[
          ld.webPage({
            path: `/tags/${tag}`,
            name: `${tagLabels[tag]} tools`,
            description: tagDescriptions[tag],
          }),
          ld.collectionPage({
            path: `/tags/${tag}`,
            name: `${tagLabels[tag]} tools`,
            description: `Alle ${list.length} open-source AI tools met de tag "${tagLabels[tag]}".`,
            tools: list,
          }),
          ld.breadcrumbs([
            { name: "Home", href: "/" },
            { name: "Tags", href: "/tags" },
            { name: tagLabels[tag], href: `/tags/${tag}` },
          ]),
        ]}
        id={`tag-${tag}`}
      />
    </div>
  );
}
