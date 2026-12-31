
import { Link, useNavigate } from 'react-router-dom'
import './Checkout.css'

function Checkout({ cartItems, setCartItems }) {
  const navigate = useNavigate()

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const delivery = cartItems.length > 0 ? 2 : 0

  const total = subtotal + delivery

  const handlePlaceOrder = (event) => {
    event.preventDefault()

    if (cartItems.length === 0) return

    const formData = new FormData(event.currentTarget)

const orderDetails = {
  customerName: formData.get('fullName'),
  phone: formData.get('phone'),
  address: formData.get('address'),
  notes: formData.get('notes'),
  items: cartItems,
  subtotal: subtotal,
  delivery: delivery,
  total: total
}

navigate('/order-confirmation', {
  state: { orderDetails }
})

setCartItems([])
  }

  return (
    <section className="checkout-page">

      <div className="checkout-heading">
        <h1>Checkout</h1>
        <p>Complete your order with love ♥</p>
      </div>

      <div className="checkout-container">

        <div className="customer-details">
          <h2>Customer Information</h2>

          <form onSubmit={handlePlaceOrder}>

            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              required
            />

            <label>Delivery Address</label>
            <textarea
              name="address"
              placeholder="Enter your full address"
              required
            />

            <label>Notes (Optional)</label>
            <textarea
              name="notes"
              placeholder="Any special requests?"
            />

            <button
              type="submit"
              className="place-order-btn"
              disabled={cartItems.length === 0}
            >
              Place Order
            </button>

          </form>
        </div>

        <div className="checkout-summary">
          <h2>Your Order</h2>

          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cartItems.map(item => (
              <div className="checkout-product" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h3>{item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <span>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))
          )}

          <div className="checkout-total-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="checkout-total-row">
            <span>Delivery</span>
            <span>${delivery.toFixed(2)}</span>
          </div>

          <hr />

          <div className="checkout-total-row final-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <Link to="/cart" className="back-to-cart">
            Back to Cart
          </Link>

        </div>

      </div>

    </section>
  )
}

export default Checkout
