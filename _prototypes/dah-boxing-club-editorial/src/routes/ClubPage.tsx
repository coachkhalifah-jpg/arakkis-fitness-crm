import { useEffect, useState } from "react";
import { PrototypeChrome } from "../components/PrototypeChrome";
import { Nav } from "../components/Nav";
import { club } from "../data/club";
import { programsForCount, type ProgramCount } from "../data/programs";
import { Challenge } from "../sections/Challenge";
import { Coach } from "../sections/Coach";
import { Culture } from "../sections/Culture";
import { Faq } from "../sections/Faq";
import { FinalCta } from "../sections/FinalCta";
import { Hero } from "../sections/Hero";
import { Program } from "../sections/Program";
import { Purpose } from "../sections/Purpose";
import { Seasons } from "../sections/Seasons";
import { useLenis } from "../lib/useLenis";
import { useScrollTriggerRefresh } from "../lib/useScrollTriggerRefresh";
import { navigate } from "../lib/usePathname";

/**
 * Frozen DAH club landing — visual/copy/motion unchanged from DoR.
 * Mounted at /clubs/dah for parent SPA routing.
 */
export function ClubPage() {
  useLenis();
  const [programCount, setProgramCount] = useState<ProgramCount>(1);
  const programs = programsForCount(programCount);
  useScrollTriggerRefresh(`${programCount}`);

  useEffect(() => {
    document.title = "DAH Boxing Club";
  }, []);

  return (
    <div className="min-h-svh bg-cream font-sans text-ink antialiased">
      <PrototypeChrome programCount={programCount} onProgramCount={setProgramCount} />
      <Nav />
      <main>
        <Hero />
        <Program key={`programs-${programCount}`} programs={programs} />
        <Purpose />
        <Culture />
        <Challenge />
        <Coach />
        <Seasons />
        <Faq programs={programs} />
        <FinalCta programs={programs} />
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-3 bg-ink px-[var(--spacing-gutter)] py-6 text-[0.65rem] uppercase tracking-[0.14em] text-cream/45">
        <a
          href="/"
          className="hover:text-cream"
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
        >
          Coach Khalifah
        </a>
        <span className="flex gap-4">
          <span>{club.name}</span>
          <a href={club.contactHref} className="hover:text-cream">
            Contact
          </a>
          <a href={club.legalHref} className="hover:text-cream">
            Legal
          </a>
        </span>
      </footer>
    </div>
  );
}
