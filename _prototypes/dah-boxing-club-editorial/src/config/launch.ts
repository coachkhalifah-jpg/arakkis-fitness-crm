/**
 * Soft-launch / honesty wiring for the marketing club page.
 * Commercial copy stays visible for stakeholder review; hard convert CTAs are gated.
 */

import { softLaunchState } from "./env";
import { tipRegisterUrl } from "./urls";
import {
  centerDcFightWithin,
  fightWithin,
  programsForClub,
  type ProgramCount,
  type ProgramOffer,
} from "../data/programs";

/** Soft launch ships one program; multi-program data remains for future. */
export const LAUNCH_PROGRAM_COUNT: ProgramCount = 1;

/** Honesty mode — commercial facts stay visible with soft-launch labeling; CTA wording is honest. */
export const HONESTY_MODE = true;

export const SOFT_CTA_LABEL = "Registration opening soon";
/** Fallback only — prefer tip program.ctaLabel when hard CTAs unlock. */
export const HARD_CTA_LABEL = "Book your free trial";

const SHIP_PROGRAM_IDS = new Set([fightWithin.id, centerDcFightWithin.id]);

export type ResolvedCta = {
  href: string | null;
  label: string;
  enabled: boolean;
  softLaunch: boolean;
};

export function resolveRegisterCta(program?: ProgramOffer, clubSlug = "dah"): ResolvedCta {
  const state = softLaunchState(clubSlug);
  // Soft launch maps only each club's ship program to that club's env slug.
  const slug = !program || SHIP_PROGRAM_IDS.has(program.id) ? state.registerSlug : "";
  const href = slug ? tipRegisterUrl(slug) : null;

  if (href) {
    return {
      href,
      label: program?.ctaLabel ?? HARD_CTA_LABEL,
      enabled: true,
      softLaunch: false,
    };
  }

  return {
    href: null,
    label: SOFT_CTA_LABEL,
    enabled: false,
    softLaunch: true,
  };
}

export function launchPrograms(
  clubSlug = "dah",
  count: ProgramCount = LAUNCH_PROGRAM_COUNT,
): ProgramOffer[] {
  return programsForClub(clubSlug)
    .slice(0, count)
    .map((program) => {
      const cta = resolveRegisterCta(program, clubSlug);

      return {
        ...program,
        // Empty string means soft CTA — sections render a disabled control, not a fake link.
        registerHref: cta.href ?? "",
        ctaLabel: cta.label,
        pricingDisclaimer: HONESTY_MODE
          ? "*Pricing and venue shown for review — final enrollment terms pending. Registration not yet open on this page."
          : program.pricingDisclaimer,
        howToBegin: HONESTY_MODE
          ? {
              title: "How to begin",
              body: cta.enabled
                ? "Check availability on the registration page for upcoming sessions. Tip capacity and legal gates are the source of truth."
                : "Registration will open on Arakkis once legal readiness and a live program slug are confirmed. Program details below are for soft-launch review.",
            }
          : program.howToBegin,
      };
    });
}

export function primaryLaunchCta(programs: ProgramOffer[], clubSlug = "dah"): ResolvedCta {
  if (programs.length === 1) {
    return resolveRegisterCta(programs[0], clubSlug);
  }
  return {
    href: "#programs",
    label: "View current programs",
    enabled: true,
    softLaunch: false,
  };
}
