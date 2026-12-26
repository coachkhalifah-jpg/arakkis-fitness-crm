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
import { HomeReceipts } from "../sections/home/HomeReceipts";

/**
 * Coach Khalifah parent homepage — lands on The coach.
 * Proof clips: outdoor day after intro; indoor inside The approach.
 * Community section speaks to organizations. Receipt band sits near close.
 */
export function HomePage() {
  useLenis();

  useEffect(() => {
    document.title = "Coach Khalifah";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "Community boxing and fitness programs with Coach Khalifah — meet you where you are.",
      );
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
        <HomeReceipts />
        <HomeClose />
      </main>
      <ParentFooter />
    </div>
  );
}
