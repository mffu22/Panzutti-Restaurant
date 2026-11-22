import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import '../styles/Navbar.css'

function Navbar() {
  const { cartCount } = useCart()

  return (
    <header className="site-header">

      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-message">
          We are always here to serve you. Please take your time.
        </div>

        <div className="top-bar-info">
          <a href="tel:01041093713">☎ Call: 01041093713</a>
          <Link to="/">♙ Welcome to Panzutti</Link>
          <Link to="/menu">♧ Explore Our Menu</Link>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">
          <Link to="/">Panzutti</Link>
          <span>HANDCRAFTED PANUOZZO</span>
        </div>

        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/features">Features</Link>
          <Link to="/contact">Contact</Link>

          <Link to="/cart" className="navbar-cart">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cartCount}</span>
          </Link>
        </div>
      </nav>

    </header>
  )
}

export default Navbar