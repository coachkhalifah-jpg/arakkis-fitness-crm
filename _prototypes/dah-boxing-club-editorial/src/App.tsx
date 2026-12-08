import { useState } from "react";
import {
  PrototypeChrome,
  type ChallengeType,
} from "./components/PrototypeChrome";
import { Nav } from "./components/Nav";
import { club } from "./data/club";
import {
  programsForCount,
  type ProgramCount,
} from "./data/programs";
import { Challenge } from "./sections/Challenge";
import { Coach } from "./sections/Coach";
import { Culture } from "./sections/Culture";
import { Faq } from "./sections/Faq";
import { FinalCta } from "./sections/FinalCta";
import { Hero } from "./sections/Hero";
import { Program } from "./sections/Program";
import { Purpose } from "./sections/Purpose";
import { Seasons } from "./sections/Seasons";
import { useLenis } from "./lib/useLenis";
import { useScrollTriggerRefresh } from "./lib/useScrollTriggerRefresh";

export default function App() {
  useLenis();
  const [programCount, setProgramCount] = useState<ProgramCount>(1);
  const [challengeType, setChallengeType] = useState<ChallengeType>("a");
  const programs = programsForCount(programCount);
  useScrollTriggerRefresh(`${programCount}-${challengeType}`);

  return (
    <div className="min-h-svh bg-cream font-sans text-ink antialiased">
      <PrototypeChrome
        programCount={programCount}
        onProgramCount={setProgramCount}
        challengeType={challengeType}
        onChallengeType={setChallengeType}
      />
      <Nav />
      <main>
        <Hero />
        {/* Remount only Program on count change — pinned Culture/Challenge
            must not remount while ScrollTrigger owns their DOM parents. */}
        <Program key={`programs-${programCount}`} programs={programs} />
        <Purpose />
        <Culture />
        <Challenge key={`challenge-${challengeType}`} type={challengeType} />
        <Coach />
        <Seasons />
        <Faq />
        <FinalCta programs={programs} />
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-3 bg-ink px-[var(--spacing-gutter)] py-6 text-[0.65rem] uppercase tracking-[0.14em] text-cream/45">
        <span>{club.name}</span>
        <span className="flex gap-4">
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
