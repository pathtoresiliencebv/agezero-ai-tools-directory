import type { Tag } from "./types";
import { allTools } from "@/data/tools";

export const tagLabels: Record<Tag, string> = {
  "self-hostable": "Self-hostable",
  "python": "Python",
  "typescript": "TypeScript",
  "rust": "Rust",
  "cpp": "C++",
  "go": "Go",
  "cli": "Command-line",
  "gui": "GUI",
  "web-ui": "Web UI",
  "api": "API",
  "docker": "Docker",
  "desktop": "Desktop app",
  "browser": "Browser",
  "production-ready": "Productie-klaar",
  "beginner-friendly": "Beginner-vriendelijk",
};

export const tagDescriptions: Record<Tag, string> = {
  "self-hostable": "Tools die je volledig op je eigen infrastructuur kunt draaien — geen cloud vereist.",
  "python": "Projecten primair geschreven in Python, vaak met sterke ML- en datascience-ecosystemen.",
  "typescript": "TypeScript-gebaseerde tools, met sterke typing en goede IDE-ondersteuning.",
  "rust": "Rust-implementaties staan bekend om performance en memory safety.",
  "cpp": "C++-tools draaien vaak het snelst en op de breedste hardware.",
  "go": "Go-projecten zijn populair voor serving, CLI en infra-tools.",
  "cli": "Command-line interfaces voor power-users en automatisering.",
  "gui": "Tools met een grafische interface voor visueel werk.",
  "web-ui": "Web-gebaseerde interfaces die in de browser draaien.",
  "api": "Tools die een HTTP/REST/gRPC API aanbieden voor integratie.",
  "docker": "Eenvoudig te draaien via Docker images en compose files.",
  "desktop": "Native desktop apps voor Mac, Windows en/of Linux.",
  "browser": "Draait direct in je browser zonder installatie.",
  "production-ready": "Getest, stabiel en geschikt voor productie-omgevingen.",
  "beginner-friendly": "Makkelijk op te zetten met goede documentatie en defaults.",
};

export function toolsWithTag(tag: Tag) {
  return allTools.filter((t) => t.tags.includes(tag));
}

export function allTagSlugs(): Tag[] {
  const set = new Set<Tag>();
  for (const t of allTools) for (const tag of t.tags) set.add(tag);
  return Array.from(set);
}

export function tagCounts(): Record<Tag, number> {
  const counts = {} as Record<Tag, number>;
  for (const t of allTools) {
    for (const tag of t.tags) {
      counts[tag] = (counts[tag] ?? 0) + 1;
    }
  }
  return counts;
}
