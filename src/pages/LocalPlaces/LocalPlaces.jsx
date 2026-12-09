import { useOutletContext } from 'react-router-dom'
import BeachCard from '../../components/BeachCard/BeachCard.jsx'
import akoliSunset from '../../assets/images/places/beaches/akoli (2).jpg'
import aigioImage1 from '../../assets/images/places/Egio/Egio_1.jpeg'
import aigioImage2 from '../../assets/images/places/Egio/Egio_2.jpeg'
import { translations } from '../../i18n/translations.js'
import './LocalPlaces.css'

const PLACE_MAP_URLS = {
  temeni: 'https://maps.app.goo.gl/XmYs76CMVBeBpbeM9',
  valimitika: 'https://maps.app.goo.gl/ywJQtr5miXBw4XrE7',
  digeliotika: 'https://maps.app.goo.gl/8iJDdipZmx3VMqSV6',
  alikes: 'https://maps.app.goo.gl/p8EquYMfD47LRHhS7',
  akolis: 'https://maps.app.goo.gl/dN4ZykuWGH8Moh4Z7',
  selianitika: 'https://maps.app.goo.gl/XbTCposAjjPvSUnN6',
  aigioUpperTown: 'https://maps.app.goo.gl/myumMjohwKmbWqRn9',
  aigioSeafront: 'https://maps.app.goo.gl/dAvVE76VJYWBho2b7',
}

const beachMapIds = { aliki: 'alikes', akoli: 'akolis' }

// Editorial order, not a ranking.
const beachIds = ['temeni', 'valimitika', 'digeliotika', 'aliki', 'akoli', 'selianitika']
const beachImages = import.meta.glob('../../assets/images/places/beaches/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
})

export default function LocalPlaces() {
  const { currentLanguage } = useOutletContext()
  const text = translations[currentLanguage].localPlaces
  const beaches = text.beaches
  const aigio = text.aigio

  return (
    <main className="local-places-page" lang={currentLanguage}>
      <header className="local-places-header">
        <img src={akoliSunset} alt={text.sunsetAlt} width="2048" height="1152" fetchPriority="high" />
        <div className="local-places-heading">
          <h1>{text.title}</h1>
          <p>{text.intro}</p>
        </div>
      </header>

      <section className="beaches-section" aria-labelledby="beaches-title">
        <header className="beaches-intro">
          <h2 id="beaches-title">{beaches.title}</h2>
          <p>{beaches.waterShoesNote}</p>
        </header>
        <div className="beaches-list">
          {beachIds.map(id => (
            <BeachCard
              key={id}
              id={id}
              beach={beaches[id]}
              mapUrl={PLACE_MAP_URLS[beachMapIds[id] || id]}
              image={beachImages[`../../assets/images/places/beaches/${id}.jpg`]}
            />
          ))}
        </div>
      </section>
      <section className="aigio-section" aria-labelledby="aigio-title">
        <h2 id="aigio-title">{aigio.name}</h2>
        <div className="aigio-areas">
          {[
            { area: 'upperTown', photo: aigioImage1, alt: aigio.imageAlt2, url: PLACE_MAP_URLS.aigioUpperTown },
            { area: 'seafront', photo: aigioImage2, alt: aigio.imageAlt1, url: PLACE_MAP_URLS.aigioSeafront },
          ].map(({ area, photo, alt, url }) => (
            <article key={area}>
              <img src={photo} alt={alt} width="2048" height="1152" loading="lazy" decoding="async" />
              <h3>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {aigio[area].title}<span aria-hidden="true">↗</span>
                </a>
              </h3>
              <p>{aigio[area].description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
