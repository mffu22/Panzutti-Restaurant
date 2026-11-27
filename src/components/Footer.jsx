
import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Footer.css'

function Footer() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()

    if (!name.trim() || !email.trim()) {
      return
    }

    setIsSubscribed(true)
    setName('')
    setEmail('')
  }

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Gallery */}
        <div className="footer-column">
          <h3>Gallery</h3>

          <div className="footer-gallery">
            <Link to="/menu"><img src="/arugula-lemon-shrimp.jpg" alt="Food" /></Link>
            <Link to="/menu"><img src="/capri.jpg" alt="Food" /></Link>
            <Link to="/menu"><img src="/shrimp-arancini-balls.jpg" alt="Food" /></Link>
            <Link to="/menu"><img src="/iconic-tiramisu.jpg" alt="Sweet" /></Link>
            <Link to="/menu"><img src="/chips.jpg" alt="Food" /></Link>
            <Link to="/menu"><img src="/marinara-shakshouka.jpg" alt="Food" /></Link>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-column">
          <h3>Newsletter</h3>
          <p>Enter your name and email address to subscribe to our newsletter.</p>

          {isSubscribed ? (
            <p className="newsletter-success" role="status">
              Subscribed successfully!
            </p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h3>Contact Us</h3>

          <p>
            <strong>Address:</strong>{' '}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Meraki+Complex+Air+Force+House+El+Golf+Salah+Salem+Cairo"
              target="_blank"
              rel="noreferrer"
            >
              Meraki Complex, Air Force House, El Golf, Salah Salem, Cairo
            </a>
          </p>

          <p>
            <strong>Phone:</strong>{' '}
            <a href="tel:01041093713">01041093713</a>
          </p>

          <p>
            <strong>Mail:</strong>{' '}
            <a href="mailto:info@panzutti.com">info@panzutti.com</a>
          </p>

          <h4>We are Social:</h4>

          <div className="social-links">
            <a href="https://www.instagram.com/panzuttiegypt" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/>
              </svg>
            </a>

            <a href="https://www.tiktok.com/@panzuttiegypt" target="_blank" rel="noreferrer" aria-label="TikTok">
              <svg viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-3.77V2h-3.4v13.67a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6.04.89.13V9.43a6.3 6.3 0 1 0 5.41 6.24V8.6a8.2 8.2 0 0 0 4.8 1.54V6.74a4.8 4.8 0 0 1-1.03-.05Z"/>
              </svg>
            </a>

            <a href="https://www.facebook.com/panzuttiegypt" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24">
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.5-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.5v8h3.5Z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* About */}
        <div className="footer-column">
          <h3>About Panzutti</h3>

          <p>
            Italian panuozzo sandwiches on Neapolitan sourdough, baked to order
            in our wood-fired oven. Order delivery in Heliopolis and Nasr City,
            or pickup. Fatto con amore.
          </p>

          <ul>
            <li><Link to="/menu">Our Menu</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© Copyright - Panzutti</p>

        <div className="footer-bottom-links">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
