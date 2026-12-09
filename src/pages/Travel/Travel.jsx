import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { translations } from '../../i18n/translations.js'
import GreeceRouteMap from '../../components/Travel/GreeceRouteMap.jsx'
import TransportIcon from '../../components/Travel/TransportIcon.jsx'
import TravelRouteGuide from '../../components/TravelRouteGuide/TravelRouteGuide.jsx'
import './Travel.css'

const transportModes = {
  economy: ['plane', 'bus'],
  recommended: ['plane', 'car'],
  adventure: ['plane', 'ferry', 'car'],
}

const resources = {
  economy: [{ label: 'OASA · X93 / X95', href: 'https://www.oasa.gr/en/visit-athens/airport-express-bus-lines/' }],
  recommended: [
    { label: 'Skyscanner', href: 'https://www.skyscanner.net/carhire' },
    { label: 'Rentalcars', href: 'https://www.rentalcars.com/' },
    { label: 'DiscoverCars', href: 'https://www.discovercars.com/' },
  ],
  adventure: [{ label: 'Levante Ferries', href: 'https://www.levanteferries.com/en/routes/' }],
}

export default function Travel() {
  const { currentLanguage } = useOutletContext()
  const text = translations[currentLanguage].travel
  const [selectedRoute, setSelectedRoute] = useState('recommended')
  const options = ['recommended', 'economy', 'adventure'].map(id => text.options.find(option => option.id === id))

  return (
    <main className="travel-page" lang={currentLanguage}>
      <header className="travel-hero">
        <p className="travel-subtitle">{text.subtitle}</p>
        <h1>{text.title}</h1>
        <p className="travel-disclaimer">{text.note}</p>
      </header>

      <div className="travel-planner">
        <GreeceRouteMap text={text.map} note={text.routeNote} route={selectedRoute} onRouteChange={setSelectedRoute} />
        <div className="travel-options">
          {options.map(option => (
            <article
              className={`travel-option${option.id === 'recommended' ? ' travel-option--recommended' : ''}`}
              id={`travel-${option.id}`}
              key={option.id}
              data-selected={selectedRoute === option.id}
              aria-labelledby={`travel-${option.id}-title`}
            >
              <details className="travel-details">
                <summary onClick={() => setSelectedRoute(option.id)}>
                  <h2 id={`travel-${option.id}-title`}>{option.title}</h2>
                  <span className="travel-methods">
                    <span className="travel-transports" aria-hidden="true">
                      {transportModes[option.id].map(mode => <TransportIcon key={mode} type={mode} />)}
                    </span>
                    {option.methods}
                  </span>
                  <span className="travel-route-sequence">{option.sequence}</span>
                  <span className="travel-purpose">{option.description}</span>
                  <span className="travel-estimates"><span>{option.time}</span><span>{option.cost}</span></span>
                  <span className="travel-details-label">
                    <span className="travel-open-label">{text.detailsLabel}</span>
                    <span className="travel-close-label">{text.hideDetails}</span>
                    <span className="travel-details-symbol" aria-hidden="true">+</span>
                  </span>
                </summary>
                <div className="travel-instructions">
                  <ol>{option.steps.map(step => <li key={step}>{step}</li>)}</ol>
                  {option.notes.map(note => <p key={note}>{note}</p>)}
                  <ul className="travel-resources" aria-label={text.sourcesTitle}>
                    {resources[option.id].map(resource => <li key={resource.href}><a href={resource.href}>{resource.label} ↗</a></li>)}
                  </ul>
                </div>
              </details>
              {option.id === 'economy' && <TravelRouteGuide text={text.economicGuide} onOpen={() => setSelectedRoute('economy')} />}
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
