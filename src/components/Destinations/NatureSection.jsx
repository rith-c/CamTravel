import DestinationCard from '../home/DestinationCard.jsx'
import destinations from '../../data/destinations.js'
import './NatureSection.css'

function NatureSection() {
  const places = destinations.filter((place) => place.categories.includes('nature'))

  return (
    <section className="nature-section" aria-labelledby="nature-section-title">
      <div className="section-heading">
        <p className="section-kicker">INTO THE WILD</p>
        <h2 id="nature-section-title">Nature</h2>
        <p>Follow rivers, mountains, islands, and landscapes across the kingdom.</p>
      </div>

      <div className="category-card-grid nature-card-grid">
        {places.map((place) => (
          <DestinationCard key={place.id} destination={place} />
        ))}
      </div>
    </section>
  )
}

export default NatureSection
