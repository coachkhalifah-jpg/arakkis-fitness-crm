import { createContext, useContext, type ReactNode } from "react";
import type { ClubContent } from "../data/club";

const ClubContext = createContext<ClubContent | null>(null);

export function ClubProvider({ club, children }: { club: ClubContent; children: ReactNode }) {
  return <ClubContext.Provider value={club}>{children}</ClubContext.Provider>;
}

/** Active club pack for the current `/clubs/<slug>` page. */
export function useClub(): ClubContent {
  const club = useContext(ClubContext);
  if (!club) {
    throw new Error("useClub must be used within ClubProvider");
  }
  return club;
}
