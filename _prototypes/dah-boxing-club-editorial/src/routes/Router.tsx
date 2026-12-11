import { usePathname } from "../lib/usePathname";
import { ClubPage } from "./ClubPage";
import { ClubsPage } from "./ClubsPage";
import { HomePage } from "./HomePage";

/**
 * Prototype SPA routes for parent + club:
 * / → Coach Khalifah homepage
 * /clubs → clubs discovery
 * /clubs/dah → published DAH DoR (unchanged in this prototype)
 */
export function Router() {
  const pathname = usePathname().replace(/\/+$/, "") || "/";

  if (pathname === "/" || pathname === "") {
    return <HomePage />;
  }

  if (pathname === "/clubs") {
    return <ClubsPage />;
  }

  if (pathname === "/clubs/dah") {
    return <ClubPage />;
  }

  if (pathname.startsWith("/clubs/")) {
    return (
      <div className="flex min-h-svh flex-col items-start justify-center bg-cream px-[var(--spacing-gutter)] text-ink">
        <p className="font-display text-[clamp(2.5rem,10vw,4rem)] uppercase leading-none">
          Club not available
        </p>
        <p className="mt-4 max-w-[36ch] text-sm text-ink/70">
          No marketing page is published for this club yet. DAH Boxing Club is live.
        </p>
        <a
          href="/clubs/dah"
          className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-orange"
        >
          Open DAH Boxing Club
        </a>
        <a
          href="/clubs"
          className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-ink/60"
        >
          All clubs
        </a>
        <a href="/" className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-ink/60">
          Coach Khalifah home
        </a>
      </div>
    );
  }

  return <HomePage />;
}
