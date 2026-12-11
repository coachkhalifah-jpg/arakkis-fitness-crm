import { useEffect } from "react";
import { ContinuousType } from "../components/ContinuousType";
import { ParentFooter } from "../components/ParentFooter";
import { ParentNav } from "../components/ParentNav";
import { useLenis } from "../lib/useLenis";
import { HomeBelief } from "../sections/home/HomeBelief";
import { HomeClose } from "../sections/home/HomeClose";
import { HomeHero } from "../sections/home/HomeHero";
import { HomeIntro } from "../sections/home/HomeIntro";
import { HomeTogether } from "../sections/home/HomeTogether";

/**
 * Coach Khalifah parent homepage — approved brief flow.
 * Parent palette + boutique studio type; DAH club page remains separate.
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
        <ContinuousType />
        <HomeTogether />
        <HomeClose />
      </main>
      <ParentFooter />
    </div>
  );
}
