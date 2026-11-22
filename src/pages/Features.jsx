import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import '../styles/Features.css'

function Features() {
  return (
    <main className="features-page">
      <Breadcrumb page="Features" />

      <section className="features-container">
        <h1>Explore Our Features</h1>
        <p className="features-intro">
          Discover more ways to enjoy Panzutti.
        </p>

        <div className="features-grid">
          <Link to="/shop" className="feature-card">
            <div className="feature-card-content">
              <h2>Shop</h2>
              <p>
                Explore our products and discover everything
                Panzutti has to offer.
              </p>
              <span>Explore Shop →</span>
            </div>
          </Link>

          <Link to="/reservations" className="feature-card">
            <div className="feature-card-content">
              <h2>Reservations</h2>
              <p>
                Reserve your table and enjoy your next visit
                with us.
              </p>
              <span>Book a Table →</span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Features