import './DifferentPlaces.css'

const places = [
  {
    title: 'Temple',
    tagline: 'Hear the heart of Earth.',
    image: 'https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=900&q=85',
    alt: 'Ancient temple in Cambodia',
  },
  {
    title: 'Highlands',
    tagline: 'Discover the heights.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85',
    alt: 'Mountain landscape at sunrise',
  },
  {
    title: 'Heritage',
    tagline: 'History in every stone.',
    image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=900&q=85',
    alt: 'Stone ruins of an ancient temple',
  },
]

function DifferentPlaces() {
  return (
    <section className="different-places" id="different-places">
      <div className="section-heading">
        <p className="section-kicker">EXPLORE THE KINGDOM</p>
        <h2>View Of Different Places</h2>
        <p>Every destination has its own story to tell.</p>
      </div>

      <div className="places-grid">
        {places.map((place, index) => (
          <article
            className="place-card"
            key={place.title}
            style={{ '--index': index }}
          >
            <img src={place.image} alt={place.alt} />
            <div className="place-overlay">
              <h3>{place.title}</h3>
              <p>{place.tagline}</p>
              <span className="place-line" />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default DifferentPlaces
