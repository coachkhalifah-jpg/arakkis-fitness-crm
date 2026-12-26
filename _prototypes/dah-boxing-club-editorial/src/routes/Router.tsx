import { clubPageForSlug } from "../data/club";
import { marketingPaths } from "../config/urls";
import { IntroDesktopLab } from "../lab/IntroDesktopLab";
import { usePathname } from "../lib/usePathname";
import { ClubPage } from "./ClubPage";
import { ClubsPage } from "./ClubsPage";
import { HomePage } from "./HomePage";
import { NotFound } from "./NotFound";

/**
 * Marketing SPA routes:
 * `/` → Coach Khalifah homepage
 * `/clubs` → clubs discovery
 * `/clubs/dah` → accepted DAH DoR (soft-launch gated CTAs)
 * `/clubs/centerdc` → Center DC Boxing Club / SUMUD (DAH template; registration gated)
 * `/__lab/intro-desktop` → local desktop intro layout lab (not production nav)
 * other `/clubs/:slug` → not available
 */
export function Router() {
  const pathname = usePathname().replace(/\/+$/, "") || "/";

  if (pathname === "/__lab/intro-desktop") {
    return <IntroDesktopLab />;
  }

  if (pathname === marketingPaths.home || pathname === "") {
    return <HomePage />;
  }

  if (pathname === marketingPaths.clubsIndex) {
    return <ClubsPage />;
  }

  if (pathname.startsWith("/clubs/")) {
    const slug = pathname.slice("/clubs/".length);
    if (clubPageForSlug(slug)) {
      return <ClubPage key={slug} slug={slug} />;
    }
    return (
      <NotFound
        title="Club not available"
        detail={`No marketing page is published for “${slug}” yet.`}
      />
    );
  }

  return <NotFound />;
}
