import { Suspense } from "react";
import { allTools } from "@/data/tools";
import { ToolsExplorer } from "@/components/ToolsExplorer";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Alle tools",
  description:
    "De volledige directory met open-source AI tools. Filter op categorie, zoek op trefwoord en sorteer op populariteit.",
  path: "/tools",
  keywords: [
    "alle AI tools",
    "AI tools directory",
    "open source AI",
    "AI tools overzicht",
  ],
});

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Alle <span className="text-gradient">tools</span>
        </h1>
        <p className="text-muted mt-2 max-w-2xl">
          Filter op categorie, zoek op naam, taal of tag, en sorteer op
          populariteit. {allTools.length} tools in totaal.
        </p>
      </header>
      <Suspense fallback={null}>
        <ToolsExplorer tools={allTools} />
      </Suspense>
      <JsonLd
        data={[
          ld.webPage({
            path: "/tools",
            name: "Alle open-source AI tools",
            description:
              "De volledige directory met open-source AI tools, filterbaar per categorie.",
          }),
          ld.collectionPage({
            path: "/tools",
            name: "Alle open-source AI tools",
            description:
              "Een complete, doorzoekbare lijst van open-source AI tools.",
            tools: allTools,
          }),
        ]}
        id="tools"
      />
    </div>
  );
}
