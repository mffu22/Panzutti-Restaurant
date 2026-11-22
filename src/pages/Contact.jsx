import { useState } from 'react'
import '../styles/Contact.css'
import Breadcrumb from '../components/Breadcrumb'

function Contact() {
  const [openExpertise, setOpenExpertise] = useState(0)

  const expertise = [
    {
      title: 'Specialty Panuozzo',
      text: 'Discover our handcrafted panuozzo, made with fresh ingredients and authentic flavors.',
    },
    {
      title: 'Fresh Ingredients',
      text: 'We carefully select our ingredients to bring you fresh, delicious food every day.',
    },
    {
      title: 'Custom Orders',
      text: 'Have something special in mind? Contact us for special orders and occasions.',
    },
  ]

  return (
    <main className="contact-page">
      <Breadcrumb page="Contact" />

      <section className="contact-layout">

        {/* Main Content */}
        <div className="contact-main">

          {/* Map */}
          <div className="contact-map">
            <iframe
              src="https://maps.google.com/maps?q=Panzutti&t=&z=15&ie=UTF8&iwloc=&output=embed"
              title="Panzutti Location"
              loading="lazy"
            ></iframe>
          </div>

          {/* Contact Form */}
          <section className="contact-form-section">
            <h2>Leave a Message</h2>

            <form className="contact-form">
              <div className="contact-form-fields">
                <div className="contact-inputs">
                  <input
                    type="text"
                    placeholder="Name*"
                    required
                  />

                  <input
                    type="email"
                    placeholder="Email*"
                    required
                  />

                  <input
                    type="text"
                    placeholder="Subject"
                  />
                </div>

                <textarea
                  placeholder="Message"
                  required
                ></textarea>
              </div>

              <button type="submit">Submit</button>
            </form>
          </section>

        </div>

        {/* Sidebar */}
        <aside className="contact-sidebar">

          {/* Working Hours */}
          <section className="working-hours">
            <h2>Working Hours</h2>

            <div className="hours-row">
              <span>Monday:</span>
              <span>9 am - 1 am</span>
            </div>

            <div className="hours-row">
              <span>Tuesday:</span>
              <span>9 am - 1 am</span>
            </div>

            <div className="hours-row">
              <span>Wednesday:</span>
              <span>9 am - 1 am</span>
            </div>

            <div className="hours-row">
              <span>Thursday:</span>
              <span>9 am - 1 am</span>
            </div>

            <div className="hours-row">
              <span>Friday:</span>
              <span>9 am - 1 am</span>
            </div>

            <div className="hours-row">
              <span>Saturday:</span>
              <span>9 am - 1 am</span>
            </div>

            <div className="hours-row">
              <span>Sunday:</span>
              <span>9 am - 1 am</span>
            </div>
          </section>

          {/* Our Expertise */}
          <section className="contact-expertise">
            <h2>Our Expertise</h2>

            <div className="expertise-list">
              {expertise.map((item, index) => (
                <div className="expertise-item" key={index}>

                  <button
                    className={`expertise-button ${
                      openExpertise === index ? 'active' : ''
                    }`}
                    onClick={() =>
                      setOpenExpertise(
                        openExpertise === index ? -1 : index
                      )
                    }
                    type="button"
                  >
                    <span>
                      {openExpertise === index ? '−' : '+'}
                    </span>
                    {item.title}
                  </button>

                  {openExpertise === index && (
                    <div className="expertise-content">
                      <p>{item.text}</p>
                    </div>
                  )}

                </div>
              ))}
            </div>
          </section>

        </aside>

      </section>
    </main>
  )
}

export default Contact