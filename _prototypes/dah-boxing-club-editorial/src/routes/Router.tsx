import { marketingPaths } from "../config/urls";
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
 * other `/clubs/:slug` → not available
 */
export function Router() {
  const pathname = usePathname().replace(/\/+$/, "") || "/";

  if (pathname === marketingPaths.home || pathname === "") {
    return <HomePage />;
  }

  if (pathname === marketingPaths.clubsIndex) {
    return <ClubsPage />;
  }

  if (pathname === marketingPaths.dah) {
    return <ClubPage />;
  }

  if (pathname.startsWith("/clubs/")) {
    const slug = pathname.slice("/clubs/".length);
    return (
      <NotFound
        title="Club not available"
        detail={`No marketing page is published for “${slug}” yet. DAH Boxing Club is the published club page.`}
      />
    );
  }

  return <NotFound />;
}
