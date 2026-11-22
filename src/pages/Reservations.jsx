import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import '../styles/Reservations.css'

function Reservations() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="reservations-page">
      <Breadcrumb page="Reservation" />

      <section className="reservations-layout">

        {/* Left Side: Form */}
        <div className="reservation-left">

          <h2 className="reservation-form-heading">
            Your Reservation
          </h2>

          {submitted ? (
            <div className="reservation-success">
              <h2>Thank you!</h2>
              <p>Your reservation request has been submitted.</p>

              <button onClick={() => setSubmitted(false)}>
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form
              className="reservation-form"
              onSubmit={handleSubmit}
            >
              <div className="reservation-form-row">
                <label htmlFor="reservation-name">Name*</label>

                <input
                  type="text"
                  id="reservation-name"
                  placeholder="First Name"
                  required
                />
              </div>

              <div className="reservation-form-row">
                <label htmlFor="reservation-email">Email*</label>

                <input
                  type="email"
                  id="reservation-email"
                  placeholder="Enter Email"
                  required
                />
              </div>

              <div className="reservation-form-row">
                <label htmlFor="reservation-date">Dinner Date</label>

                <input
                  type="date"
                  id="reservation-date"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="reservation-form-row">
                <label htmlFor="reservation-time">Set Time</label>

                <select id="reservation-time" required defaultValue="">
                  <option value="" disabled>Select Time</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">01:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                  <option value="17:00">05:00 PM</option>
                  <option value="18:00">06:00 PM</option>
                  <option value="19:00">07:00 PM</option>
                  <option value="20:00">08:00 PM</option>
                  <option value="21:00">09:00 PM</option>
                  <option value="22:00">10:00 PM</option>
                  <option value="23:00">11:00 PM</option>
                </select>
              </div>

              <div className="reservation-form-row">
                <label htmlFor="reservation-guests">No. of Persons</label>

                <select
                  id="reservation-guests"
                  defaultValue="2"
                  required
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                  <option value="10+">10+</option>
                </select>
              </div>

              <div className="reservation-form-row reservation-message-row">
                <label htmlFor="reservation-message">
                  Optional Message
                </label>

                <textarea
                  id="reservation-message"
                  placeholder="Enter Message"
                  rows="4"
                ></textarea>
              </div>

              <button
                type="submit"
                className="reservation-submit"
              >
                Reserve Now
              </button>
            </form>
          )}
        </div>

        {/* Right Side */}
        <div className="reservation-right">

          <div className="reservation-heading">
            <span className="reservation-eyebrow">Dine in</span>

            <h1>Reserve a table</h1>

            <p>
              Pick a time, tell us how many you are and choose your food now —
              it goes into the wood-fired oven so it's ready when you sit down.
            </p>
          </div>

          <div className="reservation-steps">

            <article className="reservation-step">
              <span className="reservation-step-number">01</span>

              <div className="reservation-step-content">
                <h3>Pick a time</h3>
                <p>
                  Any day in the next month, during opening hours.
                </p>
              </div>
            </article>

            <article className="reservation-step">
              <span className="reservation-step-number">02</span>

              <div className="reservation-step-content">
                <h3>Choose your food</h3>
                <p>
                  Add panuozzi, bites and drinks from the menu.
                </p>
              </div>
            </article>

            <article className="reservation-step">
              <span className="reservation-step-number">03</span>

              <div className="reservation-step-content">
                <h3>Confirm</h3>
                <p>
                  Review and reserve — pay at the table or by InstaPay.
                </p>
              </div>
            </article>

          </div>
        </div>

      </section>
    </main>
  )
}

export default Reservations