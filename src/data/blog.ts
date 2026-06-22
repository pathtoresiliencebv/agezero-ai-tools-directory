// Long-form articles for SEO (targeting long-tail keywords).
// Each article has unique metadata + body, rendered as a static page.

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  author: string;
  publishedTime: string;
  modifiedTime: string;
  readingMinutes: number;
  category: "guide" | "comparison" | "tutorial" | "opinion";
  body: string; // simple markdown
}

export const blogPosts: BlogPost[] = [
  {
    slug: "lokaal-llm-draaien-ollama-vs-llama-cpp",
    title: "Lokaal een LLM draaien: Ollama vs llama.cpp vs LM Studio (2026)",
    description:
      "Een eerlijke vergelijking van de drie populairste manieren om een open-source large language model lokaal te draaien — op snelheid, gemak, features en privacy.",
    keywords: [
      "lokaal LLM draaien",
      "Ollama vs llama.cpp",
      "LM Studio alternatief",
      "lokale LLM vergelijking",
      "self-hosted LLM",
    ],
    author: "OSS AI Tools",
    publishedTime: "2025-09-12",
    modifiedTime: "2026-05-08",
    readingMinutes: 9,
    category: "comparison",
    body: `De afgelopen twee jaar is het ecosysteem van open-source LLMs enorm gegroeid. Waar je in 2023 nog een server met meerdere A100's nodig had, draaien degelijke modellen als Llama 3, Mistral en Gemma tegenwoordig op een MacBook of een enkele consumenten-GPU. Maar welke tool kies je om ze aan de praat te krijgen?

In deze gids vergelijken we **Ollama**, **llama.cpp** en **LM Studio** — de drie populairste opties — op basis van installatie-gemak, performance, ecosysteem en flexibiliteit.

## 1. Ollama — gemak dient de mens

Ollama is dé keuze als je binnen vijf minuten een werkend lokaal LLM wilt hebben. Eén binary installeren, \`ollama pull llama3\` draaien, klaar. Onder de motorkap gebruikt het llama.cpp, maar het verbergt de complexiteit.

### Voordelen
- **Eén commando installatie** (macOS, Linux, Windows)
- **Modellen direct uit de registry** halen met \`ollama pull\`
- **REST API** out-of-the-box, OpenAI-compatible
- **Sterke cross-platform ondersteuning**

### Wanneer kies je Ollama?
Als je een snelle lokale chatbot, RAG-pipeline of dev-omgeving wilt opzetten zonder gedoe met quantisatie en flags. Perfect voor prototyping en persoonlijk gebruik.

## 2. llama.cpp — maximale controle

llama.cpp is de C++ referentie-implementatie. Het is de motor onder Ollama, LM Studio en tientallen andere tools, maar je kunt het ook direct gebruiken voor maximale controle over performance, geheugen en quantisatie.

### Voordelen
- **Optimale quantisatie** (Q4_K_M, Q5_K_M, Q8_0, etc.)
- **Draait op zwakke hardware** (inclusief Raspberry Pi)
- **CUDA, Metal, ROCm, Vulkan, SYCL** support
- **Geen externe runtime** nodig

### Wanneer kies je llama.cpp?
Als je edge devices voedt, exacte controle over performance nodig hebt, of maximale tokens/seconde uit je hardware wilt persen. Niet voor beginners.

## 3. LM Studio — desktop GUI voor non-developers

LM Studio is een Electron desktop app waarmee je modellen kunt downloaden, chatten en als OpenAI-compatible server kunt draaien — allemaal zonder terminal.

### Voordelen
- **Mooie, intuïtieve UI**
- **Ingebouwde model browser** (Hugging Face integratie)
- **OpenAI-compatible lokale server**
- **Geen command-line kennis vereist**

### Wanneer kies je LM Studio?
Als je lokaal met LLMs wilt experimenteren maar geen developer bent, of als je snel verschillende modellen wilt vergelijken zonder configuratiebestanden.

## Vergelijking op een rij

| Kenmerk | Ollama | llama.cpp | LM Studio |
|---|---|---|---|
| Installatie | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Performance | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Flexibiliteit | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ |
| Beginners | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| API | ✅ | ⚠️ (via server) | ✅ |

## Conclusie

Er is geen "beste" keuze — het hangt af van je doel:

- **Snel aan de slag?** → Ollama
- **Maximale performance of edge?** → llama.cpp
- **Geen terminal, mooie UI?** → LM Studio

Voor de meeste developers raden we **Ollama** aan als startpunt. Als je later meer controle nodig hebt, kun je altijd naar llama.cpp of LM Studio overstappen — de modellen (GGUF) zijn compatibel.

Bekijk de [volledige directory van LLM-tools](/categories/llms-inference) om zelf te vergelijken.`,
  },
  {
    slug: "self-hosted-ai-stack-2026",
    title: "Een self-hosted AI stack opzetten in 2026 — de complete gids",
    description:
      "Hoe zet je een complete self-hosted AI-stack op — van inference tot RAG tot monitoring — met uitsluitend open-source componenten. Inclusief hardware-advies.",
    keywords: [
      "self-hosted AI",
      "lokale AI stack",
      "open source AI infra",
      "RAG zelf hosten",
      "LLaMA-Factory",
    ],
    author: "OSS AI Tools",
    publishedTime: "2025-11-20",
    modifiedTime: "2026-05-15",
    readingMinutes: 14,
    category: "guide",
    body: `Steeds meer teams willen hun AI-infrastructuur volledig in eigen huis draaien — om kosten, privacy, controle of gewoon snelheid. Maar waar begin je? In deze gids bouwen we een complete self-hosted AI stack, laag voor laag, met uitsluitend open-source componenten.

## Wat heb je nodig?

Een self-hosted AI stack bestaat typisch uit:

1. **Inference layer** — waar de modellen draaien
2. **RAG/Application layer** — koppelt modellen aan je data
3. **Vector database** — voor semantische zoek
4. **Observability** — logs, metrics, traces
5. **Frontend / API** — waarmee eindgebruikers werken

Laten we elke laag inrichten.

## Laag 1: Inference

Je hebt ruwweg drie opties:

### Lokaal (development)
- **[Ollama](/tools/ollama)** — makkelijkste setup
- **[LM Studio](/tools/lm-studio)** — GUI voor niet-developers
- **[llama.cpp](/tools/llama-cpp)** — voor edge/embedded

### Self-hosted server (production)
- **[vLLM](/tools/vllm)** — high-throughput GPU serving
- **[TGI](/tools/tgi)** — Hugging Face's serving stack
- **[Xinference](/tools/xinference)** — multi-model platform

### Gedistribueerd (enterprise)
- **[SGLang](/tools/sglang)** — gestructureerde output
- Ray Serve of Triton Inference Server

Voor de meeste teams is **Ollama** of **vLLM** het startpunt.

## Laag 2: RAG / Application

Hier maak je modellen relevant voor jouw data. Opties:

- **[LangChain](/tools/langchain)** — de standaard, met de meeste integraties
- **[LlamaIndex](/tools/llamaindex)** — sterke data connectors
- **[Haystack](/tools/haystack)** — pipeline-first design
- **[DSPy](/tools/dspy)** — programmeerbare pipelines met optimalisatie
- **[AnythingLLM](/tools/anythingllm)** — alles-in-één desktop app

Voor visuele builders: **[Flowise](/tools/flowise)** of **[Langflow](/tools/langflow)**.

## Laag 3: Vector database

Sla je embeddings op voor retrieval:

- **[Qdrant](/tools/qdrant)** — Rust-based, snel en feature-rijk
- **[Chroma](/tools/chroma)** — super developer-friendly
- **[Milvus](/tools/milvus)** — voor schaal (miljarden vectoren)
- **[Weaviate](/tools/weaviate)** — GraphQL + modules
- **[pgvector](/tools/pgvector)** — als je al Postgres gebruikt

Voor de meeste projecten: **Qdrant** of **Chroma**.

## Laag 4: Frontend

Hoe gaan eindgebruikers met je stack werken?

- **[Open WebUI](/tools/open-webui)** — self-hosted ChatGPT-achtige interface
- **[AnythingLLM](/tools/anythingllm)** — multi-workspace
- **[Perplexica](/tools/perplexica)** — als je een zoekinterface wilt
- Custom Next.js / React app met [Vercel AI SDK](https://sdk.vercel.ai) of LangChain.js

## Laag 5: Observability

Wat je niet ziet, kun je niet debuggen. Tools:

- **[LangSmith](https://docs.smith.langchain.com)** (SaaS) of **[LangFuse](https://langfuse.com)** (self-hostable)
- **Prometheus + Grafana** voor metrics
- **OpenTelemetry** voor traces
- **Loki** voor logs

## Laag 6: Fine-tuning (optioneel)

Voor domein-specifieke aanpassingen:

- **[LLaMA-Factory](/tools/llama-factory)** — unified framework
- **[Unsloth](/tools/unsloth)** — 2-5x sneller
- **[PEFT](/tools/peft)** — LoRA, QLoRA, IA³
- **[DeepSpeed](/tools/deepspeed)** — voor zeer grote modellen

## Een voorbeeld-stack

Voor een middelgroot team dat een RAG-applicatie bouwt:

\`\`\`
[Next.js frontend] → [Open WebUI of custom chat]
        ↓
[LangChain / LlamaIndex] ←→ [Qdrant]
        ↓
[vLLM met Llama 3.1 70B]
        ↓
[GPU server: 1-2x A100 of 4x L40S]
\`\`\`

## Hardware-aanbevelingen

| Use case | Minimum | Aanbevolen |
|---|---|---|
| Development (3-8B) | 16GB RAM / M1 | 32GB + RTX 4090 |
| Small production (8-13B) | 1x A100 40GB | 2x A100 80GB |
| Large production (70B+) | 4x A100 80GB | 8x H100 |
| Edge / embedded | Raspberry Pi 5 | Jetson Orin |

## Beveiliging

Vergeet niet:

- **Authenticatie** op alle endpoints (bijv. met Authentik of Keycloak)
- **TLS** overal, ook intern
- **Rate limiting** (Traefik, NGINX)
- **Audit logs** voor compliance
- **Network segmentation** — inference op apart VLAN

## Volgende stappen

Bekijk de [complete directory](/tools) om de tools te vergelijken die bij jouw stack passen, of spring direct naar een [categorie](/categories) om gerichter te zoeken.`,
  },
  {
    slug: "open-source-alternatieven-closed-source-ai",
    title: "Open source alternatieven voor populaire closed-source AI tools",
    description:
      "Voor elk groot closed-source AI product bestaat er tegenwoordig een volwaardig open source alternatief. Een overzicht van de beste drops-in: van ChatGPT tot Midjourney.",
    keywords: [
      "open source alternatief",
      "ChatGPT alternatief",
      "Midjourney alternatief",
      "open source AI",
      "self-hosted AI",
    ],
    author: "OSS AI Tools",
    publishedTime: "2026-01-08",
    modifiedTime: "2026-05-20",
    readingMinutes: 8,
    category: "guide",
    body: `Het open-source AI-ecosysteem is in recordtijd volwassen geworden. Voor vrijwel elk populair closed-source AI product bestaat er nu een serieus alternatief dat je zelf kunt hosten, aanpassen en auditen.

Hier is een overzicht van de beste drops-in.

## ChatGPT → Open WebUI + Ollama

**[Open WebUI](/tools/open-webui)** is een feature-rijke self-hostable chat interface die werkt met **[Ollama](/tools/ollama)** als backend. Multi-user, RBAC, voice, image generation en RAG ingebouwd.

\`\`\`bash
docker run -d -p 3000:8080 \\
  --add-host=host.docker.internal:host-gateway \\
  -v open-webui:/app/backend/data \\
  --name open-webui \\
  ghcr.io/open-webui/open-webui:main
\`\`\`

Inclusief: custom system prompts, model switching, file uploads, image generation en meer.

## Midjourney → ComfyUI / Stable Diffusion WebUI

Voor beeldgeneratie heb je twee sterke opties:

- **[ComfyUI](/tools/comfyui)** — node-based, reproduceerbaar, populair bij professionals
- **[Stable Diffusion WebUI](/tools/stable-diffusion-webui)** — de iconische A1111, met alle extensies

Beide draaien modellen als SDXL, Flux en de talloze community finetunes. Resultaten zijn vergelijkbaar met of beter dan Midjourney, mits je de juiste modellen en LoRA's gebruikt.

## GitHub Copilot → Continue / Tabby

- **[Continue](/tools/continue)** — open source AI code assistant in VS Code en JetBrains
- **[Tabby](/tools/tabby)** — self-hosted met eigen model server

Beide werken met cloud of lokale modellen. Tabby is volledig self-hostable (geen data verlaat je infra), Continue is flexibeler qua model-keuze.

## ElevenLabs / Murf → Coqui TTS / OpenVoice

Voor text-to-speech en voice cloning:

- **[Coqui TTS](/tools/coqui-tts)** — XTTS v2 voor snelle voice cloning
- **[OpenVoice](/tools/openvoice)** — instant cloning met tone-controle
- **[Piper](/tools/piper-tts)** — snelle neural TTS voor embedded

## Descript / Otter → Whisper / Faster-Whisper

Voor transcription:

- **[Whisper](/tools/whisper)** — de referentie (OpenAI)
- **[Faster-Whisper](/tools/faster-whisper)** — 4x sneller, lager geheugen

## Notion AI → AnythingLLM + RAG

**[AnythingLLM](/tools/anythingllm)** is een complete desktop RAG-applicatie: drag-and-drop documents, multi-workspace, en integreert met elke LLM. Geen cloud lock-in.

## Runway / Pika → Open-Sora / CogVideoX / Mochi

Voor video generation:

- **[Open-Sora](/tools/opensora)** — schaalbare text-to-video
- **[CogVideoX](/tools/cogvideox)** — sterke prompt volgzaamheid
- **[Mochi](/tools/mochi)** — HD video met goede motion

Deze zijn nog niet helemaal op Runway-niveau voor productie, maar verbeteren snel.

## Een complete open source setup

Als je alles in eigen huis wilt:

| Closed source | Open source |
|---|---|
| ChatGPT | [Ollama](/tools/ollama) + [Open WebUI](/tools/open-webui) |
| GitHub Copilot | [Continue](/tools/continue) of [Tabby](/tools/tabby) |
| Midjourney | [ComfyUI](/tools/comfyui) |
| ElevenLabs | [Coqui TTS](/tools/coqui-tts) |
| Descript | [Faster-Whisper](/tools/faster-whisper) |
| Notion AI | [AnythingLLM](/tools/anythingllm) |
| Perplexity | [Perplexica](/tools/perplexica) |
| Pinecone | [Qdrant](/tools/qdrant) of [pgvector](/tools/pgvector) |

## Wanneer is closed source nog beter?

Eerlijkheidshalve: niet alles kan volledig open source.

- **Nieuwste frontier modellen** (GPT-5, Claude 4.5) presteren nog steeds beter dan open alternatieven
- **Massaal schalen** is vaak makkelijker met cloud providers
- **Sommige verticale tools** (bijv. bepaalde video editors) hebben nog geen open equivalent

De trend is duidelijk: het gat wordt elke maand kleiner. Voor 80% van de use cases is open source in 2026 al goed genoeg, en je krijgt er privacy, controle en aanpasbaarheid bij.

Bekijk de [volledige directory](/tools) om zelf te kiezen.`,
  },
];
