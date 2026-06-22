import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center">
      <div className="text-6xl">🤖💫</div>
      <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
        Pagina niet gevonden
      </h1>
      <p className="text-muted mt-3">
        Die tool of categorie bestaat niet (of nog niet) in deze directory.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] hover:bg-[color-mix(in_oklab,var(--accent)_85%,white)] text-white font-medium px-4 py-2.5 transition-colors"
        >
          Terug naar home
        </Link>
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] hover:border-[color-mix(in_oklab,var(--accent)_50%,var(--border))] font-medium px-4 py-2.5 transition-colors"
        >
          Alle tools
        </Link>
      </div>
    </div>
  );
}
