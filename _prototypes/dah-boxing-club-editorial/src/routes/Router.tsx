import { marketingPaths } from "../config/urls";
import { usePathname } from "../lib/usePathname";
import { ClubPage } from "./ClubPage";
import { NotFound } from "./NotFound";
import { TempHome } from "./TempHome";

/**
 * Thin SPA router for marketing foundation:
 * `/` → temp redirect to `/clubs/dah`
 * `/clubs` → redirect to `/clubs/dah`
 * `/clubs/dah` → DoR
 * `/clubs/:slug` (other) → not available
 */
export function Router() {
  const pathname = usePathname().replace(/\/+$/, "") || "/";

  if (pathname === marketingPaths.home || pathname === "") {
    return <TempHome />;
  }

  if (pathname === marketingPaths.clubsIndex) {
    return <TempHome />;
  }

  if (pathname === marketingPaths.dah) {
    return <ClubPage />;
  }

  if (pathname.startsWith("/clubs/")) {
    const slug = pathname.slice("/clubs/".length);
    return (
      <NotFound
        title="Club not available"
        detail={`No marketing page is published for “${slug}” yet. DAH Boxing Club is the soft-launch page.`}
      />
    );
  }

  return <NotFound />;
}
