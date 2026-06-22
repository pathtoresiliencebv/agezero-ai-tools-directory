import type { Tag } from "@/lib/types";

interface TagBadgeProps {
  tag: Tag;
  variant?: "default" | "accent";
}

const tagLabels: Record<Tag, string> = {
  "self-hostable": "self-hostable",
  python: "python",
  typescript: "typescript",
  rust: "rust",
  cpp: "C++",
  go: "go",
  cli: "cli",
  gui: "gui",
  "web-ui": "web-ui",
  api: "api",
  docker: "docker",
  desktop: "desktop",
  browser: "browser",
  "production-ready": "production-ready",
  "beginner-friendly": "beginner-friendly",
};

export function TagBadge({ tag, variant = "default" }: TagBadgeProps) {
  return (
    <span className={variant === "accent" ? "chip chip-accent" : "chip"}>
      {tagLabels[tag]}
    </span>
  );
}
