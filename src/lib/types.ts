export type Category =
  | "llms-inference"
  | "code-assistants"
  | "image-generation"
  | "video-generation"
  | "audio-voice"
  | "rag-frameworks"
  | "ai-agents"
  | "vector-databases"
  | "fine-tuning"
  | "multimodal";

export type Tag =
  | "self-hostable"
  | "python"
  | "typescript"
  | "rust"
  | "cpp"
  | "go"
  | "cli"
  | "gui"
  | "web-ui"
  | "api"
  | "docker"
  | "desktop"
  | "browser"
  | "production-ready"
  | "beginner-friendly";

export interface Tool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  tags: Tag[];
  githubUrl: string;
  websiteUrl?: string;
  language: string;
  license: string;
  stars: number;
  features: string[];
  useCases: string[];
}

export interface CategoryMeta {
  slug: Category;
  name: string;
  description: string;
  icon: string;
}
