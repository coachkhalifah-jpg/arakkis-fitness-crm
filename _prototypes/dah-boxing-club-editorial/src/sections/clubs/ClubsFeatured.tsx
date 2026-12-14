import { ClubListingCard } from "../../components/ClubListingCard";
import { clubListings, clubsPage } from "../../data/clubsIndex";

/** CLUBS-02 — established clubs only. */
export function ClubsFeatured() {
  return (
    <section
      id={clubsPage.featured.id}
      className="home-panel home-panel--night clubs-featured"
      aria-label="Our clubs"
    >
      <div className="clubs-featured__inner">
        <p className="home-stack__kicker">{clubsPage.featured.sectionLabel}</p>
        <div className="clubs-featured__list">
          {clubListings.map((club) => (
            <ClubListingCard key={club.clubSlug} club={club} />
          ))}
        </div>
      </div>
    </section>
  );
}
