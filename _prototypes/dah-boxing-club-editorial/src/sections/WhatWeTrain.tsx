import { RevealText, SectionLabel } from "../components/RevealText";

const pillars = [
  {
    n: "01",
    title: "Technique",
    body: "Learn the fundamentals of boxing and develop your defensive skills.",
  },
  {
    n: "02",
    title: "Conditioning",
    body: "Build your strength, endurance and physical capacity.",
  },
  {
    n: "03",
    title: "Movement",
    body: "Develop your footwork, rhythm, balance and coordination.",
  },
];

export function WhatWeTrain() {
  return (
    <section
      id="train"
      className="bg-cream px-[var(--spacing-gutter)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="02" title="What we train" />

        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.2rem,10vw,3.25rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-ink"
          lines={["More than", "a workout."]}
          stagger={0.1}
        />

        <ul className="mt-8 border-t border-line">
          {pillars.map((item) => (
            <li key={item.n} className="border-b border-line py-5">
              <p className="text-sm font-bold uppercase tracking-[0.08em] text-orange">
                {item.n} {item.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-xs font-medium uppercase tracking-[0.12em] text-muted">
          Weekly coaching · Take-home workouts · Accountability
        </p>
      </div>
    </section>
  );
}
