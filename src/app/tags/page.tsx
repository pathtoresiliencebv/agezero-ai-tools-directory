import Link from "next/link";
import { tagCounts, tagDescriptions, tagLabels } from "@/lib/tags";
import type { Tag } from "@/lib/types";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Tags",
  description:
    "Blader door alle tags in de directory: Python, Rust, self-hostable, GUI, API en meer.",
  path: "/tags",
  keywords: ["AI tags", "open source AI tags", "filter AI tools"],
});

export default function TagsPage() {
  const counts = tagCounts();
  const entries = (Object.keys(counts) as Tag[]).sort(
    (a, b) => counts[b] - counts[a],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          <span className="text-gradient">Tags</span>
        </h1>
        <p className="text-muted mt-2 max-w-2xl">
          Bekijk de directory via tags zoals programmeertaal, deployment
          type, of use case. {entries.length} unieke tags.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${tag}`}
            className="card p-5 group"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold tracking-tight group-hover:text-gradient transition-colors">
                {tagLabels[tag]}
              </h3>
              <span className="text-xs text-muted shrink-0">
                {counts[tag]} tool{counts[tag] === 1 ? "" : "s"}
              </span>
            </div>
            <p className="text-sm text-muted mt-2 line-clamp-2">
              {tagDescriptions[tag]}
            </p>
          </Link>
        ))}
      </div>

      <JsonLd
        data={ld.webPage({
          path: "/tags",
          name: "Tags",
          description: "Overzicht van alle tags in de directory.",
        })}
        id="tags"
      />
    </div>
  );
}
