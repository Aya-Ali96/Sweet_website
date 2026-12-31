
import chocolateCake from '../assets/chocolate-cake.jpg'
import strawberryCupcake from '../assets/cupcake.jpg'
import donuts from '../assets/Dounts.jpg'

import { Link } from 'react-router-dom'
import './Menu.css'

const products = [
    {
        id: 1,
        name: 'Chocolate Cake',
        description: 'Rich chocolate flavor ♥',
        price: 15,
        image: chocolateCake
    },
    {
        id: 2,
        name: 'Strawberry Cupcake',
        description: 'Fresh & delicious ♥',
        price: 4,
        image: strawberryCupcake
    },
    {
        id: 3,
        name: 'Donuts',
        description: 'Soft & fluffy ♥',
        price: 3.5,
        image: donuts
    }
]

function Menu({ cartItems, setCartItems }) {

    const addToCart = (product) => {
        const existingItem = cartItems.find(
            item => item.id === product.id
        )

        if (existingItem) {
            setCartItems(
                cartItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            )
        } else {
            setCartItems([
                ...cartItems,
                { ...product, quantity: 1 }
            ])
        }
    }

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    )

    return (
        <section className="menu-section" id="menu">

            <Link to="/cart" className="menu-cart">
                🛒 Cart ({cartCount})
            </Link>

            <div className="menu-heading">
                <span>♥</span>
                <h1>Our Menu</h1>
                <p>Sweet treats, made with love ♥</p>
            </div>

            <div className="menu-products">

                {products.map(product => (
                    <div className="product-card" key={product.id}>

                        <img
                            src={product.image}
                            alt={product.name}
                        />

                        <div className="product-info">

                            <h2>{product.name}</h2>

                            <p>{product.description}</p>

                            <h3>${product.price.toFixed(2)}</h3>

                            <button
                                className="add-cart-btn"
                                onClick={() => addToCart(product)}
                            >
                                🛒 Add to Cart
                            </button>

                        </div>

                    </div>
                ))}

            </div>

        </section>
    )
}

export default Menu
