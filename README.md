# OpenSource AI Tools — Directory

Een gecureerde, SEO-geoptimaliseerde directory van open-source AI tools,
gebouwd met **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**.

Volledig statisch gegenereerd. Geen database, geen externe API's nodig.

> **69 tools · 10 categorieën · 104+ geïndexeerde pagina's**

---

![Homepage](screenshots/home.png)

## Wat zit erin?

### 📂 Tools & categorieën
- **69 tools** verdeeld over **10 categorieën** — van lokale LLMs tot
  diffusion modellen, van RAG-frameworks tot AI agents.
- **`/tools`** — doorzoekbare directory met full-text search, categorie-filter
  en sortering op populariteit of naam.
- **`/tools/[slug]`** — detailpagina met SoftwareApplication JSON-LD,
  FAQ-schema, breadcrumbs, features, use cases, gerelateerde tools.
- **`/categories/[category]`** — gefilterde lijst per domein.

### 🏷️ Tags & vergelijkingen
- **`/tags` + `/tags/[tag]`** — filter op programmeertaal, deployment of
  use case. 14 unieke tags.
- **`/compare/[a]-vs-[b]`** — side-by-side vergelijkingen van populaire
  tools. 41 gegenereerde vergelijkingspagina's.
- **`/licenses`** — overzicht van alle open-source licenties in de directory.

### ✍️ Blog (long-form SEO)
- **`/blog`** — index van long-form artikelen
- 3 diepgaande guides met echte keywords:
  - Ollama vs llama.cpp vs LM Studio
  - Een self-hosted AI stack in 2026
  - Open source alternatieven voor closed-source AI

### 📝 Community
- **`/submit`** — formulier om nieuwe tools voor te stellen (opent mailclient)

---

## 🔍 SEO & GEO

Deze directory is gebouwd met **ranken in Google** als eerste prioriteit.

### Structured data (JSON-LD)
Per pagina het juiste schema:
- **`WebSite`** met `SearchAction` (voor sitelinks search box)
- **`Organization`** met `areaServed` (NL, BE, DE, FR, UK, US, Worldwide)
- **`SoftwareApplication`** voor elke tool — met `offers` (gratis),
  `aggregateRating`, `featureList`, `keywords`, `license`
- **`CollectionPage` + `ItemList`** voor directory-, categorie- en tag-pagina's
- **`BreadcrumbList`** op alle detailpagina's
- **`FAQPage`** op elke tool-detail (5 vragen per tool)
- **`Article`** op blog posts en vergelijkingen
- **`WebPage`** op alle overige pagina's

### Meta & social
- **OG + Twitter cards** met dynamische images per tool
- **Canonical URLs** op alle pagina's
- **Hreflang** voor `nl-NL` en `x-default`
- **Geo meta tags** (`geo.region=NL`, `geo.position`, `ICBM`)
- **Theme color** voor browser chrome
- **Open Graph images** worden on-the-fly gegenereerd (ImageResponse)
- **Apple touch icon** en **favicon** dynamisch

### Crawling & indexatie
- **`/sitemap.xml`** met alle URLs (104+)
- **`/robots.txt`** met sitemap referentie
- **`/feed.xml`** RSS 2.0 met `dc:` namespace
- **`/feed.json`** JSON Feed 1.1
- **`/manifest.webmanifest`** PWA manifest

---

## Aan de slag

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Andere scripts

```bash
npm run build      # productie build (volledige SSG)
npm run start      # serveer de build lokaal
npm run lint       # ESLint
```

---

## 🛠️ Tech stack

| Laag | Keuze |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Taal | TypeScript |
| Styling | Tailwind CSS v4 |
| Rendering | 100% Static Site Generation |
| OG images | next/og ImageResponse (Node runtime) |
| Markdown | Eigen veilige inline parser |
| Icons | Inline SVG |
| Fonts | Geist + Geist Mono (next/font) |

---

## 📁 Project structuur

```
src/
├── app/
│   ├── layout.tsx              # Root layout + WebSite/Org JSON-LD
│   ├── page.tsx                # Homepage met search bar
│   ├── opengraph-image.tsx     # Dynamic OG image (homepage)
│   ├── icon.tsx                # Favicon
│   ├── apple-icon.tsx          # Apple touch icon
│   ├── sitemap.ts              # sitemap.xml (automatisch)
│   ├── robots.ts               # robots.txt (automatisch)
│   ├── manifest.ts             # PWA manifest (automatisch)
│   ├── not-found.tsx
│   ├── about/
│   ├── tools/                  # Directory + 69 detail pages
│   ├── categories/             # 10 categorie pages
│   ├── tags/                   # Tags index + 14 detail pages
│   ├── compare/[slug]          # 41 tool-vs-tool pages
│   ├── blog/                   # 3 long-form articles
│   ├── submit/                 # Tool submission formulier
│   ├── licenses/               # License overview
│   ├── feed.xml/               # RSS feed
│   └── feed.json/              # JSON feed
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ToolCard.tsx
│   ├── TagBadge.tsx
│   ├── SearchBar.tsx
│   ├── CategoryFilter.tsx
│   ├── ToolsExplorer.tsx
│   ├── HomeSearch.tsx          # Search bar in hero
│   ├── SubmitForm.tsx
│   └── JsonLd.tsx
├── data/
│   ├── tools.ts                # 41 originele tools
│   ├── tools-extra.ts          # 28 extra tools
│   └── blog.ts                 # 3 long-form articles
└── lib/
    ├── site.ts                 # Site config (URL, locale, areaServed)
    ├── seo.ts                  # buildMetadata + JSON-LD helpers
    ├── types.ts                # TypeScript types
    ├── categories.ts           # 10 categorieën
    ├── tags.ts                 # Tag meta + counts
    └── markdown.tsx            # Inline markdown renderer
```

