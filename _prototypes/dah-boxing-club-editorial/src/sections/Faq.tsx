import { Accordion } from "../components/Accordion";
import { RevealText, SectionLabel } from "../components/RevealText";
import { useClub } from "../lib/clubContext";
import { faqContactBlock, faqsForPrograms } from "../data/faqs";
import type { ProgramOffer } from "../data/programs";

type Props = {
  programs: ProgramOffer[];
};

export function Faq({ programs }: Props) {
  const club = useClub();
  const items = faqsForPrograms(programs, club.faqAnswerOverrides);
  const contact = faqContactBlock({ contactHref: club.contactHref });

  return (
    <section
      id="faq"
      className="bg-ink px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-cream"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="07" title="Before you begin" tone="cream" />
        <RevealText
          as="h2"
          className="mt-5 text-[clamp(3.15rem,13.5vw,4.35rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]"
          lines={["Your questions."]}
        />
        <div className="mt-8">
          <Accordion
            items={items.map(({ question, answer, legalReviewRequired, id }) => ({
              question,
              answer: (
                <div
                  data-faq-id={id}
                  data-legal-review={legalReviewRequired ? "pending" : undefined}
                >
                  <p>{answer}</p>
                  {legalReviewRequired ? (
                    <p className="mt-3 text-[0.65rem] uppercase tracking-[0.12em] text-cream/35">
                      Withdrawal language — legal review pending
                    </p>
                  ) : null}
                </div>
              ),
            }))}
            tone="ink"
          />
        </div>

        <aside className="faq-contact mt-12 border-t border-line-light pt-8">
          <p className="font-display text-[clamp(1.75rem,7vw,2.35rem)] font-normal uppercase leading-[0.95] tracking-[0.01em] text-cream">
            {contact.title}
          </p>
          <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-cream/70">{contact.body}</p>
          {contact.href ? (
            <a
              href={contact.href}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-orange transition-colors hover:text-cream"
            >
              {contact.actionLabel}
              <span aria-hidden>↗</span>
            </a>
          ) : (
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.12em] text-cream/45">
              {contact.actionLabel}
              <span aria-hidden> ↗</span>
              <span className="mt-1 block text-[0.65rem] font-medium normal-case tracking-normal text-cream/30">
                Contact destination pending verification
              </span>
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}
