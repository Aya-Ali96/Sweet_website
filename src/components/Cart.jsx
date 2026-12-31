
import { Link } from 'react-router-dom'
import './Cart.css'


function Cart({ cartItems, setCartItems }) {

  const increaseQuantity = (id) => {
    setCartItems(
      cartItems.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  const decreaseQuantity = (id) => {
    setCartItems(
      cartItems
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    )
  }

  const removeItem = (id) => {
    setCartItems(
      cartItems.filter(item => item.id !== id)
    )
  }

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const delivery = cartItems.length > 0 ? 2 : 0

  const total = subtotal + delivery

  return (
    <section className="cart-page">

      <div className="cart-heading">
        <h1>Shopping Cart</h1>
        <p>Your favorite sweet treats ♥</p>
      </div>

      <div className="cart-container">

        <div className="cart-items">
          <h2>Your Items</h2>

          {cartItems.length === 0 ? (

            <div className="empty-cart">
              <span>🛒</span>
              <h3>Your Cart Is Empty</h3>
              <p>Looks like you haven't added any sweets yet!</p>

              <Link to="/menu" className="continue-btn">
                Continue Shopping
              </Link>
            </div>

          ) : (

            <div className="cart-products">

              {cartItems.map(item => (

                <div className="cart-product" key={item.id}>

                  <img src={item.image} alt={item.name} />

                  <div className="cart-product-info">
                    <h3>{item.name}</h3>
                    <p>${item.price.toFixed(2)}</p>

                    <div className="quantity-controls">

                      <button onClick={() => decreaseQuantity(item.id)}>
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => increaseQuantity(item.id)}>
                        +
                      </button>

                    </div>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>

                </div>

              ))}

            </div>

          )}

        </div>

        <div className="order-summary">

          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span>${delivery.toFixed(2)}</span>
          </div>

          <hr />

          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <Link
  to="/checkout"
  className="checkout-btn"
>
  Proceed to Checkout
</Link>

          <Link to="/menu" className="continue-shopping">
            Continue Shopping
          </Link>

        </div>

      </div>

    </section>
  )
}

export default Cart
