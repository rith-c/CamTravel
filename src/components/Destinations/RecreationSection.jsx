import DestinationCard from '../home/DestinationCard.jsx'
import destinations from '../../data/destinations.js'
import './RecreationSection.css'

function RecreationSection() {
  const places = destinations.filter((place) => place.categories.includes('recreation'))

  return (
    <section className="recreation-section" aria-labelledby="recreation-section-title">
      <div className="section-heading">
        <p className="section-kicker">MAKE IT MEMORABLE</p>
        <h2 id="recreation-section-title">Recreation</h2>
        <p>Slow down, play, and enjoy the simple joys of a Cambodian getaway.</p>
      </div>

      <div className="category-card-grid recreation-card-grid">
        {places.map((place) => (
          <DestinationCard key={place.id} destination={place} />
        ))}
      </div>
    </section>
  )
}

export default RecreationSection
