import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";
import { navigate } from "../../lib/usePathname";

/** Closing signature + programs CTA (clubs deferred to end of flow). */
export function HomeClose() {
  return (
    <section
      id="programs-cta"
      className="bg-orange px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-ink"
      aria-label="Explore programs"
    >
      <div className="mx-auto max-w-lg">
        <div className="flex flex-col gap-1">
          {home.close.lines.map((line) => (
            <CodegridSlide
              key={line}
              as="p"
              className="font-display text-[clamp(2.25rem,9vw,3.75rem)] font-normal uppercase leading-[0.95] tracking-[0.01em]"
              start="top 90%"
            >
              {line}
            </CodegridSlide>
          ))}
        </div>

        <CodegridSlide
          as="p"
          className="mt-6 text-[1.05rem] font-medium leading-relaxed"
          start="top 92%"
        >
          {home.close.commitment}
        </CodegridSlide>

        <CodegridSlide
          as="p"
          className="mt-3 max-w-[34ch] text-sm leading-relaxed text-ink/80"
          start="top 92%"
        >
          {home.close.invite}
        </CodegridSlide>

        <a
          href={home.close.ctaHref}
          className="mt-10 flex h-14 w-full items-center justify-center bg-ink text-sm font-semibold uppercase tracking-[0.12em] text-cream"
          onClick={(e) => {
            e.preventDefault();
            navigate(home.close.ctaHref);
          }}
        >
          {home.close.ctaLabel}
        </a>
      </div>
    </section>
  );
}
