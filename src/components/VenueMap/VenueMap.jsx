import './VenueMap.css'

function VenueMapLink({ mapUrl, children, pendingText }) {
  if (!mapUrl) {
    return (
      <div className="venue-map-link-pending">
        <button className="venue-map-link" type="button" disabled>{children}</button>
        <p>{pendingText}</p>
      </div>
    )
  }

  return <a className="venue-map-link" href={mapUrl} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function VenueMap({ mapUrl, embedUrl, address, text, pendingText }) {
  return (
    <div className="venue-map">
      <p>{address}</p>
      {embedUrl && (
        <iframe className="venue-map-frame" src={embedUrl} title={text.iframeTitle} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
      )}
      <VenueMapLink mapUrl={mapUrl} pendingText={pendingText}>{text.openMaps}</VenueMapLink>
    </div>
  )
}
