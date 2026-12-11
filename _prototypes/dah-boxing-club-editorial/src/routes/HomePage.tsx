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
 * Coach Khalifah parent homepage — draft v2 (LB template-informed).
 * Section 02 / The approach (HomeBelief) is frozen from the prior draft.
 * DAH club page remains separate.
 */
export function HomePage() {
  useLenis();

  useEffect(() => {
    document.title = "Coach Khalifah";
  }, []);

  return (
    <div className="home-site home-site--draft-v2 min-h-svh font-sans antialiased">
      <ParentNav overHero />
      <main>
        <HomeHero />
        <HomeIntro />
        {/* Frozen: section 02 / The approach + mitt + marquee — saved/section-02-approach */}
        <HomeBelief />
        <ContinuousType />
        <HomeTogether />
        <HomeClose />
      </main>
      <ParentFooter />
    </div>
  );
}
