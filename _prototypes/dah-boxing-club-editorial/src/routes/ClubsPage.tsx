import { useEffect } from "react";
import { ParentFooter } from "../components/ParentFooter";
import { ParentNav } from "../components/ParentNav";
import { useLenis } from "../lib/useLenis";
import { ClubsEstablish } from "../sections/clubs/ClubsEstablish";
import { ClubsFeatured } from "../sections/clubs/ClubsFeatured";
import { ClubsHero } from "../sections/clubs/ClubsHero";

/**
 * Clubs discovery — parent brand, not DAH sales page.
 * Route: /clubs
 */
export function ClubsPage() {
  useLenis();

  useEffect(() => {
    document.title = "Boxing clubs — Coach Khalifah";
  }, []);

  return (
    <div className="home-site min-h-svh font-sans antialiased">
      <ParentNav />
      <main>
        <ClubsHero />
        <ClubsFeatured />
        <ClubsEstablish />
      </main>
      <ParentFooter />
    </div>
  );
}
