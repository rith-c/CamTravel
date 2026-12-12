import DestinationCard from '../home/DestinationCard.jsx'
import destinations from '../../data/destinations.js'
import './DestinationSection.css'

function DestinationSection() {
  const places = destinations.filter((place) => place.categories.includes('destination'))

  return (
    <section className="category-section" aria-labelledby="destination-section-title">
      <div className="section-heading">
        <p className="section-kicker">EXPLORE CAMBODIA</p>
        <h2 id="destination-section-title">Destinations</h2>
        <p>Choose a place and start imagining your next Cambodian adventure.</p>
      </div>

      <div className="category-card-grid">
        {places.map((place) => (
          <DestinationCard key={place.id} destination={place} />
        ))}
      </div>
    </section>
  )
}

export default DestinationSection
