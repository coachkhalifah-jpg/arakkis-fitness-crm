/**
 * Configurable club page content — organization / season / destinations.
 * Visual/content baseline: tip DoR. Destinations: absolute tip + marketing paths.
 */

import { contactHref as contactHrefFromEnv } from "../config/env";
import { marketingPaths, tipEventsUrl, tipLegalUrl, tipManageBookingsUrl } from "../config/urls";

export type Accent = "orange" | "yellow";

export type ClubContent = {
  slug: string;
  shortName: string;
  /** Formal mark for compact chrome (nav / menu eyebrow). */
  formalName: string;
  name: string;
  organization: string;
  tagline: string;
  locationLabel: string;
  seasonLabel: string;
  accent: Accent;
  campaignArtSrc: string;
  campaignArtAlt: string;
  contactEmail: string;
  contactHref: string;
  legalHref: string;
  explore: {
    coachProfileHref: string;
    allClubsHref: string;
    upcomingClassesHref: string;
    manageRegistrationHref: string;
    contactHref: string;
  };
  purpose: {
    lines: string[];
    copy: string;
  };
  culture: {
    /** Section band. Defaults to orange when omitted. */
    background?: "orange" | "yellow";
    stack: Array<
      { kind: "display"; text: string; emphasize?: boolean } | { kind: "copy"; text: string }
    >;
  };
  challenge: {
    headlineLines: string[];
    body: string[];
    /** Travels with the Resilience pin reveal */
    culminationLead: string;
    /** Culmination display word. Defaults to Resilience. */
    resilienceWord?: string;
  };
  /** Hero eyebrow under the bismillah. Defaults to the DAH line. */
  heroEyebrow?: string;
  /** Hero headline lines. Defaults to "{shortName} Boxing" then "Club." */
  heroTitleLines?: [string, string];
  /** In-hero explore CTA. Defaults to Explore current programs. */
  heroCtaLabel?: string;
  documentTitle?: string;
  documentDescription?: string;
  /** Final CTA contact link. Defaults to Contact {shortName}. */
  contactCtaLabel?: string;
  /** Club-only FAQ answers that must not inherit DAH commercial copy. */
  faqAnswerOverrides?: Partial<Record<"trial" | "payment" | "ramadan", string>>;
  seasons: {
    /** Primary section promise — developmental journey, not calendar filler */
    headlineLines: string[];
    /** Editorial body — season vs workouts; org-agnostic; each line is a timeline note */
    body: string[];
    /** Quiet brand signature retained under the editorial stack */
    signatureLines: string[];
    /** Orbiting seal copy around the seasons accent dot */
    sealText: string;
  };
  finalCta: {
    lines: string[];
  };
};

/** Tip DoR verified contact; optional env override for deploy-time swaps. */
const tipContactEmail = "coachkhalifah@gmail.com";
const tipContactHref = "mailto:coachkhalifah@gmail.com";
const approvedContact = contactHrefFromEnv() || tipContactHref;

export const club: ClubContent = {
  slug: "dah",
  shortName: "DAH",
  formalName: "Dar Al-Hijrah",
  name: "DAH Boxing Club",
  organization: "Dar Al-Hijrah",
  tagline: "Community boxing & fitness",
  locationLabel: "Falls Church, VA",
  seasonLabel: "Winter 2027",
  accent: "orange",
  campaignArtSrc: "/flyer-art.jpg",
  campaignArtAlt: "",
  contactEmail: tipContactEmail,
  contactHref: approvedContact,
  legalHref: tipLegalUrl("participation-agreement"),
  explore: {
    coachProfileHref: "#coach",
    allClubsHref: marketingPaths.clubsIndex,
    upcomingClassesHref: tipEventsUrl(),
    manageRegistrationHref: tipManageBookingsUrl(),
    contactHref: approvedContact,
  },
  purpose: {
    lines: ["Learn To Box.", "Move Better.", "Grow Stronger."],
    copy: "We work together to develop our skills, build discipline and hold each other accountable.",
  },
  culture: {
    stack: [
      { kind: "display", text: "Everyone Starts", emphasize: true },
      { kind: "display", text: "Somewhere." },
      {
        kind: "copy",
        text: "Where you begin matters less than your willingness to learn.",
      },
      {
        kind: "copy",
        text: "We ask three things of everyone who trains with us.",
      },
      { kind: "display", text: "Respect." },
      { kind: "display", text: "Kindness." },
      { kind: "display", text: "Humility." },
    ],
  },
  challenge: {
    headlineLines: ["It won't always", "be easy."],
    body: [
      "Nor should it be.",
      "But you don't have to be strong, fit or experienced to begin.",
      "We'll meet you where you are and challenge you to go a little further each week.",
      "Keep showing up.",
      "Keep putting in the work.",
      "You'll develop more than strength and endurance.",
    ],
    culminationLead: "You will develop",
  },
  seasons: {
    headlineLines: ["Something to", "work towards."],
    body: [
      "There's a difference between working out and training.",
      "Training means having a purpose. A direction. Something you're working towards.",
      "That's why we train in seasons. Each one presents a new opportunity to learn, refine our skills and discover what we're capable of.",
    ],
    signatureLines: ["Different seasons.", "Different challenges.", "One community."],
    sealText: "Train in seasons · Everyone starts · Keep showing up ·",
  },
  finalCta: {
    lines: ["Come here.", "Get stronger.", "Together."],
  },
};

