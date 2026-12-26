/**
 * Configurable club page content — organization / season / destinations.
 * Visual/content baseline: tip DoR. Destinations: absolute tip + marketing paths.
 */

import { contactHref as contactHrefFromEnv } from "../config/env";
import { marketingPaths, tipEventsUrl, tipLegalUrl, tipManageBookingsUrl } from "../config/urls";

export type Accent = "orange";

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
    stack: Array<
      { kind: "display"; text: string; emphasize?: boolean } | { kind: "copy"; text: string }
    >;
  };
  challenge: {
    headlineLines: string[];
    body: string[];
    /** Travels with the Resilience pin reveal */
    culminationLead: string;
  };
  seasons: {
    /** Primary section promise — developmental journey, not calendar filler */
    headlineLines: string[];
    /** Editorial body — season vs workouts; org-agnostic */
    body: string[];
    /** Quiet brand signature retained under the editorial stack */
    signatureLines: string[];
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
  },
  finalCta: {
    lines: ["Come here.", "Get stronger.", "Together."],
  },
};

/**
 * Center DC Boxing Club — structural copy of the DAH page.
 * Venue, season facts, and register slug stay provisional until Coach supplies them.
 */
export const centerDcClub: ClubContent = {
  slug: "centerdc",
  shortName: "Center DC",
  formalName: "Center DC",
  name: "Center DC Boxing Club",
  organization: "Center DC",
  tagline: "Community boxing & fitness",
  locationLabel: "Location TBD",
  seasonLabel: "Season TBD",
  accent: "orange",
  campaignArtSrc: "/centerdc-campaign-art.jpg",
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
  purpose: club.purpose,
  culture: club.culture,
  challenge: club.challenge,
  seasons: club.seasons,
  finalCta: club.finalCta,
};

export const clubPages: Record<string, ClubContent> = {
  dah: club,
  centerdc: centerDcClub,
};

export function clubPageForSlug(slug: string): ClubContent | undefined {
  return clubPages[slug];
}
