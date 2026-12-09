import { useOutletContext } from "react-router-dom";
import { translations } from "../../i18n/translations.js";
import VenueMap from "../../components/VenueMap/VenueMap.jsx";
import "./Venue.css";

const VENUE_MAP_URL = "https://maps.app.goo.gl/86v1vqiQ8dR7XFXQ9";
// Add a verified Google Maps Embed URL here; regular Maps links cannot be embedded.
const VENUE_EMBED_URL = "";
const SHOW_WEDDING_BUS_DETAILS = false;
const WEDDING_BUS = {
  outbound: "17:00",
  return: "04:30",
  confirmed: false,
};

// Adding this local file enables the photo; an absent file produces no image element.
const venuePhotos = import.meta.glob("../../assets/images/venue/liopetro.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});
const venuePhoto = venuePhotos["../../assets/images/venue/liopetro.jpg"];

export default function Venue() {
  const { currentLanguage } = useOutletContext();
  const text = translations[currentLanguage].venue;

  return (
    <main className="venue-page" lang={currentLanguage}>
      <header className="venue-hero">
        {venuePhoto && (
          <img
            className="venue-photo"
            src={venuePhoto}
            alt={text.photoAlt}
            width="2048"
            height="1152"
            fetchPriority="high"
          />
        )}
        <div className="venue-caption">
          <p className="venue-kicker">{text.title}</p>
          <h1>{text.location.name}</h1>
          <p className="venue-region">
            {translations[currentLanguage].location}
          </p>
          <VenueMap
            mapUrl={VENUE_MAP_URL}
            embedUrl={VENUE_EMBED_URL}
            address={text.location.address}
            text={text.map}
            pendingText={text.location.mapsPending}
          />
        </div>
      </header>

      <div className="venue-arrival">
        <section className="venue-drive" aria-labelledby="venue-car-title">
          <p className="venue-kicker">{text.location.fromAigio}</p>
          <h2 id="venue-car-title">{text.car.duration}</h2>
          <p>
            {text.intro} {text.car.description}
          </p>
          {/* <ul>
            {text.car.routeFeatures.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul> */}
        </section>

        <div className="venue-logistics">
          <section aria-labelledby="venue-parking-title">
            <h2 id="venue-parking-title">{text.parking.title}</h2>
            {/* <p>
              {text.parking.description} {text.parking.noReservation}
            </p> */}
          </section>
          {/* <section aria-labelledby="venue-bus-title">
            {SHOW_WEDDING_BUS_DETAILS ? (
              <>
                <h2 id="venue-bus-title">{text.bus.title}</h2>
                <p>{text.bus.description}</p>
                <p className="venue-bus-recommendation">
                  <strong>{text.bus.recommended}</strong>
                </p>
                <div className="venue-bus-schedule">
                  <p className="venue-schedule-badge">
                    {WEDDING_BUS.confirmed
                      ? text.bus.confirmed
                      : text.bus.provisional}
                  </p>
                  <div className="venue-bus-journeys">
                    {["outbound", "return"].map((direction) => (
                      <div className="venue-bus-journey" key={direction}>
                        <h3>{text.bus[direction].title}</h3>
                        <p className="venue-bus-time">
                          <time dateTime={WEDDING_BUS[direction]}>
                            {WEDDING_BUS[direction]}
                          </time>
                        </p>
                        <p>{text.bus[direction].from}</p>
                        <span className="venue-route-arrow" aria-hidden="true">
                          ↓
                        </span>
                        <p>{text.bus[direction].to}</p>
                      </div>
                    ))}
                  </div>
                  {!WEDDING_BUS.confirmed && (
                    <p className="venue-confirmation-note">
                      {text.bus.confirmationNote}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <h2 id="venue-bus-title">{text.bus.possibleTitle}</h2>
                <p>{text.bus.possibleDescription}</p>
              </>
            )}
          </section> */}
        </div>
      </div>

      {/* <section
        className="venue-driving-advice"
        aria-labelledby="venue-driving-title"
      >
        <h2 id="venue-driving-title">{text.car.adviceTitle}</h2>
        <ul>
          {text.car.advice.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {SHOW_WEDDING_BUS_DETAILS && <p>{text.car.chooseBus}</p>}
      </section> */}
    </main>
  );
}
