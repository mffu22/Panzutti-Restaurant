import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Breadcrumb from '../components/Breadcrumb'
import '../styles/Checkout.css'

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [sameAddress, setSameAddress] = useState(true)
  const [payment, setPayment] = useState('cash')
  const [orderPlaced, setOrderPlaced] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (cartItems.length === 0) {
      navigate('/cart')
      return
    }

    clearCart()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <main className="checkout-page">
        <Breadcrumb page="Checkout" />

        <div className="checkout-success">
          <h1>Thank You!</h1>
          <p>Your order has been placed successfully.</p>

          <Link to="/menu">
            Continue Shopping
          </Link>
        </div>
      </main>
    )
  }

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <Breadcrumb page="Checkout" />

        <div className="checkout-empty">
          <h2>Your cart is empty.</h2>
          <Link to="/menu">Browse Our Menu</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="checkout-page">
      <Breadcrumb page="Checkout" />

      <form
        className="checkout-container"
        onSubmit={handleSubmit}
      >

        {/* ADDRESS SECTION */}

        <div className="checkout-address-grid">

          {/* BILLING */}

          <section className="checkout-billing">
            <h2>Billing Address</h2>

            <p className="checkout-login">
              Already registered? Click here to login
            </p>

            <div className="checkout-field">
              <label htmlFor="first-name">First Name*</label>
              <input
                id="first-name"
                type="text"
                placeholder="First Name"
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="last-name">Last Name*</label>
              <input
                id="last-name"
                type="text"
                placeholder="Last Name"
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="company">Company Name</label>
              <input
                id="company"
                type="text"
                placeholder="Company Name"
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="address1">Address 1*</label>
              <input
                id="address1"
                type="text"
                placeholder="Address 1"
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="address2">Address 2</label>
              <input
                id="address2"
                type="text"
                placeholder="Address 2"
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="state">State</label>
              <select id="state" defaultValue="">
                <option value="" disabled>Select State</option>
                <option>Cairo</option>
                <option>Alexandria</option>
                <option>Giza</option>
                <option>Other</option>
              </select>
            </div>

            <div className="checkout-two-fields">
              <div className="checkout-field">
                <label htmlFor="city">Town/City*</label>
                <input
                  id="city"
                  type="text"
                  placeholder="Town/City"
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="postcode">Zip*</label>
                <input
                  id="postcode"
                  type="text"
                  placeholder="Zipcode"
                  required
                />
              </div>
            </div>

            <div className="checkout-two-fields">
              <div className="checkout-field">
                <label htmlFor="email">Email*</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your Email"
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="phone">Phone*</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter Phone"
                  required
                />
              </div>
            </div>

            <label className="checkout-checkbox">
              <input type="checkbox" />
              <span>Create an Account</span>
            </label>
          </section>

          {/* SHIPPING */}

          <section className="checkout-shipping">
            <h2>Shipping Address</h2>

            <label className="checkout-checkbox checkout-ship-checkbox">
              <input
                type="checkbox"
                checked={sameAddress}
                onChange={(e) =>
                  setSameAddress(e.target.checked)
                }
              />
              <span>Ship to Billing Address</span>
            </label>

            {!sameAddress && (
              <div className="checkout-shipping-fields">
                <div className="checkout-field">
                  <label htmlFor="shipping-name">
                    Full Name*
                  </label>
                  <input
                    id="shipping-name"
                    type="text"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="shipping-address">
                    Address*
                  </label>
                  <input
                    id="shipping-address"
                    type="text"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="shipping-city">
                    City*
                  </label>
                  <input
                    id="shipping-city"
                    type="text"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="shipping-phone">
                    Phone*
                  </label>
                  <input
                    id="shipping-phone"
                    type="tel"
                    required
                  />
                </div>
              </div>
            )}

            <div className="checkout-message">
              <label htmlFor="order-message">
                Optional Message
              </label>

              <textarea
                id="order-message"
                rows="4"
                placeholder="Notes about your order, e.g. special notes for delivery."
              />
            </div>
          </section>

        </div>

        {/* ORDER */}

        <section className="checkout-order">
          <h2>Your Order</h2>

          <div className="checkout-table-wrapper">
            <table className="checkout-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.name}>
                    <td className="checkout-product-cell">
                      <img
                        src={item.image}
                        alt={item.name}
                      />
                      <span>{item.name}</span>
                    </td>

                    <td>EGP {item.price}</td>

                    <td>{item.quantity}</td>

                    <td>
                      EGP {item.price * item.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="checkout-totals">
            <div className="checkout-total-row">
              <span>Cart Subtotal</span>
              <span>EGP {cartTotal.toFixed(2)}</span>
            </div>

            <div className="checkout-total-row">
              <span>Shipping</span>
              <span>Free Shipping</span>
            </div>

            <div className="checkout-total-row checkout-final-total">
              <span>Order Total</span>
              <span>EGP {cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </section>

        {/* PAYMENT */}

        <section className="checkout-payment">

          <label className="checkout-payment-option">
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={payment === 'cash'}
              onChange={() => setPayment('cash')}
            />
            <span>Cash</span>
          </label>

          <label className="checkout-payment-option">
            <input
              type="radio"
              name="payment"
              value="instapay"
              checked={payment === 'instapay'}
              onChange={() => setPayment('instapay')}
            />
            <span>InstaPay</span>
          </label>

          {payment === 'instapay' && (
            <div className="checkout-payment-description">
              Please transfer the order amount through InstaPay.
            </div>
          )}

          <label className="checkout-payment-option">
            <input
              type="radio"
              name="payment"
              value="card"
              checked={payment === 'card'}
              onChange={() => setPayment('card')}
            />
            <span>Credit/Debit Card</span>
          </label>

          {payment === 'card' && (
            <div className="checkout-payment-description">
              Credit and debit card payment is currently unavailable.
            </div>
          )}

        </section>

        {/* PLACE ORDER */}

        <div className="checkout-place-order">
          <button type="submit">
            Place Order
          </button>
        </div>

      </form>
    </main>
  )
}

export default Checkout