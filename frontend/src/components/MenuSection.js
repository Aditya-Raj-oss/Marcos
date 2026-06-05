import React from 'react';
import { MENU_ITEMS, CATEGORIES } from '../data/menu';

function ItemCard({ item, qty, onAdd, onRemove }) {
  const badgeClass = ['Bestseller', 'Chef\'s Pick', 'Best Value', 'Must Try', 'Veg Special'].includes(item.badge)
    ? 'card-badge gold'
    : 'card-badge';

  return (
    <div className="item-card">
      <div className="card-img-wrap">
        <span className="card-emoji">{item.emoji}</span>
        {item.badge && <span className={badgeClass}>{item.badge}</span>}
        <div className={`food-type-dot ${item.isVeg ? 'veg' : 'nonveg'}`} title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'} />
      </div>
      <div className="card-body">
        <div className="card-name">{item.name}</div>
        <div className="card-desc">{item.desc}</div>
        <div className="card-footer">
          <div className="card-price">
            <span>₹</span>{item.price}
          </div>
          {qty > 0 ? (
            <div className="qty-control">
              <button className="qty-btn" onClick={() => onRemove(item.id)} aria-label="Decrease">−</button>
              <span className="qty-num">{qty}</span>
              <button className="qty-btn" onClick={() => onAdd(item)} aria-label="Increase">+</button>
            </div>
          ) : (
            <button className="add-btn" onClick={() => onAdd(item)}>
              + Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MenuSection({ activeCategory, setActiveCategory, vegOnly, nonVegOnly, cart, addToCart, removeFromCart }) {
  const filtered = MENU_ITEMS.filter(item => {
    const catMatch = activeCategory === 'All' || item.category === activeCategory;
    const vegMatch = vegOnly ? item.isVeg : true;
    const nonVegMatch = nonVegOnly ? !item.isVeg : true;
    return catMatch && vegMatch && nonVegMatch;
  });

  return (
    <section className="menu-section" id="menu">
      <div className="section-header">
        <div className="section-title-group">
          <div className="section-pretitle">Our Menu</div>
          <div className="section-title">What's Your Craving?</div>
        </div>
      </div>

      <div className="cat-tabs">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`cat-tab${activeCategory === cat ? ' active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="menu-grid">
          <div className="empty-state">
            <span className="big-emoji">🥺</span>
            <h3>Nothing found</h3>
            <p>Try removing a filter or changing the category</p>
          </div>
        </div>
      ) : (
        <div className="menu-grid">
          {filtered.map(item => (
            <ItemCard
              key={item.id}
              item={item}
              qty={cart[item.id]?.qty || 0}
              onAdd={addToCart}
              onRemove={removeFromCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
