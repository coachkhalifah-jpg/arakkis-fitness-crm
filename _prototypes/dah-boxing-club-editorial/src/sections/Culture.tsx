import { RevealText, SectionLabel } from "../components/RevealText";

const values = ["Respect.", "Kindness.", "Humility."];

export function Culture() {
  return (
    <section
      id="culture"
      className="bg-orange px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-ink"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="03" title="Our culture" tone="on-orange" />
        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2rem,9vw,3rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
          lines={["Everyone starts", "somewhere."]}
          stagger={0.1}
        />
        <p className="mt-5 text-[0.95rem] leading-relaxed text-ink/80">
          Regardless of experience, all we ask is that you show up with:
        </p>
        <ul className="mt-8 border-t border-ink/20">
          {values.map((value) => (
            <li
              key={value}
              className="border-b border-ink/20 py-5 text-[clamp(1.75rem,8vw,2.5rem)] font-semibold uppercase leading-none tracking-[-0.03em]"
            >
              {value}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
