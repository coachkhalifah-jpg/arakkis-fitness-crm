/**
 * Parent surface nav IA — same full-screen menu pattern as DAH club Nav.
 */

import { tipDestinations } from "./home";

export type ParentNavLink = {
  n: string;
  href: string;
  label: string;
};

export type ParentNavGroup = {
  id: string;
  title: string;
  links: ParentNavLink[];
};

export const parentSiteNavGroup: ParentNavGroup = {
  id: "site",
  title: "Coach Khalifah",
  links: [
    { n: "01", href: "/#home-intro", label: "The coach" },
    { n: "02", href: "/#home-belief", label: "The approach" },
    { n: "03", href: "/#home-together", label: "Organizations" },
  ],
};

export const parentExploreNavGroup: ParentNavGroup = {
  id: "explore",
  title: "Explore",
  links: [
    { n: "04", href: "mailto:coachkhalifah@gmail.com", label: "Contact" },
    {
      n: "05",
      href: tipDestinations.manageRegistration,
      label: "Manage registration",
    },
    { n: "06", href: tipDestinations.legal, label: "Legal" },
  ],
};

export const parentNavGroups: ParentNavGroup[] = [
  parentSiteNavGroup,
  parentExploreNavGroup,
];
