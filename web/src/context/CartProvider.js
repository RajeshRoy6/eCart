import React, { useState } from 'react';
import CartContext from './CartContext';

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
  setCartItems((prevItems) => {
    const existingItem = prevItems.find(item => item.id === product.id);
    if (existingItem) {
      if (existingItem.quantity < 5) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return prevItems; // Don't add more than 5
      }
    } else {
      return [...prevItems, { ...product, quantity: 1 }];
    }
  });
};

const updateQuantity = (productId, quantity) => {
  setCartItems((prevItems) =>
    prevItems.map(item =>
      item.id === productId
        ? { ...item, quantity: Math.min(5, parseInt(quantity)) }
        : item
    )
  );
};



  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter(item => item.id !== productId)
    );
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        getCartCount,
        clearCart,        
        updateQuantity, 

      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
