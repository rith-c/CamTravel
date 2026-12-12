import { useState } from 'react'
import '../App.css'
import './Contact.css'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault() // Stop the browser from refreshing the page.
    setSubmitted(true) // Demo only: no message is sent to a server.
  }

  return (
    <>
      <section className="page-heading">
        <h1>Contact us</h1>
        <p>Have a question about a destination? Send us a message.</p>
      </section>

      <section className="content-section">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Your name<input required type="text" placeholder="Enter your name" /></label>
          <label>Email address<input required type="email" placeholder="you@example.com" /></label>
          <label>Your message<textarea required rows="5" placeholder="How can we help?" /></label>
          <button className="primary-button" type="submit">Send message →</button>
          {submitted && <p className="success-message">Thank you! This demo form is working locally.</p>}
        </form>
      </section>
    </>
  )
}

export default Contact
