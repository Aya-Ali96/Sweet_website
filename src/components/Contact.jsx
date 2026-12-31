

import { useNavigate } from 'react-router-dom'
import './Contact.css'

function Contact() {
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/message-success')
  }

  return (
    <section className="contact-page">

      <div className="contact-heading">
        <h1>Contact <span>Us</span></h1>
        <p>We'd love to hear from you ♥</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>
            Have a question or need help with your order?
            We're always happy to hear from you!
          </p>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h3>Our Location</h3>
              <p>Sweet Dessert Shop</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📞</span>
            <div>
              <h3>Phone Number</h3>
              <p>+20 100 000 0000</p>
            </div>
          </div>

          <div className="contact-item">
            <span>✉️</span>
            <div>
              <h3>Email Address</h3>
              <p>hello@sweet.com</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required />

            <input type="email" placeholder="Your Email" required />

            <input type="text" placeholder="Subject" required />

            <textarea placeholder="Your Message" required></textarea>

            <button type="submit">Send Message ♥</button>
          </form>
        </div>

      </div>
    </section>
  )
}

export default Contact
