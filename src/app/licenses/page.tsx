import Link from "next/link";
import { allTools } from "@/data/tools";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Licenties",
  description:
    "Overzicht van de open-source licenties die worden gebruikt door de tools in deze directory.",
  path: "/licenses",
  keywords: ["open source licenties", "MIT", "Apache 2.0", "GPL"],
});

const licenseInfo: Record<
  string,
  { name: string; description: string; url: string }
> = {
  "MIT": {
    name: "MIT License",
    description:
      "Een permissieve licentie die je vrijwel alles toestaat — gebruik, wijzigen, distribueren — zolang je de auteursrechten vermeldt.",
    url: "https://opensource.org/licenses/MIT",
  },
  "Apache 2.0": {
    name: "Apache License 2.0",
    description:
      "Permissieve licentie vergelijkbaar met MIT, met expliciete patentbescherming voor contributors.",
    url: "https://www.apache.org/licenses/LICENSE-2.0",
  },
  "BSD": {
    name: "BSD License",
    description:
      "Permissieve licentie met lichte voorwaarden rondom auteursrechten en disclaimers.",
    url: "https://opensource.org/licenses/BSD-3-Clause",
  },
  "BSD-3": {
    name: "BSD 3-Clause License",
    description:
      "BSD-variant die expliciet vereist dat de namen van de auteurs niet zonder toestemming worden gebruikt voor endorsement.",
    url: "https://opensource.org/licenses/BSD-3-Clause",
  },
  "GPL": {
    name: "GNU General Public License",
    description:
      "Copyleft-licentie — afgeleide werken moeten onder dezelfde licentie worden verspreid.",
    url: "https://www.gnu.org/licenses/gpl-3.0.html",
  },
  "AGPL": {
    name: "GNU Affero General Public License",
    description:
      "Sterke copyleft-licentie die ook netwerk-distributie (SaaS) als 'distribution' beschouwt.",
    url: "https://www.gnu.org/licenses/agpl-3.0.html",
  },
  "MPL 2.0": {
    name: "Mozilla Public License 2.0",
    description:
      "File-level copyleft: wijzigingen aan MPL-files moeten open source blijven, maar je kunt ze combineren met proprietaire code.",
    url: "https://www.mozilla.org/en-US/MPL/2.0/",
  },
  "PostgreSQL": {
    name: "PostgreSQL License",
    description:
      "Permissieve BSD-stijl licentie, vergelijkbaar met MIT/BSD.",
    url: "https://www.postgresql.org/about/licence/",
  },
  "Proprietary (free for personal use)": {
    name: "Proprietary (free for personal use)",
    description:
      "Closed-source binaire die gratis is voor persoonlijk gebruik; commercieel gebruik vereist vaak een betaalde licentie.",
    url: "#",
  },
  "MIT + Commercial": {
    name: "MIT + Commercial dual-license",
    description:
      "Beschikbaar onder MIT voor de community, met een aparte commerciële licentie voor bedrijven die geen MIT willen gebruiken.",
    url: "#",
  },
};

export default function LicensesPage() {
  const counts = new Map<string, number>();
  for (const t of allTools) {
    counts.set(t.license, (counts.get(t.license) ?? 0) + 1);
  }
  const entries = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          <span className="text-gradient">Licenties</span>
        </h1>
        <p className="text-muted mt-2 max-w-2xl">
          De tools in deze directory worden uitgebracht onder verschillende
          open-source licenties. Hieronder een overzicht met uitleg en counts.
        </p>
      </header>

      <div className="space-y-4">
        {entries.map(([key, count]) => {
          const info = licenseInfo[key] ?? {
            name: key,
            description: "Open-source licentie.",
            url: "#",
          };
          return (
            <div key={key} className="card p-6">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h2 className="text-lg font-semibold tracking-tight">
                  {info.name}
                </h2>
                <span className="chip chip-accent">
                  {count} tool{count === 1 ? "" : "s"}
                </span>
              </div>
              <p className="text-muted text-sm mt-2">{info.description}</p>
              <div className="mt-3 flex items-center gap-3 text-sm">
                <Link
                  href={`/tools?q=${encodeURIComponent(key)}`}
                  className="text-[var(--accent)] hover:underline"
                >
                  Bekijk tools met deze licentie →
                </Link>
                {info.url !== "#" && (
                  <a
                    href={info.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-muted hover:text-foreground"
                  >
                    Officiële tekst ↗
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <JsonLd
        data={ld.webPage({
          path: "/licenses",
          name: "Open-source licenties",
          description: "Overzicht van licenties van de tools in de directory.",
        })}
        id="licenses"
      />
    </div>
  );
}
