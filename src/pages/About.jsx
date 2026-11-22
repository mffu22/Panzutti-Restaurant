import './About.css'
import Breadcrumb from '../components/Breadcrumb'
function About() {
  return (
    <main className="about-page">
        <Breadcrumb page="About" />
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-label">GET TO KNOW US</p>
          <h1>More Than Just<br />A Good Bite.</h1>
          <p>
            Good food, good mood, and a little something
            special in every bite.
          </p>
        </div>

        <div className="about-hero-image">
          <img src="/peach-bliss.jpg" alt="Panzutti signature dish" />
        </div>
      </section>

      {/* Our Story */}
      <section className="about-story">
        <div className="about-story-image">
          <img src="/philly-sausage.jpg" alt="Panzutti food" />
        </div>

        <div className="about-story-content">
          <p className="about-label">OUR STORY</p>
          <h2>Egyptian heart.<br />Italian dough</h2>

          <p>
            We took the pizza dough everyone already loves and reimagined it as a modern, handheld Panuozzo. Every one is sourdough, baked in our wood-fired oven only when you order it, and filled live — Italian inspiration, made على إيدك.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="about-philosophy">
        <p className="about-label">THE PANZUTTI WAY</p>
        <h2>Made With Love.<br />Served With Flavor.</h2>

        <p>
          We love taking familiar flavors and giving them
          a twist. Whether you're stopping by for a quick bite
          or sharing a meal with friends, there's always
          something to enjoy.
        </p>
      </section>

      {/* Team */}
      <section className="about-team">
        <div className="about-team-content">
          <p className="about-label">THE PEOPLE BEHIND THE FOOD</p>
          <h2>Meet the Panzutti team</h2>
          <p>
            Every panuozzo goes through their hands — from the dough in the morning to the last order after midnight.
          </p>
        </div>

        <div className="about-team-photos">
          <p>Team photos are coming soon.</p>
        </div>
      </section>

      {/* Restaurant Banner */}
      <section className="about-promo">
        <div className="about-promo-text">
          <h3>Panzutti <span>— More Than a Panuozzo</span></h3>
          <p>
            From freshly baked panuozzo to sides, desserts and signature drinks,
            there's always something worth coming back for.
          </p>
        </div>

        <button onClick={() => window.location.href = '/menu'}>
          Explore Our Menu
        </button>
      </section>

      {/* Skills & Offers */}
      <section className="about-details">

        {/* Our Skills */}
        <div className="about-skills">
          <h2>Our Craft</h2>

          <div className="skill-item">
            <p>Panuozzo - 95%</p>
            <div className="skill-bar">
              <div className="skill-fill skill-95"></div>
            </div>
          </div>

          <div className="skill-item">
            <p>Fresh Ingredients - 90%</p>
            <div className="skill-bar">
              <div className="skill-fill skill-90"></div>
            </div>
          </div>

          <div className="skill-item">
            <p>Creative Flavors - 85%</p>
            <div className="skill-bar">
              <div className="skill-fill skill-85"></div>
            </div>
          </div>

          <div className="skill-item">
            <p>Customer Experience - 95%</p>
            <div className="skill-bar">
              <div className="skill-fill skill-95"></div>
            </div>
          </div>

          <div className="skill-item">
            <p>Good Mood - 100%</p>
            <div className="skill-bar">
              <div className="skill-fill skill-100"></div>
            </div>
          </div>
        </div>

        {/* We Offer */}
        <div className="about-offers">
          <h2>We Offer</h2>

          <div className="offer-item">
            <span>🥧</span>
            <p><strong>Panuozzo</strong> — Freshly baked and filled to order</p>
          </div>

          <div className="offer-item">
            <span>🍟</span>
            <p><strong>Sides</strong> — The perfect addition to every bite</p>
          </div>

          <div className="offer-item">
            <span>🍰</span>
            <p><strong>Desserts</strong> — Something sweet to finish</p>
          </div>

          <div className="offer-item">
            <span>🥤</span>
            <p><strong>Signature Drinks</strong> — Refreshing flavors for every mood</p>
          </div>

          <div className="offer-item">
            <span>❤️</span>
            <p><strong>Good Food</strong> — Made fresh and served with love</p>
          </div>
        </div>

      </section>

      {/* Closing section */}
      <section className="about-closing">
        <img src="/capri.jpg" alt="Panzutti signature panuozzo" />

        <div className="about-closing-overlay">
          <p>YOUR NEXT FAVOURITE BITE</p>
          <h2>Come Hungry.<br />Leave Happy.</h2>
        </div>
      </section>

    </main>
  )
}

export default About