import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [purchaseHistory, setPurchaseHistory] = useState([]); // State baru untuk histori

  const addToCart = (item) => {
    setCart((prevCart) => [...prevCart, item]);
  };

  const checkout = () => {
    if (cart.length === 0) return;
    
    // 1. Pindahkan semua barang di keranjang ke dalam histori
    setPurchaseHistory((prevHistory) => [...prevHistory, ...cart]);
    
    // 2. Kosongkan keranjang setelah berhasil checkout
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, purchaseHistory, checkout }}>
      {children}
    </CartContext.Provider>
  );
};