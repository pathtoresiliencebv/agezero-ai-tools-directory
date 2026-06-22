import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Over",
  description: "Over deze directory en hoe je bijdraagt.",
  path: "/about",
  keywords: ["over", "about", "bijdragen", "contribute"],
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
        Over deze directory
      </h1>
      <p className="text-muted mt-3">
        Een gecureerde collectie van open-source AI projecten — van lokale LLMs
        tot diffusion modellen, van vector databases tot agent-frameworks. Het
        doel: in één oogopslag zien wat er is, wat het doet, en waar je het
        vindt.
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10">
        Hoe is de data opgebouwd?
      </h2>
      <p className="text-muted mt-2">
        De directory wordt gevoed door statische TypeScript-bestanden in{" "}
        <code className="text-[var(--accent)]">src/data/</code>. Elke tool
        heeft een slug, categorie, beschrijving, tags, links naar GitHub en
        (optioneel) een website. Sterren-aantallen zijn afgeronde
        schattingen &mdash; update ze wanneer je wilt.
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10">
        Iets toevoegen of aanpassen?
      </h2>
      <ol className="text-muted mt-2 space-y-2 list-decimal pl-5">
        <li>
          Voeg een nieuwe <code>Tool</code> toe aan{" "}
          <code className="text-[var(--accent)]">src/data/tools.ts</code> of{" "}
          <code className="text-[var(--accent)]">src/data/tools-extra.ts</code>.
        </li>
        <li>
          (Optioneel) Voeg een nieuwe <code>CategoryMeta</code> toe aan{" "}
          <code className="text-[var(--accent)]">src/lib/categories.ts</code> en
          update de <code>Category</code> union in{" "}
          <code className="text-[var(--accent)]">src/lib/types.ts</code>.
        </li>
        <li>
          Of gebruik het{" "}
          <Link href="/submit" className="text-[var(--accent)] hover:underline">
            submit-formulier
          </Link>{" "}
          en we nemen het mee in de volgende update.
        </li>
        <li>Run lokaal met <code>npm run dev</code> en check de UI.</li>
      </ol>

      <h2 className="text-2xl font-semibold tracking-tight mt-10">Tech stack</h2>
      <ul className="text-muted mt-2 space-y-1.5 list-disc pl-5">
        <li>Next.js 16 (App Router) + TypeScript</li>
        <li>Tailwind CSS v4 voor styling</li>
        <li>Geen database — pure statische data + SSG</li>
        <li>SEO: JSON-LD, Open Graph, sitemap, RSS</li>
      </ul>

      <p className="text-muted mt-10">
        ← Terug naar de <Link href="/">homepage</Link>.
      </p>

      <JsonLd
        data={ld.webPage({
          path: "/about",
          name: `Over ${siteConfig.name}`,
          description:
            "Achtergrond en technische details van deze open-source AI tools directory.",
        })}
        id="about"
      />
    </div>
  );
}
