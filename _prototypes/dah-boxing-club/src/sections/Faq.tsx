import { faqs } from "../data/club";
import { Accordion } from "../components/Accordion";
import { SectionLabel } from "../components/SectionLabel";

type Props = { mode: "wireframe" | "hifi" };

export function Faq({ mode }: Props) {
  const items = faqs.map((f) => ({
    id: f.id,
    title: f.question,
    content: f.answer,
    meta: f.scope === "program" ? `Program · ${f.programId}` : "Club",
  }));

  return (
    <section
      id="faq"
      className="mx-auto max-w-6xl px-[var(--spacing-gutter)] py-[var(--spacing-section)]"
    >
      <SectionLabel number="10" title="Frequently asked questions" mode={mode} />
      <h2 className="font-display text-5xl sm:text-6xl">Questions</h2>
      <p className="mt-3 max-w-xl text-sm text-ink/70 sm:text-base">
        Shared club answers and program-specific details. Expand what you need —
        skip the rest.
      </p>
      <div className="mt-8">
        <Accordion items={items} mode={mode} />
      </div>
    </section>
  );
}
