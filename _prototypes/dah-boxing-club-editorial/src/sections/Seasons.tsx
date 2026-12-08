import { RevealText, SectionLabel } from "../components/RevealText";
import { club } from "../data/club";

export function Seasons() {
  const { headlineLines, body } = club.seasons;

  return (
    <section
      id="seasons"
      className="bg-cream px-[var(--spacing-gutter)] pb-[var(--spacing-section)] pt-4"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="06" title="Our seasons" />
        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.5rem,11vw,3.75rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em] text-ink"
          lines={[...headlineLines]}
          stagger={0.1}
        />
        <div className="mt-6 max-w-[40ch] space-y-4 text-[0.95rem] leading-relaxed text-muted">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
