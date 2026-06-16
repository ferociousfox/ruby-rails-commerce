import React, { createContext, useContext } from 'react'

import { useCart } from '../hooks/useCart';

const CartContext = createContext();

export function CartProvider({ children }) {
  const cart = useCart();

  return (
    <CartContext.Provider value={cart}>
      {children}
    </CartContext.Provider>
  );
}

export function useSharedCart() {
  const context = useContext(CartContext);

  if (!context) throw new Error("must use within cart provider");

  return context
}