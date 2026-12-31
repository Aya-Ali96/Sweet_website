
import './Hero.css'
import heroImage from '../assets/Sweethero.jpg'
import { Link } from 'react-router-dom'

function Hero() {
  
  return (
    <section className="hero">

      <div className="hero-content">
        <span className="hero-subtitle">
          WELCOME TO SWEET
        </span>

        <h1>
          Life Is Better
          <br />
          With <span>Sweet</span>
        </h1>

        <p>
          Discover the magic of delicious desserts
          made with love and the finest ingredients.
        </p>
        <Link to="/menu" className="hero-btn">
          Order Now →
        </Link>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Delicious Sweet Dessert" />
      </div>

    </section>
  )
}

export default Hero
