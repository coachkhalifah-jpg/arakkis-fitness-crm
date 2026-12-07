import { club } from "../data/club";
import { SectionLabel } from "../components/SectionLabel";

type Props = { mode: "wireframe" | "hifi" };

export function Coach({ mode }: Props) {
  const wire = mode === "wireframe";

  return (
    <section
      id="coach"
      className="mx-auto max-w-6xl px-[var(--spacing-gutter)] py-[var(--spacing-section)]"
    >
      <SectionLabel number="07" title="Meet your coach" mode={mode} />
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div
          className={`lg:col-span-5 ${wire ? "wf-box flex min-h-64 items-center justify-center" : "relative min-h-72 overflow-hidden bg-ink"}`}
          aria-label="Coach media placeholder"
        >
          {wire ? (
            <span className="wf-label p-6 text-center">
              Flexible media area
              <br />
              photo / coaching footage / demo
            </span>
          ) : (
            <div className="absolute inset-0 flex flex-col justify-between p-6">
              <span className="text-xs tracking-[0.16em] text-bone/50 uppercase">
                Media placeholder
              </span>
              <div>
                <div className="mb-4 h-16 w-16 rotate-45 border border-orange" aria-hidden />
                <p className="font-display text-4xl text-bone">{club.coach}</p>
                <p className="mt-1 text-sm text-bone/60">
                  Authentic photography & footage TBD
                </p>
              </div>
            </div>
          )}
        </div>
        <div className="lg:col-span-7">
          <h2 className="font-display text-5xl sm:text-6xl">{club.coach}</h2>
          <p className="mt-2 text-sm tracking-[0.14em] text-muted uppercase">
            Boxing coach · Personal trainer
          </p>
          <p className="mt-6 text-base leading-relaxed text-ink/80 sm:text-lg">
            An experienced boxing coach and personal trainer who meets
            participants where they are — then challenges them to go further.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
            Training is structured, progressive, and grounded in respect. No
            unsupported claims. No fabricated credentials. Just honest coaching
            and a community that shows up.
          </p>
        </div>
      </div>
    </section>
  );
}
