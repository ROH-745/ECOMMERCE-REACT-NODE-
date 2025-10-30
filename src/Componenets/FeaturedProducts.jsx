// imort React from 'react'p
import iphone from '../assets/iPhone15.webp'
import Adidas from '../assets/Adidas.webp'
import Watch from '../assets/smartwatch.webp'
import Headphone from '../assets/headphone.jfif'
import './FeaturedProducts.css'
import { Link } from 'react-router-dom'


function FeaturedProducts() {
  
  const products = [
    {
    id: 1,
    name: "iPhone 15",
    price: "$999",
    image: iphone
    },
    {
    id: 2,
    name: "Adidas Shoe",
    price: "$120",
    image: Adidas
    },
    {
    id: 3,
    name: "Smartwatch",
    price: "$250",
    image: Watch
    },
    {
    id: 4,
    name: "Headphones",
    price: "$150",
    image: Headphone
    }
  ]

  return (
    <div>
      <section className='featured-section'>
        <h2 className='text'>Featured Products</h2>
        <div className='product-grid'>
          {products.map((product) => (
            <div className='product-card'>
              <img src={product.image} alt={product.name}
              />
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              {/* <Link to="/cart">
                <button onClick={() => addToCart(item)}>Add to Cart</button>
              </Link> */}
              
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default FeaturedProducts