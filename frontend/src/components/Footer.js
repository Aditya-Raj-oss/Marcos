import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-name">Marcos.</div>
            <p className="footer-brand-desc">
              Premium burgers crafted with love. Fresh ingredients, bold flavours,
              delivered hot to your table. Because every meal should be memorable.
            </p>
            <div className="footer-socials">
              <button className="social-btn" title="Instagram">📸</button>
              <button className="social-btn" title="Twitter">🐦</button>
              <button className="social-btn" title="Facebook">📘</button>
              <button className="social-btn" title="YouTube">▶️</button>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Menu</div>
            <ul className="footer-links">
              <li><a href="#menu">Burgers</a></li>
              <li><a href="#menu">Chicken</a></li>
              <li><a href="#menu">Wraps</a></li>
              <li><a href="#menu">Sides & Fries</a></li>
              <li><a href="#menu">Beverages</a></li>
              <li><a href="#menu">Desserts</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#franchise">Franchise</a></li>
              <li><a href="#press">Press</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Support</div>
            <ul className="footer-links">
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#track">Track Order</a></li>
              <li><a href="#refund">Refund Policy</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            © {new Date().getFullYear()} Marcos Restaurant Pvt. Ltd. All rights reserved.
          </div>
          <div className="footer-tags">
            <span className="footer-tag">🔒 SSL Secured</span>
            <span className="footer-tag">💳 Razorpay</span>
            <span className="footer-tag">🍃 Sustainable</span>
            <span className="footer-tag">🇮🇳 Made in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
