import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:3000';

export function useCart() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState();
  
  // fetch cart
  const fetchCart = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`${API_URL}/cart`)
      const data = await response.json();
      console.log(">>>>> data : ", data)
      setItems(data.cart_items || []);
    } catch (error) {
      console.error('whoopsie fetch cart error :::: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []); 

  // add to cart
  const addToCart = async (productId) => {
    try {
      const response = await fetch(`${API_URL}/cart/add_item`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart_item: { product_id: productId, quantity: 1 } })
      });
      if(response.ok) {
        await fetchCart();
      }
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };

  // update cart item

  const updateQuantity = async (id, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;

    if (newQuantity <= 0) {
      deleteItem(id);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/cart_items/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart_item: { quantity: newQuantity } })
      });
      if (response.ok) {
        await fetchCart();
      }
      // could add intermediate else case here, response is ok, but desired outcome is still incorrect. 
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  // delete item from cart
  const deleteItem = async (id) => {
    try {
      const response = await fetch(`${API_URL}/cart_items/${id}`, { method: 'DELETE' });
      if (response.ok) {
        await fetchCart();
      } else {
        console.log('delete fail')
      }


    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  return {
    addToCart,
    deleteItem,
    fetchCart,
    isLoading,
    items,
    updateQuantity,
  }
} 