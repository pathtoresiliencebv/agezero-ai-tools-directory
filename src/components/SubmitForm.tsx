"use client";

import { useState } from "react";
import { categories } from "@/lib/categories";
import type { Category } from "@/lib/types";

interface FormState {
  name: string;
  githubUrl: string;
  websiteUrl: string;
  category: Category | "";
  description: string;
  submitterEmail: string;
}

const initial: FormState = {
  name: "",
  githubUrl: "",
  websiteUrl: "",
  category: "",
  description: "",
  submitterEmail: "",
};

export function SubmitForm() {
  const [state, setState] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof FormState>(k: K, v: FormState[K]) {
    setState((s) => ({ ...s, [k]: v }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!state.name.trim()) return setError("Naam is verplicht.");
    if (!state.githubUrl.includes("github.com"))
      return setError("GitHub-URL is verplicht en moet github.com bevatten.");
    if (!state.category) return setError("Kies een categorie.");
    if (state.description.trim().length < 40)
      return setError("Geef een beschrijving van minstens 40 tekens.");

    // Construct a mailto so people without a backend can still submit
    // (in a real deployment, swap this for a server action or a form service).
    const subject = encodeURIComponent(`OSS AI Tools submit: ${state.name}`);
    const body = encodeURIComponent(
      `Naam: ${state.name}\nGitHub: ${state.githubUrl}\nWebsite: ${state.websiteUrl || "-"}\nCategorie: ${state.category}\n\nBeschrijving:\n${state.description}\n\nFrom: ${state.submitterEmail || "anoniem"}`,
    );
    window.location.href = `mailto:hello@oss-ai-tools.example.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="card p-8 text-center">
        <div className="text-4xl mb-2">📬</div>
        <h2 className="text-xl font-semibold tracking-tight">
          Bedankt voor je suggestie!
        </h2>
        <p className="text-muted mt-2">
          Je mailclient is geopend met een voor-ingevuld bericht. We bekijken
          je inzending en nemen contact op als we vragen hebben.
        </p>
        <button
          type="button"
          onClick={() => {
            setState(initial);
            setSubmitted(false);
          }}
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[var(--border)] hover:border-[color-mix(in_oklab,var(--accent)_50%,var(--border))] font-medium px-4 py-2 transition-colors"
        >
          Nog een tool insturen
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="text-sm font-medium block">
          Naam van de tool <span className="text-[var(--accent-4)]">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={state.name}
          onChange={(e) => update("name", e.target.value)}
          placeholder="bv. Mijn Tool"
          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[color-mix(in_oklab,var(--accent)_60%,var(--border))] focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
          required
        />
      </div>

      <div>
        <label htmlFor="github" className="text-sm font-medium block">
          GitHub URL <span className="text-[var(--accent-4)]">*</span>
        </label>
        <input
          id="github"
          type="url"
          value={state.githubUrl}
          onChange={(e) => update("githubUrl", e.target.value)}
          placeholder="https://github.com/owner/repo"
          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[color-mix(in_oklab,var(--accent)_60%,var(--border))] focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
          required
        />
      </div>

      <div>
        <label htmlFor="website" className="text-sm font-medium block">
          Website URL (optioneel)
        </label>
        <input
          id="website"
          type="url"
          value={state.websiteUrl}
          onChange={(e) => update("websiteUrl", e.target.value)}
          placeholder="https://example.com"
          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[color-mix(in_oklab,var(--accent)_60%,var(--border))] focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
        />
      </div>

      <div>
        <label htmlFor="category" className="text-sm font-medium block">
          Categorie <span className="text-[var(--accent-4)]">*</span>
        </label>
        <select
          id="category"
          value={state.category}
          onChange={(e) => update("category", e.target.value as Category | "")}
          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[color-mix(in_oklab,var(--accent)_60%,var(--border))] focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
          required
        >
          <option value="">— Kies een categorie —</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.icon} {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="description" className="text-sm font-medium block">
          Beschrijving <span className="text-[var(--accent-4)]">*</span>
        </label>
        <textarea
          id="description"
          value={state.description}
          onChange={(e) => update("description", e.target.value)}
          placeholder="Wat doet de tool? Voor wie is het bedoeld? Wat maakt het uniek?"
          rows={5}
          minLength={40}
          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[color-mix(in_oklab,var(--accent)_60%,var(--border))] focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
          required
        />
        <p className="text-xs text-muted mt-1">
          Minimaal 40 tekens. {state.description.length} nu.
        </p>
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-medium block">
          Je e-mail (optioneel, voor follow-up)
        </label>
        <input
          id="email"
          type="email"
          value={state.submitterEmail}
          onChange={(e) => update("submitterEmail", e.target.value)}
          placeholder="jij@voorbeeld.nl"
          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[color-mix(in_oklab,var(--accent)_60%,var(--border))] focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
        />
      </div>

      {error && (
        <div className="rounded-xl border border-[var(--accent-4)]/30 bg-[color-mix(in_oklab,var(--accent-4)_10%,transparent)] px-4 py-3 text-sm text-[var(--accent-4)]">
          {error}
        </div>
      )}

      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="text-xs text-muted">
          Door in te dienen ga je akkoord dat we de tool beoordelen voor
          opname in de directory.
        </p>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] hover:bg-[color-mix(in_oklab,var(--accent)_85%,white)] text-white font-medium px-5 py-2.5 transition-colors"
        >
          Insturen
          <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}
