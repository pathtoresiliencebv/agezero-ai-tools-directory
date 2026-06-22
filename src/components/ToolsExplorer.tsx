"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { Category, Tool } from "@/lib/types";
import { ToolCard } from "./ToolCard";
import { SearchBar } from "./SearchBar";
import { CategoryFilter } from "./CategoryFilter";

interface ToolsExplorerProps {
  tools: Tool[];
}

type SortKey = "popular" | "name";

export function ToolsExplorer({ tools }: ToolsExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<Category | "all">("all");
  const [sort, setSort] = useState<SortKey>("popular");

  // Keep URL in sync with query so links can be shared
  useEffect(() => {
    const current = searchParams.get("q") ?? "";
    if (current !== query) {
      const params = new URLSearchParams(searchParams.toString());
      if (query) params.set("q", query);
      else params.delete("q");
      const next = params.toString();
      router.replace(next ? `?${next}` : "?", { scroll: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: tools.length };
    for (const t of tools) c[t.category] = (c[t.category] ?? 0) + 1;
    return c;
  }, [tools]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = tools.filter((t) => {
      if (category !== "all" && t.category !== category) return false;
      if (!q) return true;
      const hay = [
        t.name,
        t.tagline,
        t.description,
        t.language,
        t.license,
        ...t.tags,
        ...t.useCases,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
    if (sort === "popular") list = [...list].sort((a, b) => b.stars - a.stars);
    if (sort === "name")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [tools, query, category, sort]);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Zoek bv. Ollama, RAG, whisper, vector database…"
          autoFocus={Boolean(initialQuery)}
        />
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted">Sorteer:</span>
          <div className="inline-flex rounded-lg border border-[var(--border)] overflow-hidden">
            {(
              [
                { key: "popular", label: "Populariteit" },
                { key: "name", label: "Naam A–Z" },
              ] as Array<{ key: SortKey; label: string }>
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSort(opt.key)}
                className={[
                  "px-3 py-1.5 transition-colors",
                  sort === opt.key
                    ? "bg-[var(--accent)] text-white"
                    : "text-muted hover:text-foreground hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]",
                ].join(" ")}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <CategoryFilter
        selected={category}
        onChange={setCategory}
        counts={counts}
      />

      <div className="flex items-center justify-between text-sm text-muted">
        <span>
          {filtered.length} {filtered.length === 1 ? "tool" : "tools"}
          {query && (
            <>
              {" "}
              voor <span className="text-foreground">&quot;{query}&quot;</span>
            </>
          )}
        </span>
        {(query || category !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="hover:text-foreground transition-colors"
          >
            Filters wissen
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="card p-10 text-center">
          <div className="text-4xl mb-2">🤷</div>
          <h3 className="text-lg font-semibold">Geen resultaten</h3>
          <p className="text-muted mt-1">
            Probeer een andere zoekterm of wis de filters. Suggesties:{" "}
            <Link href="/tools" className="text-[var(--accent)] hover:underline">
              Ollama
            </Link>
            ,{" "}
            <Link href="/tools?q=RAG" className="text-[var(--accent)] hover:underline">
              RAG
            </Link>
            ,{" "}
            <Link
              href="/tools?q=image%20generation"
              className="text-[var(--accent)] hover:underline"
            >
              image generation
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>
      )}
    </div>
  );
}
