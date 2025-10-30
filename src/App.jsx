import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Componenets/Home";
import Products from "./Products";
import Cart from "./Cart";
import Login from "./Login";
import products from "./ProductData";
import Navbar from "./Componenets/Navbar";




function App() {
  return (
    <>
      
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products products={products} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          {/* Other routes will be added here later */}
        </Routes>
      </Router>
    </>
  );
}

export default App;
