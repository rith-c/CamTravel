import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const destinationLinks = [
  { label: 'Culture', to: '/destinations/culture' },
  { label: 'Nature', to: '/destinations/nature' },
  { label: 'Recreation', to: '/destinations/recreation' },
]

function Navbar() {
  const [isDestinationOpen, setIsDestinationOpen] = useState(false)
  const destinationRef = useRef(null)
  const location = useLocation()
  const isDestinationActive = location.pathname.startsWith('/destinations')

  useEffect(() => {
    setIsDestinationOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!isDestinationOpen) return undefined

    const handleOutsideClick = (event) => {
      if (destinationRef.current && !destinationRef.current.contains(event.target)) {
        setIsDestinationOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsDestinationOpen(false)
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('touchstart', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('touchstart', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isDestinationOpen])

  return (
    <header className="site-header">
      <nav className="navbar container">
        <NavLink to="/" className="brand" aria-label="CamTravel home">
          <span>Cam</span><strong>Travel</strong>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>

          <div
            className={`nav-destination ${isDestinationOpen ? 'is-open' : ''} ${isDestinationActive ? 'is-active' : ''}`}
            ref={destinationRef}
            onClick={(event) => event.stopPropagation()}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsDestinationOpen(false)
              }
            }}
          >
            <button
              className="destination-trigger"
              type="button"
              aria-haspopup="menu"
              aria-expanded={isDestinationOpen}
              aria-controls="destination-dropdown"
              onClick={() => setIsDestinationOpen((open) => !open)}
            >
              Destination <span className="chevron">⌄</span>
            </button>

            {isDestinationOpen && (
              <div className="destination-dropdown" id="destination-dropdown" role="menu" aria-label="Destination categories">
                {destinationLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    role="menuitem"
                    onClick={() => setIsDestinationOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        <div className="nav-actions">
          <button className="language-button" type="button">🇬🇧 English <span>⌄</span></button>
          <button className="profile-button" type="button" aria-label="User profile">♙</button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
