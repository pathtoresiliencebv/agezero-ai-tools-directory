import Link from "next/link";
import type { Tool } from "@/lib/types";
import { categoryMap } from "@/lib/categories";
import { TagBadge } from "./TagBadge";

interface ToolCardProps {
  tool: Tool;
  showCategory?: boolean;
}

function formatStars(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k+`;
  if (n >= 1) return `${n}k+`;
  return "<1k";
}

export function ToolCard({ tool, showCategory = true }: ToolCardProps) {
  const cat = categoryMap[tool.category];
  // Don't show a tag if it duplicates the language chip.
  const languageTokens = tool.language.toLowerCase().split(/[\s+/]+/);
  const visibleTags = tool.tags
    .filter((t) => !languageTokens.includes(t))
    .slice(0, 3);
  const hiddenCount = tool.tags.length - visibleTags.length;
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="card block p-5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground group-hover:text-gradient transition-colors">
              {tool.name}
            </h3>
            {showCategory && cat && (
              <span className="chip">
                <span aria-hidden>{cat.icon}</span> {cat.name}
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm text-muted line-clamp-2">
            {tool.tagline}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <span
            className="inline-flex items-center gap-1 text-xs text-muted"
            title="Rough GitHub star count (rounded)"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-3.5"
              fill="currentColor"
              aria-hidden
            >
              <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            {formatStars(tool.stars)}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 flex-wrap">
        <span className="chip chip-accent">{tool.language}</span>
        <span className="chip">{tool.license}</span>
        {visibleTags.map((tag) => (
          <TagBadge key={tag} tag={tag} />
        ))}
        {hiddenCount > 0 && (
          <span className="text-xs text-muted">+{hiddenCount}</span>
        )}
      </div>
    </Link>
  );
}
