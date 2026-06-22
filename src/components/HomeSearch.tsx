"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function HomeSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [isPending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    startTransition(() => {
      router.push(query ? `/tools?q=${encodeURIComponent(query)}` : "/tools");
    });
  }

  return (
    <form onSubmit={onSubmit} role="search" className="relative">
      <label htmlFor="home-search" className="sr-only">
        Zoek open-source AI tools
      </label>
      <span
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        aria-hidden
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </span>
      <input
        id="home-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Zoek bv. Ollama, RAG, vector database, voice cloning…"
        autoComplete="off"
        className="w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] pl-12 pr-32 py-3.5 text-base placeholder:text-muted focus:outline-none focus:border-[color-mix(in_oklab,var(--accent)_60%,var(--border))] focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
      />
      <button
        type="submit"
        disabled={isPending}
        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] hover:bg-[color-mix(in_oklab,var(--accent)_85%,white)] disabled:opacity-60 text-white font-medium px-3.5 py-2 text-sm transition-colors"
      >
        Zoeken
        <span aria-hidden>↵</span>
      </button>
    </form>
  );
}
