import Link from "next/link";
import { categories } from "@/lib/categories";
import { toolsByCategory } from "@/data/tools";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Categorieën",
  description:
    "Bekijk alle categorieën open-source AI tools — van LLMs tot diffusion modellen, van RAG tot vector databases.",
  path: "/categories",
  keywords: ["AI categorieën", "open source AI domeinen", "AI tools per type"],
});

export default function CategoriesPage() {
  const visible = categories.filter(
    (c) => (toolsByCategory[c.slug]?.length ?? 0) > 0,
  );
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Categorieën
        </h1>
        <p className="text-muted mt-2 max-w-2xl">
          De directory is onderverdeeld in {visible.length} domeinen. Klik op
          een categorie om de bijbehorende tools te zien.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => {
          const count = toolsByCategory[c.slug]?.length ?? 0;
          return (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className="card p-5 flex items-start gap-4 group"
            >
              <div className="text-3xl shrink-0">{c.icon}</div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold tracking-tight group-hover:text-gradient transition-colors">
                    {c.name}
                  </h3>
                  <span className="text-xs text-muted shrink-0">
                    {count} tool{count === 1 ? "" : "s"}
                  </span>
                </div>
                <p className="text-sm text-muted mt-1">{c.description}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <JsonLd
        data={ld.webPage({
          path: "/categories",
          name: "Categorieën open-source AI tools",
          description: `Overzicht van alle ${visible.length} categorieën in de ${siteConfig.name} directory.`,
        })}
        id="categories"
      />
    </div>
  );
}
