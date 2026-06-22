import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block size-6 rounded-md bg-gradient-to-br from-[var(--accent)] via-[var(--accent-5)] to-[var(--accent-4)]" />
            <span className="font-semibold tracking-tight">
              <span className="text-gradient">OSS</span> AI Tools
            </span>
          </div>
          <p className="text-muted text-sm leading-relaxed">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-3">Ontdek</h3>
          <ul className="space-y-1.5 text-muted">
            <li>
              <Link href="/tools" className="hover:text-foreground">
                Alle tools
              </Link>
            </li>
            <li>
              <Link href="/categories" className="hover:text-foreground">
                Categorieën
              </Link>
            </li>
            <li>
              <Link href="/tags" className="hover:text-foreground">
                Tags
              </Link>
            </li>
            <li>
              <Link href="/licenses" className="hover:text-foreground">
                Licenties
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-3">Lezen</h3>
          <ul className="space-y-1.5 text-muted">
            <li>
              <Link href="/blog" className="hover:text-foreground">
                Blog
              </Link>
            </li>
            <li>
              <Link
                href="/blog/lokaal-llm-draaien-ollama-vs-llama-cpp"
                className="hover:text-foreground"
              >
                Lokaal een LLM draaien
              </Link>
            </li>
            <li>
              <Link
                href="/blog/self-hosted-ai-stack-2026"
                className="hover:text-foreground"
              >
                Self-hosted AI stack
              </Link>
            </li>
            <li>
              <Link
                href="/blog/open-source-alternatieven-closed-source-ai"
                className="hover:text-foreground"
              >
                OSS alternatieven
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-3">Meer</h3>
          <ul className="space-y-1.5 text-muted">
            <li>
              <Link href="/about" className="hover:text-foreground">
                Over
              </Link>
            </li>
            <li>
              <Link href="/submit" className="hover:text-foreground">
                Tool insturen
              </Link>
            </li>
            <li>
              <a href="/feed.xml" className="hover:text-foreground">
                RSS feed
              </a>
            </li>
            <li>
              <a href="/feed.json" className="hover:text-foreground">
                JSON feed
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted">
          <p>
            © {new Date().getFullYear()} {siteConfig.organization.name}. Open
            source. Geen tracking.
          </p>
          <p>Gebouwd met Next.js + Tailwind.</p>
        </div>
      </div>
    </footer>
  );
}
