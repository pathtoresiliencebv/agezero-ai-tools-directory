import { notFound } from "next/navigation";
import Link from "next/link";
import { categories, categoryMap } from "@/lib/categories";
import { toolsByCategory } from "@/data/tools";
import type { Category } from "@/lib/types";
import { ToolCard } from "@/components/ToolCard";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return categories
    .filter((c) => (toolsByCategory[c.slug]?.length ?? 0) > 0)
    .map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { category } = await params;
  const cat = categoryMap[category as Category];
  if (!cat) return { title: "Categorie niet gevonden" };
  return buildMetadata({
    title: cat.name,
    description: cat.description,
    path: `/categories/${cat.slug}`,
    keywords: [cat.name, `${cat.name} tools`, "open source AI", "AI directory"],
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const cat = categoryMap[category as Category];
  if (!cat) notFound();

  const list = (toolsByCategory[cat.slug] ?? []).sort(
    (a, b) => b.stars - a.stars,
  );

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
        <Link href="/categories" className="hover:text-foreground">
          Categorieën
        </Link>
        <span aria-hidden>›</span>
        <span className="text-foreground">{cat.name}</span>
      </nav>

      <header className="mb-8 flex items-start gap-4">
        <div className="text-5xl">{cat.icon}</div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            {cat.name}
          </h1>
          <p className="text-muted mt-2 max-w-2xl">{cat.description}</p>
          <p className="text-sm text-muted mt-3">
            {list.length} tool{list.length === 1 ? "" : "s"} in deze categorie.
          </p>
        </div>
      </header>

      {list.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-muted">
            Nog geen tools in deze categorie. Kom later terug!
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <ToolCard key={t.slug} tool={t} showCategory={false} />
          ))}
        </div>
      )}

      <JsonLd
        data={[
          ld.webPage({
            path: `/categories/${cat.slug}`,
            name: cat.name,
            description: cat.description,
          }),
          ld.collectionPage({
            path: `/categories/${cat.slug}`,
            name: cat.name,
            description: `Alle ${list.length} open-source AI tools in de categorie ${cat.name}.`,
            tools: list,
          }),
          ld.breadcrumbs([
            { name: "Home", href: "/" },
            { name: "Categorieën", href: "/categories" },
            { name: cat.name, href: `/categories/${cat.slug}` },
          ]),
        ]}
        id={`cat-${cat.slug}`}
      />
    </div>
  );
}
