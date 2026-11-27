
import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Home.css'

const heroSlides = [
  {
    image: '/philly-sausage.jpg',
    title: 'Your Next Favourite Bite.',
    text: 'Freshly made panuozzo, bold flavours and something delicious in every bite.',
  },
  {
    image: '/peach-bliss.jpg',
    title: 'A Little Taste of Something Special.',
    text: 'Fresh ingredients, creative combinations and flavours worth coming back for.',
  },
  {
    image: '/capri.jpg',
    title: 'Good Food. Great Mood.',
    text: 'Your favourite flavours, handcrafted and made to bring people together.',
  },
]

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <main className="home">

      {/* Hero Slider */}
      <section className="hero">
        <div
          className="hero-slide"
          style={{ backgroundImage: `url("${heroSlides[currentSlide].image}")` }}
        >
          <div className="hero-content">
            <p className="hero-label">YOUR NEXT FAVOURITE BITE</p>

            <h1>{heroSlides[currentSlide].title}</h1>

            <p className="hero-description">
              {heroSlides[currentSlide].text}
            </p>
          </div>

          <button
            className="hero-arrow hero-arrow-left"
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            &#10094;
          </button>

          <button
            className="hero-arrow hero-arrow-right"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            &#10095;
          </button>

          <div className="hero-dots">
            {heroSlides.map((slide, index) => (
              <button
                key={index}
                className={`hero-dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature-card">
          <h3>Fresh From The Oven</h3>
          <p>Wood-fired, baked to order</p>
        </div>

        <div className="feature-card">
          <h3>Come Your Way</h3>
          <p>Delivery, pickup & tables</p>
        </div>

        <div className="feature-card">
          <h3>Easy Payment</h3>
          <p>Cash or InstaPay</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="section-title">
          <h2>Signature stars</h2>
          <p>The ones everyone comes back for</p>
        </div>

        <div className="products-container">
          <div className="product-card">
            <img src="/peach-bliss.jpg" alt="peach bliss" />
            <h3>Peach Bliss</h3>
            <p>
              Whole burrata, peaches, rocca, cherry tomatoes and bresaola with
              our special dressing and balsamic glaze.
            </p>
            <span>EGP 340</span>
          </div>

          <div className="product-card">
            <img src="/fried-truffle-buffalo-balls.jpg" alt="fried truffle balls" />
            <h3>Fried Truffle Buffalo Balls</h3>
            <p>
              5 fried buffalo cheese balls with truffle mayo, parmesan cheese
              and parsley.
            </p>
            <span>EGP 145</span>
          </div>

          <div className="product-card">
            <img src="/capri.jpg" alt="capri" />
            <h3>Capri</h3>
            <p>
              A freshly made sourdough panuozzo with creamy buffalo mozzarella,
              ripe tomatoes, fresh basil, pesto and balsamic glaze.
            </p>
            <span>EGP 195</span>
          </div>
        </div>
      </section>

      {/* We Serve */}
      <section className="we-serve">
        <div className="section-title">
          <h2>We Serve</h2>
        </div>

        <div className="serve-tabs">
          <button className="active">Club Meetings</button>
          <button>Wedding Orders</button>
          <button>Birthday Specials</button>
          <button>Parties</button>
        </div>

        <div className="serve-content">
          <div className="serve-text">
            <h3>All you need is to fill out this form</h3>
            <p>
              Planning a gathering or a special occasion? Panzutti brings
              fresh flavors, handcrafted food and delicious options to
              make every occasion memorable. Get in touch with us for
              your special orders and celebrations.
            </p>
          </div>

          <div className="serve-image">
            <span>🍽️</span>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner">
        <div className="promo-text">
          <h3>Panzutti - A Restaurant Experience</h3>
          <p>
            Discover fresh ingredients, handcrafted flavors and delicious
            food made to bring people together.
          </p>
        </div>

        <Link to="/menu" className="promo-menu-button">
          Explore Menu
        </Link>
      </section>

    </main>
  )
}

export default Home
