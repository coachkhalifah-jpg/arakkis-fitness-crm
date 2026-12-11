/**
 * Coach Khalifah parent homepage — approved copy.
 * Do not invent testimonials, credentials, partnerships, or results.
 */

export const tipDestinations = {
  legal: "https://arakkis.com/legal/terms",
  manageRegistration: "https://arakkis.com/manage-bookings",
};

export const home = {
  hero: {
    id: "home-hero",
    brand: "Coach Khalifah",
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
  community: {
    id: "home-together",
    sectionLabel: "03 / The community",
    headlineLead: "Stronger,",
    headlineResolve: "together.",
    paragraphs: [
      "I believe we get stronger when we train alongside other people — when effort is shared, standards are visible, and progress is something the room can feel.",
      "That's why we train in community boxing clubs. Local communities brought together through structured coaching, shared accountability and something to work towards.",
    ],
  },
  marquee: {
    words: ["LEARN", "TRAIN", "PROGRESS", "GROW"],
  },
  mitt: {
    cue: "Hit here.",
    hint: "Tap the mitt to try the interaction.",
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
    ctaHref:
      "mailto:coachkhalifah@gmail.com?subject=Community%20boxing%20program",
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
    menu: [
      { label: "The coach", href: "/#home-intro" },
      { label: "The approach", href: "/#home-belief" },
      { label: "The community", href: "/#home-together" },
      { label: "Clubs", href: "/clubs" },
      { label: "Contact", href: "mailto:coachkhalifah@gmail.com" },
    ],
  },
  footer: {
    mark: "Coach Khalifah",
    contactLabel: "Contact",
    contactHref: "mailto:coachkhalifah@gmail.com",
    legalLabel: "Legal",
    legalHref: tipDestinations.legal,
    manageLabel: "Manage registration",
    manageHref: tipDestinations.manageRegistration,
  },
};
