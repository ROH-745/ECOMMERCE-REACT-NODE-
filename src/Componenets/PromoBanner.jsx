import React from 'react'
import './promoBanner.css'
import promo1 from '../assets/promo1.jpg'
import promo2 from '../assets/promo2.jpg'
import promo3 from '../assets/promo3.jpg'

function PromoBanner() {
  return (
    <div>
       <div
      id="promoCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="2000"
    >
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={promo1} className="d-block w-100 promo-img" alt="Promo 1" />
        </div>
        <div className="carousel-item">
          <img src={promo2} className="d-block w-100 promo-img" alt="Promo 2" />
        </div>
        <div className="carousel-item">
          <img src={promo3} className="d-block w-100 promo-img" alt="Promo 3" />
        </div>
      </div>
    </div>
    </div>
  )
}

export default PromoBanner