/**
 * Parent surface nav IA — same full-screen menu pattern as DAH club Nav.
 */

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
    { n: "01", href: "/clubs", label: "Clubs" },
    { n: "02", href: "/#home-intro", label: "The coach" },
    { n: "03", href: "/#home-belief", label: "The approach" },
    { n: "04", href: "/#home-together", label: "Organizations" },
  ],
};

export const parentExploreNavGroup: ParentNavGroup = {
  id: "explore",
  title: "Explore",
  links: [{ n: "05", href: "mailto:coachkhalifah@gmail.com", label: "Contact" }],
};

export const parentNavGroups: ParentNavGroup[] = [parentSiteNavGroup, parentExploreNavGroup];
