import { notFound } from "next/navigation";
import Link from "next/link";
import { allTools, toolBySlug, toolsByCategory } from "@/data/tools";
import { categoryMap } from "@/lib/categories";
import { TagBadge } from "@/components/TagBadge";
import { ToolCard } from "@/components/ToolCard";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";
import type { Tool } from "@/lib/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allTools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const tool = toolBySlug[slug];
  if (!tool) return { title: "Tool niet gevonden" };
  return buildMetadata({
    title: tool.name,
    description: tool.tagline,
    path: `/tools/${tool.slug}`,
    keywords: [
      tool.name,
      `${tool.name} alternatief`,
      `${tool.name} open source`,
      ...tool.tags,
      ...categoryMap[tool.category]?.name
        ? [categoryMap[tool.category].name]
        : [],
    ],
    type: "article",
  });
}

function buildFaq(tool: Tool) {
  const cat = categoryMap[tool.category];
  return [
    {
      question: `Wat is ${tool.name}?`,
      answer: tool.description,
    },
    {
      question: `Voor wie is ${tool.name} geschikt?`,
      answer: `${tool.name} is vooral geschikt voor ${tool.useCases.join(", ")}. Primair geschreven in ${tool.language} en beschikbaar onder de ${tool.license}-licentie.`,
    },
    {
      question: `Is ${tool.name} gratis te gebruiken?`,
      answer: `Ja, ${tool.name} is open source onder de ${tool.license}-licentie en gratis te gebruiken. Bekijk de officiële repository voor de meest actuele licentie-voorwaarden.`,
    },
    {
      question: `In welke categorie valt ${tool.name}?`,
      answer: `${tool.name} valt in de categorie ${cat?.name ?? tool.category}. Andere tools in deze categorie vind je op /categories/${tool.category}.`,
    },
    {
      question: `Wat zijn de belangrijkste features van ${tool.name}?`,
      answer: tool.features.join(" • "),
    },
  ];
}

export default async function ToolDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = toolBySlug[slug];
  if (!tool) notFound();

  const cat = categoryMap[tool.category];
  const related = (toolsByCategory[tool.category] ?? [])
    .filter((t) => t.slug !== tool.slug)
    .slice(0, 3);

  const faq = buildFaq(tool);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <nav
        className="text-sm text-muted mb-6 flex items-center gap-1.5 flex-wrap"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <span aria-hidden>›</span>
        <Link href="/tools" className="hover:text-foreground">
          Tools
        </Link>
        <span aria-hidden>›</span>
        {cat && (
          <>
            <Link
              href={`/categories/${cat.slug}`}
              className="hover:text-foreground"
            >
              {cat.name}
            </Link>
            <span aria-hidden>›</span>
          </>
        )}
        <span className="text-foreground">{tool.name}</span>
      </nav>

      <header className="card p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              {cat && (
                <Link
                  href={`/categories/${cat.slug}`}
                  className="chip hover:chip-accent"
                >
                  <span aria-hidden>{cat.icon}</span> {cat.name}
                </Link>
              )}
              <span className="chip chip-accent">{tool.language}</span>
              <span className="chip">{tool.license}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              {tool.name}
            </h1>
            <p className="mt-2 text-lg text-muted">{tool.tagline}</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <a
              href={tool.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] hover:bg-[color-mix(in_oklab,var(--accent)_85%,white)] text-white font-medium px-4 py-2.5 transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="currentColor"
                aria-hidden
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.27-5.24-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.17a10.9 10.9 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.36-5.26 5.65.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              GitHub
            </a>
            {tool.websiteUrl && (
              <a
                href={tool.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] hover:border-[color-mix(in_oklab,var(--accent)_50%,var(--border))] font-medium px-4 py-2.5 transition-colors"
              >
                Website ↗
              </a>
            )}
          </div>
        </div>

        <p className="mt-6 text-foreground/90 leading-relaxed">
          {tool.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {tool.tags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 card p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight">Features</h2>
          <ul className="mt-4 space-y-2.5">
            {tool.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm">
                <span
                  aria-hidden
                  className="mt-0.5 inline-block size-4 shrink-0 rounded-full bg-[color-mix(in_oklab,var(--accent-2)_25%,transparent)] text-[var(--accent-2)] flex items-center justify-center text-[10px] font-bold"
                >
                  ✓
                </span>
                <span className="text-foreground/90">{f}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight">Use cases</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {tool.useCases.map((u) => (
              <li key={u} className="flex items-start gap-2.5 text-muted">
                <span aria-hidden className="text-[var(--accent)]">
                  ▸
                </span>
                <span>{u}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* FAQ */}
      <section className="mt-8 card p-6 sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight">
          Veelgestelde vragen over {tool.name}
        </h2>
        <dl className="mt-5 space-y-4">
          {faq.map((q) => (
            <div
              key={q.question}
              className="rounded-xl border border-[var(--border)] p-4 bg-[var(--background)]/30"
            >
              <dt className="font-medium text-foreground">{q.question}</dt>
              <dd className="mt-2 text-sm text-muted leading-relaxed">
                {q.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mb-4">
            Andere tools in {cat?.name}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <ToolCard key={t.slug} tool={t} showCategory={false} />
            ))}
          </div>
        </section>
      )}

      {/* JSON-LD: SoftwareApplication + BreadcrumbList + FAQPage */}
      <JsonLd
        data={[
          ld.software(tool),
          ld.breadcrumbs([
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            ...(cat ? [{ name: cat.name, href: `/categories/${cat.slug}` }] : []),
            { name: tool.name, href: `/tools/${tool.slug}` },
          ]),
          ld.faq(faq)!,
        ]}
        id={`tool-${tool.slug}`}
      />
    </div>
  );
}
