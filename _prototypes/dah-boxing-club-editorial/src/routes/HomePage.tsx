import { useEffect } from "react";
import { ContinuousType } from "../components/ContinuousType";
import { ParentFooter } from "../components/ParentFooter";
import { ParentNav } from "../components/ParentNav";
import { useLenis } from "../lib/useLenis";
import { HomeBelief } from "../sections/home/HomeBelief";
import { HomeClose } from "../sections/home/HomeClose";
import { HomeCommunity } from "../sections/home/HomeCommunity";
import { HomeIntro } from "../sections/home/HomeIntro";
import { HomeProofBand } from "../sections/home/HomeProofBand";

/**
 * Coach Khalifah parent homepage — lands on The coach.
 * Proof clips: outdoor day pair after intro; indoor pair inside The approach.
 * Community section speaks to organizations.
 */
export function HomePage() {
  useLenis();

  useEffect(() => {
    document.title = "Coach Khalifah";
  }, []);

  return (
    <div className="home-site home-site--draft-v2 min-h-svh font-sans antialiased">
      <ParentNav />
      <main>
        <HomeIntro />
        <HomeProofBand />
        <HomeBelief />
        <ContinuousType />
        <HomeCommunity />
        <HomeClose />
      </main>
      <ParentFooter />
    </div>
  );
}
