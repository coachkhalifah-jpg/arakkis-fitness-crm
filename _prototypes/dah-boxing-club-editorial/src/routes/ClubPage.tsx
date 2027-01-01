import { useEffect, useState } from "react";
import { PrototypeChrome } from "../components/PrototypeChrome";
import { Nav } from "../components/Nav";
import { clubPageForSlug } from "../data/club";
import { tipLegalUrl } from "../config/urls";
import { LAUNCH_PROGRAM_COUNT, launchPrograms } from "../config/launch";
import { prototypeChromeEnabled } from "../config/env";
import { ClubProvider, useClub } from "../lib/clubContext";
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
import { useScrollTriggerRefresh } from "../lib/useScrollTriggerRefresh";
import { NotFound } from "./NotFound";

function ClubPageBody() {
  const club = useClub();
  useLenis();
  const chromeOn = prototypeChromeEnabled();
  const [programCount, setProgramCount] = useState<ProgramCount>(LAUNCH_PROGRAM_COUNT);
  const programs = launchPrograms(club.slug, chromeOn ? programCount : LAUNCH_PROGRAM_COUNT);
  useScrollTriggerRefresh(`${club.slug}-${programs.length}`);

  const contact = club.contactHref;
  const legalHref = club.legalHref || tipLegalUrl();

  useEffect(() => {
    document.title = club.documentTitle ?? `${club.name} — Coach Khalifah`;
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute(
      "content",
      club.documentDescription ??
        "Community boxing and fitness programs with Coach Khalifah — meet you where you are.",
    );
  }, [club.documentDescription, club.documentTitle, club.name]);

  return (
    <div
      className={`min-h-svh bg-cream font-sans text-ink antialiased${
        club.accent === "yellow" ? " club-page--accent-yellow" : ""
      }`}
    >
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
        <span>{club.name}</span>
        <span className="flex gap-4">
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

/** Editorial club page — production chrome off unless local QA env is set. */
export function ClubPage({ slug }: { slug: string }) {
  const club = clubPageForSlug(slug);
  if (!club) {
    return (
      <NotFound
        title="Club not available"
        detail={`No marketing page is published for “${slug}” yet.`}
      />
    );
  }

  return (
    <ClubProvider club={club}>
      <ClubPageBody />
    </ClubProvider>
  );
}
