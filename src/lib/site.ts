// Central site configuration. Update baseUrl to your real domain before deploy.
export const siteConfig = {
  name: "OSS AI Tools",
  shortName: "OSS AI Tools",
  tagline: "Een gecureerde directory van open-source AI tools",
  description:
    "Ontdek de beste open-source AI tools — van lokale LLMs tot diffusion modellen, van RAG-frameworks tot AI agents. Gecureerd, up-to-date en volledig doorzoekbaar.",
  descriptionEn:
    "Discover the best open-source AI tools — from local LLMs to diffusion models, RAG frameworks to AI agents. Curated, up-to-date and fully searchable.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://oss-ai-tools.example.com",
  locale: "nl_NL",
  localeShort: "nl",
  ogImage: "/og-default.png",
  twitter: "@ossaitools",
  organization: {
    name: "OSS AI Tools",
    legalName: "OSS AI Tools",
    url: "https://oss-ai-tools.example.com",
    logo: "/icon",
    foundingDate: "2025",
    contactEmail: "hello@oss-ai-tools.example.com",
    areaServed: [
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "Belgium" },
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Worldwide" },
    ],
    knowsLanguage: ["nl-NL", "en-US"],
  },
  keywords: [
    "open source AI",
    "opensource AI",
    "AI tools",
    "open source AI tools",
    "lokale LLM",
    "local LLM",
    "open source machine learning",
    "AI directory",
    "self-hosted AI",
    "open source ChatGPT",
    "Ollama",
    "Stable Diffusion",
    "LangChain",
    "RAG",
    "vector database",
    "AI agents",
    "fine-tuning",
    "diffusion models",
    "open source alternatief",
    "AI tools directory",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
