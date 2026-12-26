/**
 * Clubs discovery page — approved copy (Homepage & Clubs Implementation Brief v1.0).
 * Established clubs only. Do not invent unverified club facts.
 */

export type ClubListing = {
  clubName: string;
  organizationName: string;
  clubSlug: string;
  location: string;
  tagline: string;
  description: string;
  season: string;
  programName: string;
  registrationStatus: string;
  ctaLabel: string;
  ctaDestination: string;
  /** Optional campaign art for listing identity */
  artSrc?: string;
  artAlt?: string;
};

export const clubsPage = {
  hero: {
    id: "clubs-hero",
    eyebrow: "Coach Khalifah",
    headline: "Boxing clubs.",
    paragraphs: [
      "Community boxing and fitness programs, coached to a shared standard and hosted where people already come together.",
      "Different communities. A shared commitment to learning, training and becoming better.",
    ],
  },
  featured: {
    id: "clubs-featured",
    sectionLabel: "01 / Our clubs",
  },
  establish: {
    id: "clubs-establish",
    sectionLabel: "02 / For organizations",
    headlineLines: ["More rooms.", "Same standard."],
    paragraphs: [
      "Every club is shaped by its community and united by a shared approach to coaching, training and development.",
      "Interested in establishing a boxing club in your community? Let's start a conversation.",
    ],
    ctaLabel: "Start a conversation",
    ctaHref: "mailto:coachkhalifah@gmail.com?subject=Establish%20a%20community%20boxing%20club",
  },
} as const;

/** Established clubs only — no placeholders. */
export const clubListings: ClubListing[] = [
  {
    clubName: "DAH Boxing Club",
    organizationName: "Dar Al-Hijrah",
    clubSlug: "dah",
    location: "Falls Church, VA",
    tagline: "Community boxing & fitness",
    description: "Seasonal boxing and fitness training for adult men of all experience levels.",
    season: "Winter 2027",
    programName: "The Fight Within",
    registrationStatus: "Registration opening soon",
    ctaLabel: "Explore club",
    ctaDestination: "/clubs/dah",
    artSrc: "/flyer-art.jpg",
    artAlt: "DAH Boxing Club",
  },
  {
    clubName: "Center DC Boxing Club",
    organizationName: "Center DC",
    clubSlug: "centerdc",
    location: "Washington DC",
    tagline: "Boxing, conditioning & community",
    description:
      "Learn boxing, improve your conditioning and build composure under pressure with SUMUD.",
    season: "Winter 2027",
    programName: "SUMUD",
    registrationStatus: "Registration opening soon",
    ctaLabel: "Explore club",
    ctaDestination: "/clubs/centerdc",
    artSrc: "/centerdc-campaign-art.jpg",
    artAlt: "Center DC Boxing Club",
  },
];
