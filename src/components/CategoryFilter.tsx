"use client";

import type { Category } from "@/lib/types";
import { categoryMap } from "@/lib/categories";

interface CategoryFilterProps {
  selected: Category | "all";
  onChange: (value: Category | "all") => void;
  counts: Record<string, number>;
}

export function CategoryFilter({
  selected,
  onChange,
  counts,
}: CategoryFilterProps) {
  const all = { name: "Alle", icon: "✨" } as const;
  const entries: Array<{
    key: Category | "all";
    name: string;
    icon: string;
    count: number;
  }> = [
    { key: "all", name: all.name, icon: all.icon, count: counts.all ?? 0 },
    ...Object.values(categoryMap).map((c) => ({
      key: c.slug as Category,
      name: c.name,
      icon: c.icon,
      count: counts[c.slug] ?? 0,
    })),
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {entries.map((e) => {
        const isActive = selected === e.key;
        return (
          <button
            key={e.key}
            type="button"
            onClick={() => onChange(e.key)}
            className={[
              "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm border transition-colors",
              isActive
                ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                : "bg-[var(--card)] text-muted border-[var(--border)] hover:text-foreground hover:border-[color-mix(in_oklab,var(--accent)_45%,var(--border))]",
            ].join(" ")}
          >
            <span aria-hidden>{e.icon}</span>
            <span>{e.name}</span>
            <span
              className={[
                "ml-0.5 inline-flex items-center justify-center min-w-5 h-5 rounded-full text-[10px] px-1.5",
                isActive
                  ? "bg-white/20 text-white"
                  : "bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)] text-muted",
              ].join(" ")}
            >
              {e.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
