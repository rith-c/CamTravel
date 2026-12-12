import './WhyChooseUs.css'

const benefits = [
  { icon: '🧭', title: 'Local inspiration', text: 'Discover special places and experiences across Cambodia.' },
  { icon: '💚', title: 'Travel with ease', text: 'Find useful ideas to make planning your trip easier.' },
  { icon: '🌏', title: 'Explore more', text: 'From peaceful islands to culture-rich destinations.' },
]

function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="section-heading">
        <p className="section-kicker">WHY CAMTRAVEL</p>
        <h2>Make every journey special</h2>
      </div>

      <div className="benefit-grid">
        {benefits.map((benefit) => (
          <article className="benefit-card" key={benefit.title}>
            <span>{benefit.icon}</span>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default WhyChooseUs
