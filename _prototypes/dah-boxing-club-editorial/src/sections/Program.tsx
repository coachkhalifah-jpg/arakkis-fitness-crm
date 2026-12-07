import { useState } from "react";
import { RevealText, SectionLabel } from "../components/RevealText";

const facts = [
  { label: "Who", value: "Adult men" },
  { label: "When", value: "Thu · 6:20 PM" },
  { label: "Experience", value: "All levels" },
  { label: "Price", value: "$69 × 3*" },
];

export function Program() {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <section
      id="programs"
      className="bg-ink px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-cream"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel
          index="01"
          title="Current programs"
          tone="orange"
          trailing="Winter 2027"
        />

        <div className="mt-8 border-t border-line-light pt-8">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-cream/55">
            Adult boxing / 01
          </p>

          <RevealText
            as="h2"
            className="mt-3 text-[clamp(2.75rem,12vw,4.25rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]"
            lines={["The fight", "within."]}
            stagger={0.1}
          />

          <p className="mt-5 max-w-[36ch] text-[0.95rem] leading-relaxed text-cream/80">
            Learn boxing fundamentals, refine your technique and improve your
            physical conditioning over 12 weeks.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-4 border-t border-line-light">
            {facts.map((fact) => (
              <div key={fact.label} className="border-b border-line-light py-4">
                <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-cream/45">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-cream">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 border border-line-light bg-cream/[0.03] px-4 py-4">
            <p className="text-sm font-semibold text-orange">Training through Ramadan</p>
            <p className="mt-1 text-sm text-cream/75">Adjusted pre-suhoor schedule.</p>
          </div>

          <a
            href="/register/dah-boxing-club"
            className="mt-8 flex h-14 w-full items-center justify-center bg-orange text-sm font-semibold uppercase tracking-[0.12em] text-ink"
          >
            Book two free classes ↗
          </a>

          <button
            type="button"
            aria-expanded={detailsOpen}
            className="mt-3 flex w-full items-center justify-between border border-line-light px-4 py-4 text-left text-sm font-medium text-cream"
            onClick={() => setDetailsOpen((v) => !v)}
          >
            <span>Explore program details</span>
            <span aria-hidden className={detailsOpen ? "rotate-45" : ""}>
              +
            </span>
          </button>

          {detailsOpen ? (
            <div className="border border-t-0 border-line-light px-4 py-4 text-sm leading-relaxed text-cream/70">
              Weekly coaching, take-home conditioning, and a capped roster so
              attention stays individual. Pricing and Ramadan timing are
              provisional pending confirmation.
            </div>
          ) : null}

          <p className="mt-5 text-[0.7rem] text-cream/45">
            *Illustrative price pending approval.
          </p>
        </div>
      </div>
    </section>
  );
}
