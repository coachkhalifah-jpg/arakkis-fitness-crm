/**
 * Primary navigation IA for the club landing.
 * Club group = in-page anchors. Explore group = absolute tip destinations + marketing paths.
 */

import type { ClubContent } from "./club";

export type NavLink = {
  n: string;
  href: string;
  label: string;
  /** External or app route (not a same-page hash). */
  external?: boolean;
};

export type NavGroup = {
  id: string;
  title: string;
  links: NavLink[];
};

/** In-page chapter order — keep labels short; numbers are editorial, not section IDs. */
export function navGroupsForClub(club: ClubContent): NavGroup[] {
  const clubNavGroup: NavGroup = {
    id: "club",
    title: club.name,
    links: [
      { n: "01", href: "#programs", label: "Current programs" },
      { n: "02", href: "#purpose", label: "Our purpose" },
      { n: "03", href: "#culture", label: "Our culture" },
      { n: "04", href: "#challenge", label: "The challenge" },
      { n: "05", href: "#coach", label: "Your coach" },
      { n: "06", href: "#seasons", label: "Our seasons" },
      { n: "07", href: "#faq", label: "Questions" },
    ],
  };

  const exploreLinks: NavLink[] = [
    {
      n: "08",
      href: club.explore.coachProfileHref,
      label: "Coach profile",
      external: !club.explore.coachProfileHref.startsWith("#"),
    },
    {
      n: "09",
      href: club.explore.allClubsHref,
      label: "All boxing clubs",
      external: true,
    },
    {
      n: "10",
      href: club.explore.upcomingClassesHref,
      label: "Upcoming classes",
      external: true,
    },
    {
      n: "11",
      href: club.explore.manageRegistrationHref,
      label: "Manage registration",
      external: true,
    },
  ];

  if (club.explore.contactHref) {
    exploreLinks.push({
      n: "12",
      href: club.explore.contactHref,
      label: "Contact",
      external: true,
    });
  }

  return [
    clubNavGroup,
    {
      id: "explore",
      title: "Explore",
      links: exploreLinks,
    },
  ];
}
