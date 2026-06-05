import React from 'react';

export default function Hero() {
  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-pattern" />
      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-tag">
            <span>🔥</span> Fresh · Hot · Delivered Fast
          </div>
          <h1 className="hero-title">
            Burgers Built<br />for <em>Bold</em><br />Cravings
          </h1>
          <p className="hero-desc">
            Crafted with premium ingredients, smashed to perfection.
            Every bite tells a story of flavour, heat & obsession.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={scrollToMenu}>
              Order Now →
            </button>
            <button className="btn-outline" onClick={scrollToMenu}>
              View Menu
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-num">4.9★</div>
              <div className="stat-label">Rating</div>
            </div>
            <div className="stat">
              <div className="stat-num">25K+</div>
              <div className="stat-label">Orders</div>
            </div>
            <div className="stat">
              <div className="stat-num">20min</div>
              <div className="stat-label">Avg Time</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-circle">🍔</div>
        </div>
      </div>
    </section>
  );
}
