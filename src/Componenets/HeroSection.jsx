import React from "react";
import { Link } from "react-router-dom";
import shopping from "../assets/shopping.jpg";

function HeroSection() {
  return (
    <div>
      <section
        style={{
          height:"268px",
          backgroundColor: "lightseagreen",
          // backgroundImage: `url(${shopping})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat", 
          position: "relative",
          color: "white",
          padding: "50px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "15px", fontStyle:"italic"}}>
          Welcome to MyShop
        </h1>
        <p style={{ fontSize: "16.25", marginBottom: "40px" }}>
          Find the best deals on fashion, electronics, and more.
        </p>
        <Link to="/Products">
          <button
            style={{
              padding: "15px 30px",
              marginTop:"-13px",
              fontSize: "1rem",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Shop Now
          </button>
        </Link>
      </section>
    </div>
  );
}

export default HeroSection;
