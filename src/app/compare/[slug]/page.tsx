import { notFound } from "next/navigation";
import Link from "next/link";
import { allTools, toolBySlug } from "@/data/tools";
import { categoryMap } from "@/lib/categories";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";
import { TagBadge } from "@/components/TagBadge";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// URL pattern: /compare/{a}-vs-{b}
function parseSlugs(slug: string): [string, string] | null {
  const idx = slug.indexOf("-vs-");
  if (idx < 0) return null;
  return [slug.slice(0, idx), slug.slice(idx + 4)];
}

export async function generateStaticParams() {
  // Build a list of common comparisons (popular tools, same category).
  // We won't generate every pair (would be too many); pick top-by-stars against
  // their category peers.
  const popular = [...allTools].sort((a, b) => b.stars - a.stars).slice(0, 20);
  const params: Array<{ slug: string }> = [];
  const seen = new Set<string>();
  for (const a of popular) {
    const peers = allTools
      .filter((t) => t.category === a.category && t.slug !== a.slug)
      .sort((x, y) => y.stars - x.stars)
      .slice(0, 3);
    for (const b of peers) {
      const key = [a.slug, b.slug].sort().join("|");
      if (seen.has(key)) continue;
      seen.add(key);
      const [x, y] = [a.slug, b.slug].sort();
      params.push({ slug: `${x}-vs-${y}` });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const pair = parseSlugs(slug);
  if (!pair) return { title: "Vergelijking niet gevonden" };
  const [a, b] = pair;
  const ta = toolBySlug[a];
  const tb = toolBySlug[b];
  if (!ta || !tb) return { title: "Vergelijking niet gevonden" };
  return buildMetadata({
    title: `${ta.name} vs ${tb.name}`,
    description: `Een eerlijke vergelijking tussen ${ta.name} en ${tb.name}: features, taal, licentie, use cases en meer.`,
    path: `/compare/${slug}`,
    keywords: [
      `${ta.name} vs ${tb.name}`,
      `${ta.name} alternatief`,
      `${tb.name} alternatief`,
      "vergelijking",
    ],
    type: "article",
  });
}

export default async function ComparePage({ params }: PageProps) {
  const { slug } = await params;
  const pair = parseSlugs(slug);
  if (!pair) notFound();
  const [a, b] = pair;
  const ta = toolBySlug[a];
  const tb = toolBySlug[b];
  if (!ta || !tb) notFound();

  const allTags = Array.from(new Set([...ta.tags, ...tb.tags]));

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <nav
        className="text-sm text-muted mb-6 flex items-center gap-1.5"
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
        <span className="text-foreground">Vergelijking</span>
      </nav>

      <header className="mb-10 text-center">
        <div className="text-xs uppercase tracking-wide text-[var(--accent-5)]">
          Vergelijking
        </div>
        <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">
          <Link
            href={`/tools/${ta.slug}`}
            className="hover:text-gradient transition-colors"
          >
            {ta.name}
          </Link>{" "}
          <span className="text-muted">vs</span>{" "}
          <Link
            href={`/tools/${tb.slug}`}
            className="hover:text-gradient transition-colors"
          >
            {tb.name}
          </Link>
        </h1>
        <p className="text-muted mt-3 max-w-2xl mx-auto">
          Een feature-by-feature vergelijking van twee populaire open-source AI
          tools in dezelfde categorie ({categoryMap[ta.category]?.name}).
        </p>
      </header>

      {/* Side-by-side cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {[ta, tb].map((t) => (
          <div key={t.slug} className="card p-6">
            <Link
              href={`/tools/${t.slug}`}
              className="text-xl font-semibold tracking-tight hover:text-gradient transition-colors"
            >
              {t.name}
            </Link>
            <p className="text-muted text-sm mt-2">{t.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="chip chip-accent">{t.language}</span>
              <span className="chip">{t.license}</span>
              <span className="chip">★ {t.stars}k+</span>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison table */}
      <section className="mt-10 card overflow-hidden">
        <div className="p-6 border-b border-[var(--border)]">
          <h2 className="text-xl font-semibold tracking-tight">
            Kenmerken naast elkaar
          </h2>
        </div>
        <table className="w-full text-sm">
          <tbody>
            {[
              {
                label: "Categorie",
                a: categoryMap[ta.category]?.name ?? ta.category,
                b: categoryMap[tb.category]?.name ?? tb.category,
              },
              { label: "Taal", a: ta.language, b: tb.language },
              { label: "Licentie", a: ta.license, b: tb.license },
              {
                label: "GitHub sterren",
                a: `${ta.stars}k+`,
                b: `${tb.stars}k+`,
              },
              { label: "Self-hostable", a: has(ta.tags, "self-hostable"), b: has(tb.tags, "self-hostable") },
              { label: "Production-ready", a: has(ta.tags, "production-ready"), b: has(tb.tags, "production-ready") },
              { label: "Beginner-vriendelijk", a: has(ta.tags, "beginner-friendly"), b: has(tb.tags, "beginner-friendly") },
              { label: "Heeft API", a: has(ta.tags, "api"), b: has(tb.tags, "api") },
              { label: "Heeft GUI", a: has(ta.tags, "gui") || has(ta.tags, "web-ui") || has(ta.tags, "desktop"), b: has(tb.tags, "gui") || has(tb.tags, "web-ui") || has(tb.tags, "desktop") },
              { label: "Docker support", a: has(ta.tags, "docker"), b: has(tb.tags, "docker") },
            ].map((row, i) => (
              <tr
                key={row.label}
                className={
                  i % 2 === 1
                    ? "bg-[color-mix(in_oklab,var(--foreground)_3%,transparent)]"
                    : ""
                }
              >
                <td className="px-4 py-3 font-medium border-b border-[var(--border)]">
                  {row.label}
                </td>
                <td className="px-4 py-3 text-muted border-b border-[var(--border)] text-center">
                  {row.a}
                </td>
                <td className="px-4 py-3 text-muted border-b border-[var(--border)] text-center">
                  {row.b}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Features */}
      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        {[
          { tool: ta, key: "a" },
          { tool: tb, key: "b" },
        ].map(({ tool }) => (
          <div key={tool.slug} className="card p-6">
            <h3 className="text-lg font-semibold tracking-tight">{tool.name}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {tool.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-muted leading-relaxed"
                >
                  <span aria-hidden className="text-[var(--accent-2)]">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {tool.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Use cases */}
      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        {[
          { tool: ta, key: "a" },
          { tool: tb, key: "b" },
        ].map(({ tool }) => (
          <div key={tool.slug} className="card p-6">
            <h3 className="text-lg font-semibold tracking-tight">
              {tool.name} use cases
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {tool.useCases.map((u) => (
                <li key={u} className="flex items-start gap-2">
                  <span aria-hidden className="text-[var(--accent)]">
                    ▸
                  </span>
                  {u}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* All tags */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight mb-3">
          Gecombineerde tags
        </h2>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      </section>

      <div className="mt-10 flex items-center justify-between text-sm flex-wrap gap-3">
        <Link
          href={`/tools/${ta.slug}`}
          className="text-[var(--accent)] hover:underline"
        >
          Volledige {ta.name} pagina →
        </Link>
        <Link
          href={`/tools/${tb.slug}`}
          className="text-[var(--accent)] hover:underline"
        >
          Volledige {tb.name} pagina →
        </Link>
      </div>

      <JsonLd
        data={[
          ld.article({
            path: `/compare/${slug}`,
            title: `${ta.name} vs ${tb.name}`,
            description: `Vergelijking tussen ${ta.name} en ${tb.name}.`,
            publishedTime: "2026-01-01",
            modifiedTime: "2026-06-01",
          }),
          ld.breadcrumbs([
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: `${ta.name} vs ${tb.name}`, href: `/compare/${slug}` },
          ]),
        ]}
        id={`compare-${slug}`}
      />
    </div>
  );
}

function has<T>(arr: T[], value: T): string {
  return arr.includes(value) ? "✅" : "—";
}
