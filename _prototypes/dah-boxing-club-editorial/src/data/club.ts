/**
 * Configurable club page content — organization / season / destinations.
 * Prototype values are provisional until Product/Legal approve.
 */

export type Accent = "orange";

export type ClubContent = {
  slug: string;
  shortName: string;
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
      | { kind: "display"; text: string; emphasize?: boolean }
      | { kind: "copy"; text: string }
    >;
  };
  challenge: {
    headlineLines: string[];
    body: string[];
  };
  seasons: {
    headlineLines: string[];
    body: string[];
  };
  finalCta: {
    lines: string[];
  };
};

export const club: ClubContent = {
  slug: "dah",
  shortName: "DAH",
  name: "DAH Boxing Club",
  organization: "Community Boxing Clubs",
  tagline: "Community boxing & fitness",
  locationLabel: "Falls Church, VA",
  seasonLabel: "Winter 2027",
  accent: "orange",
  campaignArtSrc: "/flyer-art.jpg",
  campaignArtAlt: "",
  contactEmail: "coach@example.com",
  contactHref: "mailto:coach@example.com",
  legalHref: "/legal",
  explore: {
    coachProfileHref: "#coach",
    allClubsHref: "/clubs",
    upcomingClassesHref: "/events",
    manageRegistrationHref: "/account",
    contactHref: "mailto:coach@example.com",
  },
  purpose: {
    lines: ["Learn To Box.", "Move Better.", "Grow Stronger."],
    copy: "We work together to develop our skills, build discipline and hold each other accountable.",
  },
  culture: {
    stack: [
      { kind: "display", text: "Everyone Starts", emphasize: true },
      { kind: "display", text: "Somewhere." },
      { kind: "copy", text: "Regardless of experience" },
      {
        kind: "copy",
        text: "All we ask is that you show up with respect, kindness and humility.",
      },
      { kind: "display", text: "Respect." },
      { kind: "display", text: "Kindness." },
      { kind: "display", text: "Humility." },
    ],
  },
  challenge: {
    headlineLines: ["It won't always", "be easy.", "Nor should it be."],
    body: [
      "But you don't have to be strong, fit or experienced to begin.",
      "We'll meet you where you are and challenge you to go a little further each week.",
      "Keep showing up. Keep putting in the work.",
      "You'll build more than strength and endurance.",
    ],
  },
  seasons: {
    headlineLines: [
      "Different seasons.",
      "Different challenges.",
      "One community.",
    ],
    body: [
      "Each season gives us a new opportunity to learn, develop and challenge ourselves together.",
      "Our programs are designed around the needs, goals and routines of our community, with a clear beginning, a purpose and something to work towards.",
    ],
  },
  finalCta: {
    lines: ["Come here.", "Get stronger.", "Together."],
  },
};
