import DestinationCard from '../components/home/DestinationCard.jsx'
import destinations from '../data/destinations.js'
import '../App.css'
import '../components/home/PopularPlaces.css'

function Destinations() {
  return (
    <>
      <section className="page-heading">
        <h1>Explore destinations</h1>
        <p>Choose a place and start imagining your next Cambodian adventure.</p>
      </section>

      <section className="popular-section">
        <div className="destination-grid">
          {destinations.map((place) => (
            <DestinationCard key={place.id} destination={place} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Destinations
