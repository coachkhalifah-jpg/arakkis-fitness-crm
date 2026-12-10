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
 * Coach Khalifah parent homepage — parent palette (not DAH orange),
 * LB-HOME / LB-SLIDE motion, mobile-first typography.
 */
export function HomePage() {
  useLenis();

  useEffect(() => {
    document.title = "Coach Khalifah";
  }, []);

  return (
    <div className="home-site min-h-svh font-sans antialiased">
      <ParentNav overHero />
      <main>
        <HomeHero />
        <HomeIntro />
        <HomeBelief />
        <HomeTogether />
        <HomeClose />
      </main>
      <footer className="home-footer">
        <span>Coach Khalifah</span>
        <span className="home-footer__links">
          <a href={club.contactHref}>Contact</a>
          <a href={club.legalHref}>Legal</a>
        </span>
      </footer>
    </div>
  );
}
