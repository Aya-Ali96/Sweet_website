
import { Link, useLocation } from 'react-router-dom'
import './OrderConfirmation.css'

function OrderConfirmation() {
  const location = useLocation()

  const orderDetails = location.state?.orderDetails

  if (!orderDetails) {
    return (
      <section className="confirmation-page">
        <div className="confirmation-card">
          <h1>No Order Found!</h1>
          <Link to="/menu" className="confirmation-btn">
            Go to Menu
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="confirmation-page">
      <div className="confirmation-card">

        <div className="success-icon">✓</div>

        <h1>Thank You, {orderDetails.customerName}!</h1>

        <h2>Your Order Has Been Placed Successfully!</h2>

        <p>Thank you for choosing Sweet ♥</p>

        <div className="order-details">
          <h2>Order Details</h2>

          {orderDetails.items.map(item => (
            <div className="confirmation-product" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>Quantity: {item.quantity}</p>
                <p>
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}

          <hr />

          <p>Phone: {orderDetails.phone}</p>
          <p>Address: {orderDetails.address}</p>

          {orderDetails.notes && (
            <p>Notes: {orderDetails.notes}</p>
          )}

          <div className="confirmation-total">
            <p>Subtotal: ${orderDetails.subtotal.toFixed(2)}</p>
            <p>Delivery: ${orderDetails.delivery.toFixed(2)}</p>
            <h3>Total: ${orderDetails.total.toFixed(2)}</h3>
          </div>
        </div>

        <Link to="/menu" className="confirmation-btn">
          Continue Shopping
        </Link>

        <Link to="/" className="home-link">
          Back to Home
        </Link>

      </div>
    </section>
  )
}

export default OrderConfirmation
