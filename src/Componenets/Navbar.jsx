import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [username, setUsername] = useState(null);

  useEffect(() => {
    // Check if username is stored in localStorage
    const storedUsername = localStorage.getItem("username");
    console.log(storedUsername)
    if (storedUsername) setUsername(storedUsername);
  }, []);

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
        <Link className="navbar-brand" to="/">MyShop</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">Products</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/cart">Cart</Link>
            </li>

            {username ? (
              <li className="nav-item">
                <span className="nav-link">Hello, {username}</span>
              </li>
            ) : (
              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>
            )}
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
