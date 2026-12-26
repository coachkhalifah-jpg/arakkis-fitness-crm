import { arakkisOrigin, softLaunchState } from "./env";

export function tipUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${arakkisOrigin()}${normalized}`;
}

export function tipEventsUrl(): string {
  return tipUrl("/events");
}

export function tipManageBookingsUrl(): string {
  return tipUrl("/manage-bookings");
}

/** Default footer / legal deep-link on tip. */
export function tipLegalUrl(slug = "participation-agreement"): string {
  return tipUrl(`/legal/${encodeURIComponent(slug)}`);
}

/**
 * Absolute register URL when soft-launch hard-CTA gates are cleared.
 * Returns null when slug unset or public registration not enabled — never invents a slug.
 */
export function tipRegisterUrl(slug?: string): string | null {
  const state = softLaunchState();
  if (!state.hardCtaEnabled) return null;
  const resolved = (slug ?? state.registerSlug).trim();
  if (!resolved) return null;
  return tipUrl(`/register/${encodeURIComponent(resolved)}`);
}

/** Marketing SPA paths (same origin). */
export const marketingPaths = {
  home: "/",
  clubsIndex: "/clubs",
  dah: "/clubs/dah",
  centerDc: "/clubs/center-dc",
} as const;
