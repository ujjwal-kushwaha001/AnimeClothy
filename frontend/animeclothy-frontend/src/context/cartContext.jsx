// src/context/CartContext.jsx
import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Add item with specific size and color
  const addToCart = (product, selectedSize, selectedColor, quantity = 1) => {
    // Unique ID combining product ID, size, and color so different variations stay separate
    const cartItemId = `${product.id}-${selectedSize}-${selectedColor}`;

    const numericPrice = typeof product.price === 'string' 
    ? parseFloat(product.price.replace(/[^0-9.]/g, '')) 
    : Number(product.price) || 0;


    setCartItems((prevItems) => {
      // Check if this exact item (same ID, size, AND color) already exists in cart
      const existingItemIndex = prevItems.findIndex((item) => item.cartItemId === cartItemId);

      if (existingItemIndex > -1) {
        // If it exists, increase quantity
        const updated = [...prevItems];
        updated[existingItemIndex].quantity += quantity;
        return updated;
      } else {
        // If it's new, add as new entry
        return [
          ...prevItems,
          {
            cartItemId,
            id: product.id,
            name: product.name,
            price: numericPrice,
            image: product.image || (product.images && product.images[0]),
            size: selectedSize,
            color: selectedColor,
            quantity,
          },
        ];
      }
    });
     };

 const removeFromCart = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId, newQuantity) => {
    if (newQuantity < 1) return; // Prevents quantity from dropping below 1
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: Number(newQuantity) } : item
      )
    );
  };

 

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook for clean usage in components
export const useCart = () => useContext(CartContext);