/**
 * Center DC Boxing Club / SUMUD — DAH template as reference only.
 * Route stays `/clubs/centerdc` per Coach. Registration remains gated.
 * Page accent is yellow. The hero uses the original red poster, without a recolor. DAH stays orange.
 */
export const centerDcClub: ClubContent = {
  slug: "centerdc",
  shortName: "Center DC",
  formalName: "Center DC",
  name: "Center DC Boxing Club",
  organization: "Center DC",
  tagline: "Boxing, conditioning & community",
  locationLabel: "Washington DC",
  seasonLabel: "Winter 2027",
  accent: "yellow",
  campaignArtSrc: "/centerdc-hero-art.jpg",
  campaignArtAlt: "Center DC Boxing Club",
  contactEmail: tipContactEmail,
  contactHref: approvedContact,
  legalHref: tipLegalUrl("participation-agreement"),
  explore: {
    coachProfileHref: "#coach",
    allClubsHref: marketingPaths.clubsIndex,
    upcomingClassesHref: tipEventsUrl(),
    manageRegistrationHref: tipManageBookingsUrl(),
    contactHref: approvedContact,
  },
  heroEyebrow: "Stand firm. Move with purpose.",
  heroTitleLines: ["Center DC", "Boxing Club."],
  heroCtaLabel: "Explore SUMUD",
  documentTitle: "SUMUD | Center DC Boxing Club",
  documentDescription:
    "Learn boxing, improve your conditioning and build composure under pressure with SUMUD, a Coach Khalifah boxing program in partnership with Center DC.",
  contactCtaLabel: "Contact your coach",
  faqAnswerOverrides: {
    trial: "Trial availability and booking details will be confirmed with the program launch.",
    payment:
      "Season pricing and payment options for SUMUD will be confirmed before enrollment opens.",
    ramadan: "Any Ramadan adjustments will be announced with the confirmed training schedule.",
  },
  purpose: {
    lines: ["Learn To Box.", "Stand Firm.", "Move With Purpose."],
    copy: "Sumud means steadfastness: the resolve to remain grounded when challenged. Build your technique, strength and composure alongside a community committed to growth.",
  },
  culture: {
    background: "yellow",
    stack: [
      { kind: "display", text: "You Don't Train", emphasize: true },
      { kind: "display", text: "Alone." },
      {
        kind: "copy",
        text: "Whatever your starting point, there is room for you here.",
      },
      {
        kind: "copy",
        text: "We ask three things of everyone who trains with us.",
      },
      { kind: "display", text: "Respect." },
      { kind: "display", text: "Kindness." },
      { kind: "display", text: "Humility." },
    ],
  },
  challenge: {
    headlineLines: ["Learn to stand", "under pressure."],
    body: [
      "In boxing, everything begins with your stance.",
      "You learn to find your balance, stay composed and respond with intention.",
      "Those habits matter outside the gym, too.",
      "Keep showing up.",
      "Keep working through each challenge.",
      "The goal is more than fitness.",
    ],
    culminationLead: "We train for",
    resilienceWord: "Steadfastness.",
  },
  seasons: club.seasons,
  finalCta: {
    lines: ["Stand firm.", "Move with purpose.", "Train together."],
  },
};

export const clubPages: Record<string, ClubContent> = {
  dah: club,
  centerdc: centerDcClub,
};

export function clubPageForSlug(slug: string): ClubContent | undefined {
  return clubPages[slug];
}
