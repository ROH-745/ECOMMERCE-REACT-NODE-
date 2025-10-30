import React from 'react'
import { Link } from "react-router-dom";
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import FeaturedProducts from './FeaturedProducts';
import Categories from './Categories';
import PromoBanner from './PromoBanner';
import Cta from './Cta';
import Footer from './Footer';

function Home() {
  return (
    <div>
      {/* <Navbar /> */}
      {/* <HeroSection /> */}
      <PromoBanner/>
      <FeaturedProducts />
      <Categories />
      <Cta />
      <Footer/>
      
      
      

      
    </div>
  )
}

export default Home