import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import CartDrawer from './components/CartDrawer';
import CartBar from './components/CartBar';
import Footer from './components/Footer';
import PaymentModal from './components/PaymentModal';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [cart, setCart] = useState({});
  const [activeCategory, setActiveCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2000);
  };

  const addToCart = (item) => {
    setCart(prev => ({ ...prev, [item.id]: { ...item, qty: (prev[item.id]?.qty || 0) + 1 } }));
    showToast(`${item.name} added!`);
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      const updated = { ...prev };
      if (updated[id].qty <= 1) delete updated[id];
      else updated[id] = { ...updated[id], qty: updated[id].qty - 1 };
      return updated;
    });
  };

  const clearCart = () => setCart({});

  const cartItems = Object.values(cart);
  const totalQty = cartItems.reduce((s, i) => s + i.qty, 0);
  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = subtotal * 0.05;
  const serviceTax = subtotal * 0.03;
  const grandTotal = subtotal + gst + serviceTax;

  return (
    <div className="app">
      <Header
        theme={theme}
        setTheme={setTheme}
        totalQty={totalQty}
        setCartOpen={setCartOpen}
        vegOnly={vegOnly}
        setVegOnly={setVegOnly}
        nonVegOnly={nonVegOnly}
        setNonVegOnly={setNonVegOnly}
      />
      <Hero />
      <MenuSection
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        vegOnly={vegOnly}
        nonVegOnly={nonVegOnly}
        cart={cart}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
      />
      <Footer />

      {totalQty > 0 && (
        <CartBar
          totalQty={totalQty}
          grandTotal={grandTotal}
          setCartOpen={setCartOpen}
        />
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        subtotal={subtotal}
        gst={gst}
        serviceTax={serviceTax}
        grandTotal={grandTotal}
        clearCart={clearCart}
        setPaymentOpen={setPaymentOpen}
      />

      <PaymentModal
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        grandTotal={grandTotal}
        cartItems={cartItems}
        subtotal={subtotal}
        gst={gst}
        serviceTax={serviceTax}
        clearCart={clearCart}
        setCartOpen={setCartOpen}
      />

      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}
