import './BeachCard.css'

export default function BeachCard({ id, beach, image, mapUrl }) {
  return (
    <article className="beach-card" aria-labelledby={`beach-${id}-title`}>
      {image && <img className="beach-card__image" src={image} alt={beach.imageAlt} loading="lazy" decoding="async" />}
      <h3 id={`beach-${id}-title`}>
        <a href={mapUrl} target="_blank" rel="noopener noreferrer">
          {beach.name}<span aria-hidden="true">↗</span>
        </a>
      </h3>
      <p>{beach.description}</p>
    </article>
  )
}
