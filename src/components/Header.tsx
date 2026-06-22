import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "Tools" },
  { href: "/categories", label: "Categorieën" },
  { href: "/tags", label: "Tags" },
  { href: "/blog", label: "Blog" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <span className="inline-block size-7 rounded-md bg-gradient-to-br from-[var(--accent)] via-[var(--accent-5)] to-[var(--accent-4)] group-hover:scale-105 transition-transform" />
          <span className="font-semibold tracking-tight">
            <span className="text-gradient">OSS</span>{" "}
            <span className="text-foreground">AI Tools</span>
          </span>
        </Link>
        <nav className="flex items-center gap-0.5 sm:gap-1 text-sm overflow-x-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-2.5 sm:px-3 py-1.5 rounded-md text-muted hover:text-foreground hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/submit"
            className="ml-1 hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--accent)] hover:bg-[color-mix(in_oklab,var(--accent)_85%,white)] text-white transition-colors whitespace-nowrap"
          >
            + Tool insturen
          </Link>
        </nav>
      </div>
    </header>
  );
}
