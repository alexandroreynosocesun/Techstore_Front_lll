import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // mete producto al carrito
  function addToCart(product) {
    setCartItems(prev => [...prev, product]);
  }

  return (
    <CartContext.Provider value={{ cartItems, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

// hook pa usar el carrito
export function useCart() {
  return useContext(CartContext);
}

export default CartContext;
