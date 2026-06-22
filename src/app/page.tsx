import Link from "next/link";
import { allTools, toolsByCategory } from "@/data/tools";
import { categories } from "@/lib/categories";
import { ToolCard } from "@/components/ToolCard";
import { HomeSearch } from "@/components/HomeSearch";
import { JsonLd } from "@/components/JsonLd";
import { ld, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: "/",
  keywords: [...siteConfig.keywords, "homepage", "AI directory"],
});

export default function Home() {
  const featured = [...allTools]
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 6);

  const selfHostable = allTools.filter((t) =>
    t.tags.includes("self-hostable"),
  ).length;
  const productionReady = allTools.filter((t) =>
    t.tags.includes("production-ready"),
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section className="pt-16 sm:pt-24 pb-10 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-xs text-muted">
          <span className="inline-block size-1.5 rounded-full bg-[var(--accent-2)] animate-pulse" />
          {allTools.length} tools · {categories.length} categorieën · 100% open source
        </div>
        <h1 className="mt-5 text-4xl sm:text-6xl font-semibold tracking-tight">
          Een directory van{" "}
          <span className="text-gradient">open-source AI tools</span>
        </h1>
        <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-muted">
          Van lokale LLMs tot diffusion modellen, van vector databases tot
          agent-frameworks — vind het juiste open-source gereedschap voor jouw
          volgende AI-project.
        </p>

        {/* Search bar in hero */}
        <div className="mt-8 mx-auto max-w-2xl">
          <HomeSearch />
        </div>

        <div className="mt-7 flex items-center justify-center gap-3 flex-wrap">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] hover:bg-[color-mix(in_oklab,var(--accent)_85%,white)] text-white font-medium px-5 py-2.5 transition-colors"
          >
            Browse alle tools
            <span aria-hidden>→</span>
          </Link>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] hover:border-[color-mix(in_oklab,var(--accent)_50%,var(--border))] px-5 py-2.5 font-medium transition-colors"
          >
            Verken per categorie
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pb-12">
        {[
          { label: "Tools", value: allTools.length },
          { label: "Categorieën", value: categories.length },
          { label: "Self-hostable", value: selfHostable },
          { label: "Production-ready", value: productionReady },
        ].map((s) => (
          <div key={s.label} className="card p-4 text-center">
            <div className="text-2xl sm:text-3xl font-semibold text-gradient">
              {s.value}
            </div>
            <div className="text-xs sm:text-sm text-muted mt-1">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Featured */}
      <section className="pb-16">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Populairste tools
            </h2>
            <p className="text-muted text-sm mt-1">
              Gecureerd op basis van community-activiteit.
            </p>
          </div>
          <Link
            href="/tools"
            className="text-sm text-muted hover:text-foreground transition-colors hidden sm:inline"
          >
            Alles zien →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="pb-16">
        <div className="mb-5">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Verken per categorie
          </h2>
          <p className="text-muted text-sm mt-1">
            Spring direct naar een domein dat je interesseert.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const count = toolsByCategory[c.slug]?.length ?? 0;
            if (count === 0) return null;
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
                  <p className="text-sm text-muted mt-1 line-clamp-2">
                    {c.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick links */}
      <section className="pb-16">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-5">
          Verder lezen
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/blog/lokaal-llm-draaien-ollama-vs-llama-cpp"
            className="card p-5 group"
          >
            <div className="text-xs uppercase tracking-wide text-[var(--accent-5)]">
              Vergelijking
            </div>
            <h3 className="mt-2 font-semibold group-hover:text-gradient transition-colors">
              Ollama vs llama.cpp vs LM Studio
            </h3>
            <p className="text-sm text-muted mt-2">
              Welke tool kies je om een open-source LLM lokaal te draaien?
            </p>
          </Link>
          <Link
            href="/blog/self-hosted-ai-stack-2026"
            className="card p-5 group"
          >
            <div className="text-xs uppercase tracking-wide text-[var(--accent-2)]">
              Gids
            </div>
            <h3 className="mt-2 font-semibold group-hover:text-gradient transition-colors">
              Een self-hosted AI stack in 2026
            </h3>
            <p className="text-sm text-muted mt-2">
              Van inference tot RAG tot monitoring — alles open source.
            </p>
          </Link>
          <Link
            href="/blog/open-source-alternatieven-closed-source-ai"
            className="card p-5 group"
          >
            <div className="text-xs uppercase tracking-wide text-[var(--accent-4)]">
              Overzicht
            </div>
            <h3 className="mt-2 font-semibold group-hover:text-gradient transition-colors">
              Open source alternatieven
            </h3>
            <p className="text-sm text-muted mt-2">
              Drops-in vervangers voor de grote closed-source AI tools.
            </p>
          </Link>
        </div>
      </section>

      {/* Why OSS */}
      <section className="pb-20">
        <div className="card p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
            Waarom open-source AI?
          </h2>
          <p className="text-muted text-sm mt-1">
            De AI-revolutie is open — en dat is een goede zaak.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: "🔒",
                title: "Privacy & controle",
                desc: "Je data verlaat je machine niet. Geen vendor lock-in.",
              },
              {
                icon: "🔍",
                title: "Transparantie",
                desc: "Inzicht in modellen, training en pipelines — geen black boxes.",
              },
              {
                icon: "🌍",
                title: "Community",
                desc: "Bouw voort op het werk van duizenden contributors wereldwijd.",
              },
            ].map((b) => (
              <div
                key={b.title}
                className="rounded-xl border border-[var(--border)] p-4 bg-[var(--background)]/40"
              >
                <div className="text-2xl">{b.icon}</div>
                <h3 className="mt-2 font-semibold">{b.title}</h3>
                <p className="text-sm text-muted mt-1">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JSON-LD: WebPage + ItemList of featured tools */}
      <JsonLd
        data={[
          ld.webPage({
            path: "/",
            name: siteConfig.name,
            description: siteConfig.description,
          }),
          ld.collectionPage({
            path: "/",
            name: "Populairste open-source AI tools",
            description: siteConfig.description,
            tools: featured,
          }),
        ]}
        id="home"
      />
    </div>
  );
}
