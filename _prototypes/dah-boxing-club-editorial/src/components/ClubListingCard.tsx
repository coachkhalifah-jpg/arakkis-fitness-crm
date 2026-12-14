import type { ClubListing } from "../data/clubsIndex";
import { navigate } from "../lib/usePathname";

type Props = {
  club: ClubListing;
};

/** Reusable established-club listing for `/clubs`. */
export function ClubListingCard({ club }: Props) {
  const seasonLine = `${club.season} · ${club.programName}`;

  return (
    <article className="club-listing">
      <div className="club-listing__identity">
        {club.artSrc ? (
          <div className="club-listing__art" aria-hidden={club.artAlt ? undefined : true}>
            <img src={club.artSrc} alt={club.artAlt ?? ""} />
          </div>
        ) : null}
        <div className="club-listing__copy">
          <p className="club-listing__org">{club.organizationName}</p>
          <h3 className="club-listing__name">{club.clubName}</h3>
          <p className="club-listing__location">{club.location}</p>
          <p className="club-listing__tagline">{club.tagline}</p>
          <p className="club-listing__body">{club.description}</p>
        </div>
      </div>

      <dl className="club-listing__meta">
        <div>
          <dt>Current season</dt>
          <dd>{seasonLine}</dd>
        </div>
        <div>
          <dt>Registration status</dt>
          <dd>{club.registrationStatus}</dd>
        </div>
      </dl>

      <a
        href={club.ctaDestination}
        className="club-listing__cta"
        onClick={(e) => {
          e.preventDefault();
          navigate(club.ctaDestination);
        }}
      >
        {club.ctaLabel}
      </a>
    </article>
  );
}
