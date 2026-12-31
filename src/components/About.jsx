
import './About.css'
import Aboutimg from '../assets/About2.jpg'
function About() {
  return (
    <section className="about-page">

      <div className="about-content">
        <span className="about-subtitle">OUR STORY ♥</span>

        <h1>About <span>Sweet</span></h1>

        <p>
          Welcome to Sweet, where every bite is made with love!
          We believe that desserts are more than just sweets.
          They are little moments of happiness that make life
          more beautiful.
        </p>

        <p>
          From delicious cakes to tasty cupcakes and donuts,
          we prepare every treat with care to make your day sweeter.
        </p>

        <h3>Made with Love, Served with Happiness ♥</h3>
      </div>

      <div className="about-image">
        <img
          src={Aboutimg}
          alt="Delicious chocolate cake"
        />
      </div>

    </section>
  )
}

export default About
