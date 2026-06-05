import React, { useEffect } from 'react';

export default function CartDrawer({
  open, onClose, cartItems,
  addToCart, removeFromCart,
  subtotal, gst, serviceTax, grandTotal,
  clearCart, setPaymentOpen
}) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleCheckout = () => {
    onClose();
    setTimeout(() => setPaymentOpen(true), 350);
  };

  return (
    <>
      <div className={`drawer-overlay${open ? ' open' : ''}`} onClick={onClose} />
      <div className={`drawer${open ? ' open' : ''}`} role="dialog" aria-label="Your cart">
        <div className="drawer-header">
          <div className="drawer-title">Your Order 🛒</div>
          <button className="drawer-close" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        <div className="drawer-items">
          {cartItems.length === 0 ? (
            <div className="drawer-empty">
              <span className="big-emoji">🍽️</span>
              <p>Your cart is empty.<br />Add something delicious!</p>
            </div>
          ) : (
            cartItems.map(item => (
              <div className="drawer-item" key={item.id}>
                <span className="drawer-item-emoji">{item.emoji}</span>
                <div className="drawer-item-info">
                  <div className="drawer-item-name">{item.name}</div>
                  <div className="drawer-item-price">₹{(item.price * item.qty).toFixed(2)}</div>
                </div>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => removeFromCart(item.id)}>−</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => addToCart(item)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-bill">
            <div className="bill-title">Bill Details</div>
            <div className="bill-row"><span>Item Total</span><span>₹{subtotal.toFixed(2)}</span></div>
            <div className="bill-row"><span>GST (5%)</span><span>₹{gst.toFixed(2)}</span></div>
            <div className="bill-row"><span>Service Tax (3%)</span><span>₹{serviceTax.toFixed(2)}</span></div>
            <div className="bill-row total">
              <span>Grand Total</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>
            <div className="bill-tax-note">* Inclusive of all applicable taxes</div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Pay — ₹{grandTotal.toFixed(2)}
            </button>
            <button className="clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
