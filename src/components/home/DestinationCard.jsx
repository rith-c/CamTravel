import './DestinationCard.css'

// This component displays ONE destination. PopularPlaces reuses it for every item.
function DestinationCard({ destination }) {
  return (
    <article className="destination-card">
      <div className="card-image-wrap">
        <img src={destination.image} alt={destination.name} />
        {destination.popular && <span className="popular-badge">Popular</span>}
      </div>

      <div className="card-body">
        <p className="card-location">📍 {destination.location}</p>
        <h3>{destination.name}</h3>
        <p>{destination.description}</p>
        <a href="/destinations" className="card-link">Discover more <span>→</span></a>
      </div>
    </article>
  )
}

export default DestinationCard
