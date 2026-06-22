import { SubmitForm } from "@/components/SubmitForm";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, ld } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Tool insturen",
  description:
    "Stel een open-source AI tool voor die we zouden moeten opnemen in de directory.",
  path: "/submit",
  keywords: ["tool insturen", "submit", "AI tool voorstellen"],
});

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
      <header className="mb-6">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Tool <span className="text-gradient">insturen</span>
        </h1>
        <p className="text-muted mt-2">
          Ken je een open-source AI tool die niet in de directory staat? Stel
          hem voor — we beoordelen elke inzending en nemen contact op als we
          vragen hebben.
        </p>
      </header>

      <SubmitForm />

      <section className="mt-8 text-sm text-muted">
        <h2 className="font-semibold text-foreground">Wat we zoeken</h2>
        <ul className="list-disc pl-5 mt-2 space-y-1.5">
          <li>Open-source (bekijk of de licentie in de top-50 staat)</li>
          <li>Actief onderhouden of een mature, veelgebruikt project</li>
          <li>Een echte AI/ML use case — niet alleen een wrapper om GPT</li>
          <li>Duidelijke documentatie en installatie-instructies</li>
        </ul>
      </section>

      <JsonLd
        data={ld.webPage({
          path: "/submit",
          name: "Tool insturen",
          description: "Stel een open-source AI tool voor.",
        })}
        id="submit"
      />
    </div>
  );
}
