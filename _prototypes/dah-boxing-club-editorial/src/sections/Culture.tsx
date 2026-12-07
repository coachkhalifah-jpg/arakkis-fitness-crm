import { useRef } from "react";
import { RevealText, SectionLabel } from "../components/RevealText";
import { useScrollReveal } from "../lib/useScrollReveal";

const values = ["Respect.", "Kindness.", "Humility."];

function ValueList() {
  const ref = useRef<HTMLUListElement | null>(null);
  useScrollReveal(ref, {
    start: "top 88%",
    stagger: 0.14,
    duration: 1,
  });

  return (
    <ul ref={ref} className="mt-8 border-t border-ink/20">
      {values.map((value) => (
        <li key={value} className="border-b border-ink/20 py-5">
          <span className="reveal-mask block overflow-hidden">
            <span className="reveal-line block text-[clamp(2.75rem,14vw,5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]">
              {value}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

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
          className="mt-5 text-[clamp(3rem,15vw,5.75rem)] font-semibold leading-[0.88] tracking-[-0.05em]"
          lines={["Everyone starts", "somewhere."]}
          stagger={0.12}
          start="top 85%"
        />
        <p className="mt-6 text-[0.95rem] leading-relaxed text-ink/80">
          Regardless of experience, all we ask is that you show up with:
        </p>
        <ValueList />
      </div>
    </section>
  );
}
