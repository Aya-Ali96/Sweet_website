import { Link } from 'react-router-dom'
function Navbar() {

  return (
    <nav>
      <div className="logo">

        <svg
          className="cupcake-icon"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Cupcake cream */}
          <path
            d="M25 48 C10 38 20 25 32 28 C30 12 55 8 60 25 C78 17 88 40 72 49 Z"
            fill="#f7a6b8"
            stroke="#9d4055"
            strokeWidth="4"
          />

          {/* Cream details */}
          <path
            d="M32 30 C40 40 52 35 55 24"
            fill="none"
            stroke="#fff0f2"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Cupcake base */}
          <path
            d="M25 50 L75 50 L67 85 L33 85 Z"
            fill="#e9a46f"
            stroke="#704333"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Cup lines */}
          <path
            d="M38 55 L40 80 M50 55 L50 82 M62 55 L60 80"
            stroke="#704333"
            strokeWidth="3"
          />

          {/* Top decoration */}
          <circle cx="48" cy="18" r="4" fill="#c95f78" />
        </svg>

        <h2>Sweet</h2>

      </div>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>


    </nav>
  )
}

export default Navbar