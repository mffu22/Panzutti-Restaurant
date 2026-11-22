import { Link } from 'react-router-dom'
import '../styles/NotFound.css'
import Breadcrumb from '../components/Breadcrumb'

function NotFound() {
  return (
    <main className="not-found-page">
      <Breadcrumb page="Features" />

      <section className="not-found-layout">
        {/* Left Content */}
        <div className="not-found-main">
          <div className="not-found-heading">
            <div className="not-found-icon">
              <span>🍕</span>
            </div>

            <div className="not-found-title">
              <h1>404!</h1>
              <h2>Page not found</h2>
            </div>
          </div>

          <h3>The page you are looking for is not here!</h3>

          <p>
            Looks like this page went missing. The page you are trying
            to reach doesn't exist or may have been moved. Don't worry,
            you can always find something delicious back on our menu.
          </p>
        </div>

        {/* Right Content */}
        <div className="not-found-links">

          <Link to="/menu" className="not-found-link-box">
            <span className="not-found-link-icon">⬇</span>
            <span>Download our Menu</span>
          </Link>

          <Link to="/menu" className="not-found-link-box">
            <span className="not-found-link-icon">👆</span>
            <span>Browse our Menu</span>
          </Link>

        </div>
      </section>
    </main>
  )
}

export default NotFound