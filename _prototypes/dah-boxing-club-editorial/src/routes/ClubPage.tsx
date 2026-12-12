import { useState } from "react";
import { PrototypeChrome } from "../components/PrototypeChrome";
import { Nav } from "../components/Nav";
import { club } from "../data/club";
import { tipLegalUrl } from "../config/urls";
import { LAUNCH_PROGRAM_COUNT, launchPrograms } from "../config/launch";
import { prototypeChromeEnabled } from "../config/env";
import type { ProgramCount } from "../data/programs";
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
import { navigate } from "../lib/usePathname";
import { useScrollTriggerRefresh } from "../lib/useScrollTriggerRefresh";

/** Editorial V3 DAH club page — production chrome off unless local QA env is set. */
export function ClubPage() {
  useLenis();
  const chromeOn = prototypeChromeEnabled();
  const [programCount, setProgramCount] = useState<ProgramCount>(LAUNCH_PROGRAM_COUNT);
  const programs = launchPrograms(chromeOn ? programCount : LAUNCH_PROGRAM_COUNT);
  useScrollTriggerRefresh(`${programs.length}`);

  const contact = club.contactHref;
  const legalHref = club.legalHref || tipLegalUrl();

  return (
    <div className="min-h-svh bg-cream font-sans text-ink antialiased">
      {chromeOn ? (
        <PrototypeChrome programCount={programCount} onProgramCount={setProgramCount} />
      ) : null}
      <Nav />
      <main>
        <Hero />
        {/* Remount only Program on count change — pinned Culture/Challenge
            must not remount while ScrollTrigger owns their DOM parents. */}
        <Program key={`programs-${programs.length}`} programs={programs} />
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
          {contact ? (
            <a href={contact} className="hover:text-cream">
              Contact
            </a>
          ) : (
            <span className="text-cream/25">Contact pending</span>
          )}
          <a href={legalHref} className="hover:text-cream">
            Legal
          </a>
        </span>
      </footer>
    </div>
  );
}
