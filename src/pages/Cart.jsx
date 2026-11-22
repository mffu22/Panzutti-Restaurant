import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import Breadcrumb from '../components/Breadcrumb'
import '../styles/Cart.css'

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart()

  const [coupon, setCoupon] = useState('')
  const [couponMessage, setCouponMessage] = useState('')
  const [discount, setDiscount] = useState(0)

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'WELCOME10') {
      setDiscount(cartTotal * 0.1)
      setCouponMessage('Coupon applied successfully!')
    } else {
      setDiscount(0)
      setCouponMessage('Invalid coupon code.')
    }
  }

  const total = cartTotal - discount

  return (
    <main className="cart-page">
      <Breadcrumb page="Cart" />

      <section className="cart-container">

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <h1>Your Cart is Empty</h1>
            <p>Your cart is currently empty.</p>
            <Link to="/menu">Browse Our Menu</Link>
          </div>
        ) : (
          <>
            <div className="cart-table-wrapper">
              <table className="cart-table">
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
                      <td className="cart-product-cell">
                        <img src={item.image} alt={item.name} />
                        <span>{item.name}</span>
                      </td>

                      <td>
                        EGP {item.price}
                      </td>

                      <td>
                        <div className="cart-table-quantity">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.name,
                                item.quantity + 1
                              )
                            }
                          >
                            +
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.name,
                                item.quantity - 1
                              )
                            }
                          >
                            −
                          </button>
                        </div>
                      </td>

                      <td className="cart-total-cell">
                        EGP {item.price * item.quantity}

                        <button
                          className="cart-remove"
                          onClick={() => removeFromCart(item.name)}
                          title="Remove item"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="cart-actions">
              <div className="cart-coupon">
                <input
                  type="text"
                  placeholder="Coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />

                <button onClick={applyCoupon}>
                  Apply Coupon
                </button>

                {couponMessage && (
                  <p className="coupon-message">
                    {couponMessage}
                  </p>
                )}
              </div>

              <button
                className="cart-update-button"
                onClick={() => setCouponMessage('Cart updated!')}
              >
                Update Cart
              </button>
            </div>

            <div className="cart-bottom">
              <div className="cart-totals">
                <div className="cart-total-row">
                  <span>Cart Subtotal</span>
                  <span>EGP {cartTotal.toFixed(2)}</span>
                </div>

                {discount > 0 && (
                  <div className="cart-total-row">
                    <span>Discount</span>
                    <span>- EGP {discount.toFixed(2)}</span>
                  </div>
                )}

                <div className="cart-total-row">
                  <span>Shipping</span>
                  <span>Free Shipping</span>
                </div>

                <div className="cart-total-row cart-order-total">
                  <span>Order Total</span>
                  <span>EGP {total.toFixed(2)}</span>
                </div>

                <Link
                  to="/checkout"
                  className="cart-checkout-button"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </>
        )}

      </section>
    </main>
  )
}

export default Cart