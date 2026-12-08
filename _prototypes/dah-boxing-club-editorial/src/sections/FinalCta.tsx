import { RevealText } from "../components/RevealText";

type Props = {
  multi?: boolean;
};

export function FinalCta({ multi = false }: Props) {
  return (
    <section className="bg-orange px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-ink">
      <div className="mx-auto max-w-lg">
        <RevealText
          as="h2"
          className="text-[clamp(2.85rem,12.5vw,4.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.03em]"
          lines={["Come here.", "Get stronger.", "Together."]}
          stagger={0.12}
        />

        <a
          href={multi ? "#programs" : "/register/dah-boxing-club"}
          className="mt-10 flex h-14 w-full items-center justify-center bg-ink text-sm font-semibold uppercase tracking-[0.12em] text-cream"
        >
          {multi ? "View current programs ↗" : "Book Free Class"}
        </a>

        <p className="mt-8 text-center text-xs font-medium text-ink/75">
          Questions? Contact Coach Khalifah.
        </p>
      </div>
    </section>
  );
}
