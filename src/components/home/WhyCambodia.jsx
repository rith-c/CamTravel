import './WhyCambodia.css'

const reasons = [
  {
    title: 'Pristine Nature',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=85',
    alt: 'Pristine waterfall in Cambodia',
    text: 'From lush rainforests to pristine beaches, Cambodia offers untouched natural beauty with diverse ecosystems and wildlife sanctuaries.',
  },
  {
    title: 'Rich Cultural Heritage',
    image: 'https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=900&q=85',
    alt: 'Apsara dancers at Angkor Wat',
    text: 'Explore UNESCO World Heritage Sites including the magnificent Angkor Wat complex and ancient Khmer temples that tell stories of a glorious past.',
  },
  {
    title: 'Eco-Friendly Travel',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85',
    alt: 'Eco-lodge at sunset in Cambodia',
    text: "Support sustainable tourism initiatives, eco-lodges, and conservation projects that protect Cambodia's environment.",
  },
]

function WhyCambodia() {
  return (
    <section className="why-cambodia" id="why-cambodia">
      <div className="section-heading">
        <p className="section-kicker">DISCOVER THE KINGDOM</p>
        <h2>Why choose Cambodia?</h2>
      </div>

      <div className="reason-grid">
        {reasons.map((reason) => (
          <article className="reason-card" key={reason.title}>
            <img src={reason.image} alt={reason.alt} />
            <div className="reason-body">
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default WhyCambodia
