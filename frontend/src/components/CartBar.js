import React from 'react';

export default function CartBar({ totalQty, grandTotal, setCartOpen }) {
  return (
    <div className="cart-bar" onClick={() => setCartOpen(true)} role="button" aria-label="View cart">
      <div className="cart-bar-left">
        <span className="cart-bar-count">{totalQty} item{totalQty !== 1 ? 's' : ''}</span>
        <span className="cart-bar-label">View Cart</span>
      </div>
      <div className="cart-bar-right">
        ₹{grandTotal.toFixed(2)} →
      </div>
    </div>
  );
}
