import { useEffect } from "react";
import { ParentNav } from "../components/ParentNav";
import { club } from "../data/club";
import { useLenis } from "../lib/useLenis";
import { HomeBelief } from "../sections/home/HomeBelief";
import { HomeClose } from "../sections/home/HomeClose";
import { HomeHero } from "../sections/home/HomeHero";
import { HomeIntro } from "../sections/home/HomeIntro";
import { HomeTogether } from "../sections/home/HomeTogether";

/**
 * Coach Khalifah parent homepage — typography-led, LB-SLIDE / about-stack effects.
 * Clubs CTA at end of flow (Coach decision: not clubs-early).
 */
export function HomePage() {
  useLenis();

  useEffect(() => {
    document.title = "Coach Khalifah";
  }, []);

  return (
    <div className="min-h-svh bg-cream font-sans text-ink antialiased">
      <ParentNav solid />
      <main>
        <HomeHero />
        <HomeIntro />
        <HomeBelief />
        <HomeTogether />
        <HomeClose />
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-3 bg-ink px-[var(--spacing-gutter)] py-6 text-[0.65rem] uppercase tracking-[0.14em] text-cream/45">
        <span>Coach Khalifah</span>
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
