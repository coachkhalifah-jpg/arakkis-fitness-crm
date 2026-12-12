/**
 * Coach Khalifah parent homepage — approved copy (Homepage & Clubs Implementation Brief v1.0).
 * Do not invent testimonials, credentials, partnerships, or results.
 */

export const tipDestinations = {
  /** Arakkis tip — absolute until marketing host proxies legal. */
  legal: "https://arakkis.com/legal/terms",
  manageRegistration: "https://arakkis.com/manage-bookings",
} as const;

export const home = {
  hero: {
    id: "home-hero",
    eyebrow: "Coach Khalifah",
    lines: ["You're here.", "That's a start."],
    support: "Whatever brought you here, let's build on it.",
    scrollTarget: "#home-intro",
  },
  intro: {
    id: "home-intro",
    sectionLabel: "01 / The coach",
    nameLine: "I'm Coach Khalifah.",
    paragraphs: [
      "I've spent years helping people learn to box, build strength and conditioning, and discover what they're capable of.",
      "My approach is built around clear instruction, purposeful practice and progressive challenges.",
    ],
    portraitSrc: "/coach-portrait.jpg",
    portraitAlt: "Coach Khalifah",
  },
  belief: {
    id: "home-belief",
    sectionLabel: "02 / The approach",
    headline: "I believe in meeting you where you are.",
    body: "Whether you've never thrown a punch, want to refine your technique, or simply want to look and feel better.",
    emphasis: "You don't need to be in shape to begin.",
    closing: "That's what we're here to work on.",
  },
  proof: {
    daylight: {
      id: "home-proof-day",
      src: "/media/proof-ricardo.mp4",
      label: "Coach holding pads during outdoor mitt work",
    },
    approach: {
      src: "/media/proof-laura.mp4",
      label: "Coach leading indoor mitt work with clear instruction",
    },
  },
  community: {
    id: "home-together",
    sectionLabel: "03 / For organizations",
    headline: "Bring boxing to the places you already serve.",
    paragraphs: [
      "Whether you bring people together through a nonprofit, faith community, or local program, boxing offers another way to connect, grow and give people a reason to keep showing up.",
      "I help build community boxing clubs with clear coaching, progressive training, and a culture people can trust. If you're exploring a program for your organization, let's talk about what would actually work where you are.",
    ],
    ctaLabel: "Start a conversation",
    ctaHref: "mailto:coachkhalifah@gmail.com?subject=Community%20boxing%20program",
  },
  /** Transition band — verbs only, not a sales claim. */
  marquee: {
    words: ["LEARN", "TRAIN", "PROGRESS", "GROW"],
  },
  /** Optional Approach interaction chrome (not a conversion CTA). */
  mitt: {
    cue: "Hit here.",
    src: "/focus-mitts.png",
    alt: "Focus mitts",
  },
  organizations: {
    id: "home-organizations",
    eyebrow: "For organizations",
    headline: "Bring boxing to your community.",
    paragraphs: [
      "I partner with organizations that invest in their communities, bringing structured boxing and fitness programs to the places where people already come together.",
      "If you're interested in establishing a community boxing club, let's talk about what we could build together.",
    ],
    ctaLabel: "Start a conversation",
    ctaHref: "mailto:coachkhalifah@gmail.com?subject=Community%20boxing%20program",
  },
  /** Prototype receipt band — draft quotes for layout exploration only. */
  receipts: {
    id: "home-receipts",
    brand: "Coach Khalifah",
    heading: "Testimonials:",
    reviews: [
      {
        ref: "#01",
        quote: "I thought I was in shape. The first round disagreed.",
        name: "Max",
      },
      {
        ref: "#02",
        quote: "It's too hard and the rounds are too short.",
        name: "Yusuf",
      },
      {
        ref: "#03",
        quote: "The footwork actually slaps.",
        name: "Hamza",
      },
    ],
    total: "Total: showed up",
    /**
     * Proposed metadata — needs Coach approval before treating as final copy.
     * Kept in data so it can be removed in one place.
     */
    proposedMeta: ["Session slip", "Reg — local"],
    proposedBarcodeCaption: "CK-TRAIN-0003",
  },
  close: {
    id: "home-close",
    sectionLabel: "04 / Next",
    lines: ["Different communities.", "Different goals."],
    commitment: "One commitment to becoming better.",
    invite: "Find a community to train with.",
    ctaLabel: "Explore our clubs",
    ctaHref: "/clubs",
  },
  nav: {
    mark: "Coach Khalifah",
    markHref: "/",
    clubsLabel: "Clubs",
    clubsHref: "/clubs",
    menu: [
      { label: "The coach", href: "/#home-intro" },
      { label: "The approach", href: "/#home-belief" },
      { label: "Organizations", href: "/#home-together" },
      { label: "Clubs", href: "/clubs" },
      { label: "Contact", href: "mailto:coachkhalifah@gmail.com" },
    ],
    utilities: [
      { label: "Legal", href: tipDestinations.legal },
      { label: "Manage registration", href: tipDestinations.manageRegistration },
    ],
  },
  footer: {
    mark: "Coach Khalifah",
    markHref: "/",
    contactLabel: "Contact",
    contactHref: "mailto:coachkhalifah@gmail.com",
    legalLabel: "Legal",
    legalHref: tipDestinations.legal,
  },
} as const;
