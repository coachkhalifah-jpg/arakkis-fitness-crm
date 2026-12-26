/**
 * Marketing app env — Vite `import.meta.env` only (inlined at build time).
 * Never invent a production register slug; empty slug keeps soft CTAs.
 */

function stripTrailingSlash(origin: string): string {
  return origin.replace(/\/+$/, "");
}

/** Tip booking origin. Prod expected: https://arakkis.coachkhalifah.com */
export function arakkisOrigin(): string {
  const raw = String(import.meta.env.VITE_ARAKKIS_ORIGIN ?? "").trim();
  return stripTrailingSlash(raw || "https://arakkis.coachkhalifah.com");
}

/**
 * Live DAH series/occurrence `public_slug` for The Fight Within.
 * Leave unset until Coach verifies a real published slug — do not use freeze `-trial` placeholders.
 */
export function dahRegisterSlug(): string {
  return String(import.meta.env.VITE_DAH_REGISTER_SLUG ?? "").trim();
}

/**
 * Live Center DC series/occurrence `public_slug`.
 * Leave unset until Coach verifies a real published slug.
 */
export function centerDcRegisterSlug(): string {
  return String(import.meta.env.VITE_CENTER_DC_REGISTER_SLUG ?? "").trim();
}

/** Register slug for a marketing club page. Empty = soft CTA. */
export function registerSlugForClub(clubSlug: string): string {
  if (clubSlug === "center-dc") return centerDcRegisterSlug();
  if (clubSlug === "dah") return dahRegisterSlug();
  return "";
}

/**
 * Hard public-registration CTAs. Soft launch keeps this false/unset even if a slug exists.
 * Flip only after legal Participation is APPROVED + live slug verified.
 */
export function publicRegistrationEnabled(): boolean {
  return (
    String(import.meta.env.VITE_PUBLIC_REGISTRATION_ENABLED ?? "")
      .trim()
      .toLowerCase() === "true"
  );
}

/** Optional approved contact URL (mailto: or https). Empty = omit contact CTAs. */
export function contactHref(): string {
  const raw = String(import.meta.env.VITE_CONTACT_HREF ?? "").trim();
  if (!raw) return "";
  if (/example\.com/i.test(raw) || /placeholder/i.test(raw)) return "";
  return raw;
}

/** Local design QA only — never enable in production marketing deploy. */
export function prototypeChromeEnabled(): boolean {
  return (
    String(import.meta.env.VITE_PROTOTYPE_CHROME ?? "")
      .trim()
      .toLowerCase() === "true"
  );
}

export type SoftLaunchState = {
  origin: string;
  registerSlug: string;
  publicRegistration: boolean;
  /** True only when slug is set AND public registration env is true. */
  hardCtaEnabled: boolean;
  contactHref: string;
};

export function softLaunchState(clubSlug = "dah"): SoftLaunchState {
  const origin = arakkisOrigin();
  const registerSlug = registerSlugForClub(clubSlug);
  const publicRegistration = publicRegistrationEnabled();
  return {
    origin,
    registerSlug,
    publicRegistration,
    hardCtaEnabled: Boolean(registerSlug) && publicRegistration,
    contactHref: contactHref(),
  };
}
