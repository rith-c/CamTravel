import destinations from '../../data/destinations.js'
import './CultureSection.css'

function CultureSection() {
  const culturePlaces = destinations.filter((place) => place.categories.includes('culture'))
  const landscape = destinations.find((place) => place.id === 6)

  return (
    <section className="culture-section" aria-labelledby="culture-section-title">
      <div className="culture-hero">
        <div className="culture-hero-copy">
          <p className="culture-eyebrow">CAMBODIAN CULTURE DETAIL</p>
          <h2 id="culture-section-title">
            Discover
            <br />
            Cambodia&apos;s
            <br />
            <span>Rich Culture</span>
          </h2>
          <p className="culture-hero-text">
            Explore the vibrant traditions, ancient arts, and living heritage that make Cambodia a captivating destination.
          </p>
          <button className="culture-button" type="button">See More</button>
        </div>

        <div className="culture-hero-visual">
          <img src={culturePlaces[0].image} alt={culturePlaces[0].name} />
          <div className="culture-hero-badge">
            <span>Heritage</span>
            <strong>Since 1866</strong>
          </div>
        </div>
      </div>

      <div className="culture-places">
        <div className="section-heading culture-places-heading">
          <p className="section-kicker">CULTURE PLACES</p>
          <h3>Culture Places</h3>
          <p>Historic temples, palaces, and museums that tell Cambodia&apos;s story.</p>
        </div>

        <div className="culture-grid">
          {culturePlaces.map((place) => (
            <article className="culture-card" key={place.id}>
              <div className="culture-card-image">
                <img src={place.image} alt={place.name} loading="lazy" />
              </div>

              <div className="culture-card-body">
                <p className="culture-card-location">📍 {place.location}</p>
                <h4>{place.name}</h4>
                <p className="culture-card-description">{place.description}</p>

                <div className="culture-card-actions">
                  <button className="culture-explore" type="button">Explor More <span>→</span></button>
                  <button className="culture-review" type="button">Review</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button className="culture-button culture-see-more" type="button">See More</button>
      </div>

      <div className="culture-landscape">
        <img src={landscape.image} alt="Cambodia landscape" loading="lazy" />
        <div className="culture-landscape-overlay">
          <div className="culture-landscape-content">
            <p className="culture-eyebrow">BEYOND THE TEMPLES</p>
            <h3>Discover More Than Just Temples</h3>
            <p>
              Explore breathtaking landscapes, capture unforgettable moments, and relax in the beauty of Cambodia’s cultural heritage. Every corner offers something truly special.
            </p>
            <button className="culture-button" type="button">See More</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CultureSection
