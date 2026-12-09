import { useOutletContext } from "react-router-dom";
import { translations } from "../../i18n/translations.js";
import { accommodationGroups } from "./accommodations.js";
import "./Accommodation.css";

function AccommodationEntry({ place, labels }) {
  return (
    <li className="accommodation-entry">
      <h3>{place.name}</h3>
      <div className="accommodation-contacts">
        {place.links.map(([kind, url]) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer">
            {labels[kind]} <span aria-hidden="true">↗</span>
          </a>
        ))}
        {place.phones?.map(([kind, number]) => (
          <a key={number} href={`tel:${number.replace(/\s/g, "")}`}>
            {labels[kind]} · {number}
          </a>
        ))}
      </div>
    </li>
  );
}

export default function Accommodation() {
  const { currentLanguage } = useOutletContext();
  const text = translations[currentLanguage].accommodation;
  const [featuredGroup, ...otherGroups] = accommodationGroups;
  const [featured, ...temeniPlaces] = featuredGroup.places;
  const groups = [{ ...featuredGroup, places: temeniPlaces }, ...otherGroups];

  return (
    <main className="accommodation-page" lang={currentLanguage}>
      <header className="accommodation-header">
        <h1>{text.title}</h1>
        <p>{text.intro}</p>
      </header>
      <section className="accommodation-featured" aria-label={text.featured}>
        <p className="accommodation-featured-label">{text.featured}</p>
        <AccommodationEntry place={featured} labels={text.links} />
      </section>
      <div className="accommodation-groups">
        {groups.map((group) => (
          <details key={group.id}>
            <summary>
              {text.groups[group.id]} <span aria-hidden="true">＋</span>
            </summary>
            <ul>
              {group.places.map((place) => (
                <AccommodationEntry
                  key={place.name}
                  place={place}
                  labels={text.links}
                />
              ))}
            </ul>
          </details>
        ))}
      </div>
      <p className="accommodation-advice">{text.advice}</p>
    </main>
  );
}
