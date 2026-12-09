import { useRef } from "react";
import { Link, useOutletContext } from "react-router-dom";
import couplePhoto from "../../assets/images/portada/portada.jpeg";
import coastPhoto from "../../assets/images/places/Egio/Egio_2.jpeg";
import { translations } from "../../i18n/translations.js";
import "./Home.css";

const destinations = [
  ["venue", "/venue"],
  ["program", "/program"],
  ["travel", "/travel"],
  ["accommodation", "/accommodation"],
  ["localPlaces", "/local-places"],
];

export default function Home() {
  const { currentLanguage } = useOutletContext();
  const language = translations[currentLanguage];
  const { hero, invitation, couplePhotoAlt, finalMessage } = language.home;
  const invitationRef = useRef(null);
  const weddingDate = <time dateTime="2027-08-28">{hero.date}</time>;

  return (
    <main className="home-page" lang={currentLanguage}>
      <section className="home-hero" aria-labelledby="home-title">
        <img
          src={couplePhoto}
          alt={couplePhotoAlt}
          width="2048"
          height="1152"
          fetchPriority="high"
        />
        <div className="home-hero-copy">
          {/* <p className="home-announcement">{hero.announcement}</p> */}
          <h1 id="home-title">{hero.names}</h1>
          {weddingDate}
          <em>{invitation.venueLocation}</em>
          <button type="button" className="home-rsvp" disabled>
            {invitation.rsvpButton}
          </button>
          {/* <button
            type="button"
            className="home-scroll"
            onClick={() => {
              invitationRef.current.focus({ preventScroll: true });
              invitationRef.current.scrollIntoView();
            }}
          >
            {invitation.scroll} <span aria-hidden="true">↓</span>
          </button> */}
        </div>
      </section>
      <section
        className="home-invitation"
        ref={invitationRef}
        aria-labelledby="invitation-title"
        tabIndex="-1"
      >
        <h2 id="invitation-title">
          {invitation.title}
          <br />
          {/* {invitation.destination} */}
        </h2>
        {/* <p>{invitation.message}</p> */}
        <div className="home-details">
          {/* {weddingDate} */}
          {/* <em>{invitation.venueLocation}</em> */}
        </div>
        <nav className="home-directory" aria-label={language.home.guide.title}>
          {destinations.map(([key, path]) => (
            <Link key={path} to={path}>
              {invitation.links[key]}
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </section>
      <div className="home-coast">
        <img
          src={coastPhoto}
          alt={language.localPlaces.aigio.imageAlt1}
          width="2048"
          height="1152"
          loading="lazy"
        />
        <p>{finalMessage}</p>
      </div>
    </main>
  );
}
