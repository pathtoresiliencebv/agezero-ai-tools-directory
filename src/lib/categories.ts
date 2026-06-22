import type { CategoryMeta } from "./types";

export const categories: CategoryMeta[] = [
  {
    slug: "llms-inference",
    name: "LLMs & Inference",
    description: "Draai large language models lokaal of op je eigen infrastructuur.",
    icon: "🧠",
  },
  {
    slug: "code-assistants",
    name: "Code Assistants",
    description: "AI-powered coding hulp in je editor, terminal of CI.",
    icon: "💻",
  },
  {
    slug: "image-generation",
    name: "Image Generation",
    description: "Genereer, bewerk en beoordeel afbeeldingen met diffusion models.",
    icon: "🎨",
  },
  {
    slug: "video-generation",
    name: "Video Generation",
    description: "Creëer en animeer video's met open modellen.",
    icon: "🎬",
  },
  {
    slug: "audio-voice",
    name: "Audio & Voice",
    description: "Speech-to-text, text-to-speech, voice cloning en muziek.",
    icon: "🎙️",
  },
  {
    slug: "rag-frameworks",
    name: "RAG & Frameworks",
    description: "Frameworks om LLMs te koppelen aan je eigen data.",
    icon: "🔗",
  },
  {
    slug: "ai-agents",
    name: "AI Agents",
    description: "Multi-step agenten die zelfstandig taken uitvoeren.",
    icon: "🤖",
  },
  {
    slug: "vector-databases",
    name: "Vector Databases",
    description: "Opslag en zoek voor embeddings op schaal.",
    icon: "📦",
  },
  {
    slug: "fine-tuning",
    name: "Fine-tuning",
    description: "Train en fine-tune open modellen op je eigen data.",
    icon: "🛠️",
  },
  {
    slug: "multimodal",
    name: "Multimodal",
    description: "Modellen die tekst, beeld, audio en video combineren.",
    icon: "✨",
  },
];

export const categoryMap = Object.fromEntries(
  categories.map((c) => [c.slug, c]),
) as Record<CategoryMeta["slug"], CategoryMeta>;
