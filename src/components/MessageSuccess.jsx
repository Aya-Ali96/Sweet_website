
import { Link } from 'react-router-dom'
import './MessageSuccess.css'

function MessageSuccess() {
  return (
    <section className="message-success-page">
      <div className="message-success-card">

        <div className="message-success-icon">✓</div>

        <h1>Thank You!</h1>

        <h2>Your Message Has Been Sent Successfully!</h2>

        <p>
          We appreciate you contacting Sweet.
          We'll get back to you as soon as possible ♥
        </p>

        <Link to="/" className="message-home-btn">
          Back to Home
        </Link>

      </div>
    </section>
  )
}

export default MessageSuccess
