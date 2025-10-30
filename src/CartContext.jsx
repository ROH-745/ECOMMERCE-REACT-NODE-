import React, { createContext, useState } from "react";

// 1. Create Context
export const CartContext = createContext();

// 2. Create Provider
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  const value = {
    cartItems,
    addToCart,
  };

  return (
    <CartContext.Provider value={{cartItems,addToCart}}>
      {children}
    </CartContext.Provider>
  );
}
