import React from 'react';

export default function Header({ theme, setTheme, totalQty, setCartOpen, vegOnly, setVegOnly, nonVegOnly, setNonVegOnly }) {
  const toggleVeg = () => { setVegOnly(!vegOnly); if (!vegOnly) setNonVegOnly(false); };
  const toggleNonVeg = () => { setNonVegOnly(!nonVegOnly); if (!nonVegOnly) setVegOnly(false); };

  return (
    <header className="header">
      <div className="header-logo">
        Marcos<span>.</span>
      </div>

      <div className="header-center">
        <div className="veg-toggle-group">
          <button
            className={`veg-btn${vegOnly ? ' veg-active' : ''}`}
            onClick={toggleVeg}
            title="Show vegetarian only"
          >
            <span className="veg-dot" style={{ color: '#27AE60' }} />
            Veg
          </button>
          <button
            className={`veg-btn${nonVegOnly ? ' nonveg-active' : ''}`}
            onClick={toggleNonVeg}
            title="Show non-vegetarian only"
          >
            <span className="veg-dot" style={{ color: '#E8341C' }} />
            Non-Veg
          </button>
        </div>
      </div>

      <div className="header-right">
        <button
          className="theme-btn"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          title="Toggle theme"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <button className="cart-btn" onClick={() => setCartOpen(true)}>
          🛒
          {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
          <span>View Cart</span>
        </button>
      </div>
    </header>
  );
}
