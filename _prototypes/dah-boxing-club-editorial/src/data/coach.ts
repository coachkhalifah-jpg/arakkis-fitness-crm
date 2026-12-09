/**
 * Global coach content — reusable across club pages.
 * Do not fabricate testimonials, credentials, or participant results.
 */

export type CoachContent = {
  displayName: string;
  nameLines: [string, string];
  role: string;
  tagline: string;
  biography: string[];
  qualifications: string[];
  methodology: string;
  beginnerReassurance: string;
  /** Omit or leave empty when authentic asset is unavailable */
  portraitSrc?: string;
  portraitAlt?: string;
};

export const coach: CoachContent = {
  displayName: "Coach Khalifah",
  nameLines: ["Coach", "Khalifah."],
  role: "Boxing coach & personal trainer",
  tagline: "Meeting you where you are. Challenging you to go further.",
  biography: [
    "Good coaching is more than telling you what to do. It's helping you understand how to do it, why it matters and how to get better at it.",
    "With years of experience in personal training and group coaching, my approach is built around clear instruction, purposeful practice and progressive challenges.",
    "I'll meet you where you are and challenge you to go further.",
  ],
  qualifications: [
    "Community boxing program lead",
    "Personal training background",
    "Seasonal curriculum design for mixed experience levels",
  ],
  methodology:
    "Technique first, then applied drills, then conditioning — intensity scales to the room so everyone can train hard without being left behind.",
  beginnerReassurance:
    "You do not need to arrive fit, experienced, or fearless. Showing up with respect is enough to begin.",
  portraitSrc: "/coach-portrait.jpg",
  portraitAlt: "Coach Khalifah, boxing coach and personal trainer",
};