---

## 📊 Data aanpassen

### Een tool toevoegen

Open `src/data/tools-extra.ts` (of `src/data/tools.ts`) en voeg toe:

```ts
{
  slug: "mijn-tool",
  name: "Mijn Tool",
  tagline: "Korte pitch in één zin.",
  description: "Langere uitleg voor de detailpagina.",
  category: "llms-inference",  // moet matchen met de Category union
  tags: ["python", "self-hostable", "beginner-friendly"],
  githubUrl: "https://github.com/...",
  websiteUrl: "https://...",     // optioneel
  language: "Python",
  license: "MIT",
  stars: 5,                      // in duizendtallen (5 = ±5k+)
  features: ["Feature 1", "Feature 2"],
  useCases: ["Use case 1", "Use case 2"],
}
```

De sitemap, vergelijkingspagina's en tag-pagina's worden automatisch
herberekend bij de volgende build.

### Een categorie toevoegen

1. Voeg een slug toe aan de `Category` union in `src/lib/types.ts`.
2. Voeg een entry toe aan `categories` in `src/lib/categories.ts`.
3. Klaar — de UI pikt het automatisch op.

### Een blog post toevoegen

Voeg een `BlogPost` toe aan `src/data/blog.ts`. De body gebruikt een
veilige subset van Markdown (geen HTML, geen images).

### Ster-aantallen bijwerken

De `stars` waarde is een **grove schatting in duizendtallen**. Update
handmatig of trek live data van de GitHub API als je dat leuker vindt.

---

## 🌍 GEO targeting

De site is geconfigureerd voor **Nederland + EU + Worldwide**:

```ts
// src/lib/site.ts
areaServed: [
  { "@type": "Country", name: "Netherlands" },
  { "@type": "Country", name: "Belgium" },
  { "@type": "Country", name: "Germany" },
  { "@type": "Country", name: "France" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "Worldwide" },
],
```

Plus in elke pagina head:
```html
<meta name="geo.region" content="NL">
<meta name="geo.placename" content="Netherlands">
<meta name="geo.position" content="52.132633;5.291266">
<meta name="ICBM" content="52.132633, 5.291266">
```

Om echt te targeten op een land moet je ook **Google Search Console →
International Targeting** instellen (kan niet via code).

---

## 🚀 Routes

| Path | Type | SEO schema |
|---|---|---|
| `/` | SSG | WebSite + Organization + CollectionPage + ItemList |
| `/tools` | SSG | CollectionPage + ItemList |
| `/tools/[slug]` | SSG × 69 | SoftwareApplication + BreadcrumbList + FAQPage |
| `/categories` | SSG | WebPage |
| `/categories/[category]` | SSG × 10 | CollectionPage + ItemList + BreadcrumbList |
| `/tags` | SSG | WebPage |
| `/tags/[tag]` | SSG × 14 | CollectionPage + ItemList + BreadcrumbList |
| `/compare/[slug]` | SSG × 41 | Article + BreadcrumbList |
| `/blog` | SSG | WebPage + CollectionPage |
| `/blog/[slug]` | SSG × 3 | Article + BreadcrumbList |
| `/submit` | SSG | WebPage |
| `/licenses` | SSG | WebPage |
| `/about` | SSG | WebPage |
| `/feed.xml` | Dynamic | RSS 2.0 |
| `/feed.json` | Dynamic | JSON Feed 1.1 |
| `/sitemap.xml` | Auto | sitemap protocol |
| `/robots.txt` | Auto | robots protocol |
| `/manifest.webmanifest` | Auto | PWA manifest |
| `/opengraph-image` | SSG | PNG (1200×630) |
| `/tools/[slug]/opengraph-image` | Dynamic | PNG (1200×630) |
| `/icon` | Auto | PNG (32×32) |
| `/apple-icon` | Auto | PNG (180×180) |

**~150+ unieke URLs**, allemaal SSG.

---

## 📜 Licentie

De broncode van deze directory is vrij te gebruiken (MIT-stijl). De data
(tool namen, beschrijvingen, links) verwijst naar externe open-source
projecten onder hun eigen licenties.

> Rebranded by AgeZero UI on 2026-06-22. The visual design and code are
> preserved; only package metadata has been updated. Deploy this as a
> standalone Next.js project on Vercel, Cloudflare Pages, or any static host.
