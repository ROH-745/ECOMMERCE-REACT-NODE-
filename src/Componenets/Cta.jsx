import React from "react";
import './Cta.css'

function Cta() {

  function handleSubscribe() {
    const emaildata = document.getElementById("emailInput").value
    const isValid = /\S+@\S+\.\S+/.test(emaildata);
    
    if (!isValid) {
      alert("Please enter a valid email address!!")
    }
    else {
      alert("Subscribed (pretend)!");
    }
  }

  return (
    <div>
      <div className="cta-section">
        <h2>Join our newsletter for exclusive offers</h2>
        <p>
          Get updates on new arrivals and special discounts directly to your
          inbox.
        </p>
        <div className="cta-form">
          <input type="email" id="emailInput" placeholder="Enter your email" />
          <button onClick={handleSubscribe}>Subscribe</button>
        </div>
      </div>
    </div>
  );
}

export default Cta;
