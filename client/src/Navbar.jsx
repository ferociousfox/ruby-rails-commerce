import React from 'react';
import { Link } from 'react-router-dom';
import { useSharedCart } from './context/CartContext';

export default function Navbar() {
  const { items } = useSharedCart();

  // calculate total item quantities for the notification badge
  // prolly should be in the hook...
  const totalCount = items.length > 0
    ? items.reduce((acc, item) => acc + item.quantity, 0)
    : 0;

  return (
    <nav style={{ display: 'flex', gap: '20px', padding: '15px', background: '#333', color: '#fff' }}>
      <Link to="/" style={{ color: '#fff' }}>Shop</Link>
      <Link to="/cart" style={{ color: '#fff' }}>
        🛒 Cart <strong>({totalCount})</strong>
      </Link>
    </nav>
  );
}