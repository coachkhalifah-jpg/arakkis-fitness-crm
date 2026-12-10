import { useEffect } from "react";
import { marketingPaths } from "../config/urls";
import { navigate } from "../lib/usePathname";

/** Temporary apex homepage — redirect to the DAH club page. */
export function TempHome() {
  useEffect(() => {
    navigate(marketingPaths.dah, true);
  }, []);

  return (
    <main className="flex min-h-svh items-center justify-center bg-ink px-6 text-cream">
      <p className="text-sm font-semibold uppercase tracking-[0.14em]">
        Redirecting to{" "}
        <a href={marketingPaths.dah} className="text-orange underline underline-offset-2">
          DAH Boxing Club
        </a>
        …
      </p>
    </main>
  );
}
