import type { Metadata } from "next";
import { siteConfig } from "./site";
import type { Category, Tool } from "./types";

const SITE = siteConfig.url;

export interface PageSeoOptions {
  title: string;
  description?: string;
  path?: string; // e.g. "/tools"
  keywords?: string[];
  image?: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  locale?: string;
}

export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  keywords,
  image,
  noindex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  locale = siteConfig.locale,
}: PageSeoOptions): Metadata {
  const url = `${SITE}${path.startsWith("/") ? path : `/${path}`}`;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE}${image}`
    : `${SITE}${siteConfig.ogImage}`;

  // Append the site name to the page title (we don't use the layout's
  // title.template to keep behaviour predictable and avoid double-suffixing).
  const fullTitle = title.includes(siteConfig.name)
    ? title
    : `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords ?? [...siteConfig.keywords],
    authors: [{ name: siteConfig.organization.name }],
    creator: siteConfig.organization.name,
    publisher: siteConfig.organization.name,
    metadataBase: new URL(SITE),
    alternates: {
      canonical: url,
      languages: {
        [siteConfig.localeShort]: url,
        "x-default": url,
      },
    },
    openGraph: {
      type,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url,
      locale,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
      creator: siteConfig.twitter,
      site: siteConfig.twitter,
    },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

// ──────────────────────────────────────── JSON-LD helpers
// These return plain objects — wrap in <script type="application/ld+json">.

function ldScript(id: string, data: object) {
  return {
    id,
    type: "application/ld+json",
    data,
  };
}

export const ld = {
  organization() {
    return ldScript("ld-organization", {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE}#organization`,
      name: siteConfig.organization.name,
      legalName: siteConfig.organization.legalName,
      url: siteConfig.organization.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}${siteConfig.organization.logo}`,
        width: 512,
        height: 512,
      },
      foundingDate: siteConfig.organization.foundingDate,
      email: siteConfig.organization.contactEmail,
      areaServed: siteConfig.organization.areaServed,
      knowsLanguage: siteConfig.organization.knowsLanguage,
      sameAs: [
        "https://github.com/oss-ai-tools",
        "https://twitter.com/ossaitools",
      ],
    });
  },

  website() {
    return ldScript("ld-website", {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE}#website`,
      url: SITE,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: siteConfig.locale,
      publisher: { "@id": `${SITE}#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE}/tools?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    });
  },

  webPage(opts: {
    path: string;
    name: string;
    description: string;
    inLanguage?: string;
  }) {
    return ldScript("ld-webpage", {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE}${opts.path}#webpage`,
      url: `${SITE}${opts.path}`,
      name: opts.name,
      description: opts.description,
      inLanguage: opts.inLanguage ?? siteConfig.locale,
      isPartOf: { "@id": `${SITE}#website` },
      publisher: { "@id": `${SITE}#organization` },
    });
  },

  collectionPage(opts: { path: string; name: string; description: string; tools: Tool[] }) {
    const items = opts.tools.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE}/tools/${tool.slug}`,
      name: tool.name,
    }));
    return ldScript("ld-collection", {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE}${opts.path}#collection`,
      url: `${SITE}${opts.path}`,
      name: opts.name,
      description: opts.description,
      inLanguage: siteConfig.locale,
      isPartOf: { "@id": `${SITE}#website` },
      publisher: { "@id": `${SITE}#organization` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: opts.tools.length,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        itemListElement: items,
      },
    });
  },

  software(tool: Tool) {
    const cat = catName(tool.category);
    return ldScript("ld-software", {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${SITE}/tools/${tool.slug}#software`,
      name: tool.name,
      description: tool.description,
      url: `${SITE}/tools/${tool.slug}`,
      applicationCategory: cat,
      applicationSubCategory: "Open Source AI",
      operatingSystem: "Cross-platform",
      softwareVersion: "latest",
      softwareRequirements: "See project documentation",
      downloadUrl: tool.githubUrl,
      softwareHelp: tool.githubUrl,
      image: `${SITE}/tools/${tool.slug}/opengraph-image`,
      inLanguage: siteConfig.locale,
      isAccessibleForFree: true,
      license: `${SITE}/licenses#${tool.license.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      author: {
        "@type": "Organization",
        name: tool.name,
        url: tool.websiteUrl || tool.githubUrl,
      },
      publisher: { "@id": `${SITE}#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
      },
      aggregateRating: tool.stars
        ? {
            "@type": "AggregateRating",
            ratingValue: Math.min(5, 3.5 + tool.stars / 100).toFixed(1),
            ratingCount: tool.stars * 1000,
            bestRating: 5,
            worstRating: 1,
          }
        : undefined,
      featureList: tool.features.join(" • "),
      keywords: tool.tags.join(", "),
      sourceOrganization: {
        "@type": "Organization",
        name: tool.name,
        url: tool.githubUrl,
      },
    });
  },

  breadcrumbs(path: Array<{ name: string; href: string }>) {
    return ldScript("ld-breadcrumb", {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: path.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        item: `${SITE}${p.href}`,
      })),
    });
  },

  faq(questions: Array<{ question: string; answer: string }>) {
    if (questions.length === 0) return null;
    return ldScript("ld-faq", {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: questions.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: q.answer,
        },
      })),
    });
  },

  article(opts: {
    path: string;
    title: string;
    description: string;
    publishedTime: string;
    modifiedTime?: string;
    author?: string;
  }) {
    return ldScript("ld-article", {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${SITE}${opts.path}#article`,
      url: `${SITE}${opts.path}`,
      headline: opts.title,
      description: opts.description,
      inLanguage: siteConfig.locale,
      isPartOf: { "@id": `${SITE}#website` },
      publisher: { "@id": `${SITE}#organization` },
      author: {
        "@type": "Organization",
        name: opts.author ?? siteConfig.organization.name,
      },
      datePublished: opts.publishedTime,
      dateModified: opts.modifiedTime ?? opts.publishedTime,
    });
  },
};

function catName(slug: Category) {
  const map: Record<Category, string> = {
    "llms-inference": "DeveloperApplication",
    "code-assistants": "DeveloperApplication",
    "image-generation": "MultimediaApplication",
    "video-generation": "MultimediaApplication",
    "audio-voice": "MultimediaApplication",
    "rag-frameworks": "DeveloperApplication",
    "ai-agents": "DeveloperApplication",
    "vector-databases": "DatabaseApplication",
    "fine-tuning": "DeveloperApplication",
    "multimodal": "MultimediaApplication",
  };
  return map[slug];
}
