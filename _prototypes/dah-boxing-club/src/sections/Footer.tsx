import { club } from "../data/club";
import { SectionLabel } from "../components/SectionLabel";

type Props = { mode: "wireframe" | "hifi" };

export function Footer({ mode }: Props) {
  const wire = mode === "wireframe";

  return (
    <footer
      id="contact"
      className={wire ? "mx-[var(--spacing-gutter)] mb-8" : "bg-ink text-bone"}
    >
      <div
        className={`mx-auto max-w-6xl px-[var(--spacing-gutter)] py-12 sm:py-16 ${wire ? "wf-box p-6" : ""}`}
      >
        <SectionLabel number="12" title="Footer" mode={mode} />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl">{club.name}</p>
            <p className={`mt-2 text-sm ${wire ? "text-ink/60" : "text-bone/60"}`}>
              Community boxing · Seasonal programs
            </p>
          </div>
          <div>
            <p className="text-xs tracking-[0.14em] text-orange uppercase">
              Coach
            </p>
            <p className="mt-2 text-sm">{club.coach}</p>
            <a
              href={`mailto:${club.contactEmail}`}
              className={`mt-1 block text-sm ${wire ? "text-ink/70" : "text-bone/70"}`}
            >
              {club.contactEmail}
            </a>
          </div>
          <div>
            <p className="text-xs tracking-[0.14em] text-orange uppercase">
              Returning participants
            </p>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <a href="#programs" className={wire ? "text-ink/80" : "text-bone/80"}>
                  Upcoming classes
                </a>
              </li>
              <li>
                <a
                  href="/manage-bookings"
                  className={wire ? "text-ink/80" : "text-bone/80"}
                >
                  Manage bookings
                </a>
              </li>
              <li>
                <a href="/events" className={wire ? "text-ink/80" : "text-bone/80"}>
                  All events (Arakkis)
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs tracking-[0.14em] text-orange uppercase">
              Legal & social
            </p>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <a href="#" className={wire ? "text-ink/80" : "text-bone/80"}>
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className={wire ? "text-ink/80" : "text-bone/80"}>
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className={wire ? "text-ink/80" : "text-bone/80"}>
                  Participation acknowledgment
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className={`mt-10 text-xs ${wire ? "text-ink/50" : "text-bone/40"}`}>
          Prototype for /clubs/{club.slug} · Registration via existing Arakkis
          routes · Pricing & policies provisional
        </p>
      </div>
    </footer>
  );
}
