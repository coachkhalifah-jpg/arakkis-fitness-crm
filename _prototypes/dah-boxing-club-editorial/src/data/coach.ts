/**
 * Global coach content — reusable across club pages.
 * Do not fabricate testimonials, credentials, or participant results.
 */

export type CoachContent = {
  displayName: string;
  nameLines: [string, string];
  role: string;
  tagline: string;
  biography: string;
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
  biography:
    "Coach Khalifah leads community boxing seasons with a focus on fundamentals, discipline, and respectful training culture. Sessions are coached so beginners and returning athletes can progress together.",
  qualifications: [
    "Community boxing program lead",
    "Personal training background",
    "Seasonal curriculum design for mixed experience levels",
  ],
  methodology:
    "Technique first, then applied drills, then conditioning — intensity scales to the room so everyone can train hard without being left behind.",
  beginnerReassurance:
    "You do not need to arrive fit, experienced, or fearless. Showing up with respect is enough to begin.",
};
