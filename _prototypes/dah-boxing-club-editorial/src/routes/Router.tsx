import { marketingPaths } from "../config/urls";
import { usePathname } from "../lib/usePathname";
import { ClubPage } from "./ClubPage";
import { ClubsPage } from "./ClubsPage";
import { HomePage } from "./HomePage";
import { NotFound } from "./NotFound";

/**
 * Marketing SPA routes (WEB-01 / WEB-02):
 * `/` → Coach Khalifah homepage
 * `/clubs` → club discovery
 * `/clubs/dah` → approved DAH Boxing Club page (registration gates preserved)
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
        detail={`No marketing page is published for “${slug}” yet. DAH Boxing Club is live.`}
      />
    );
  }

  return <NotFound />;
}
