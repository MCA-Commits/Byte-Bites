import { useState } from "react";

export default function Navbar({ cartCount, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="navbar page-container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Byte-Bites home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">B</span>
          <span>Byte<span className="brand-accent">-Bites</span></span>
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links${menuOpen ? " is-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a className="nav-link-active" href="#menu" onClick={closeMenu}>Menu</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="/login.html" onClick={closeMenu}>Login</a>
          <button className="cart-button" type="button" onClick={() => {
            closeMenu();
            onCartClick();
          }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" />
              <circle cx="10" cy="20" r="1.2" />
              <circle cx="18" cy="20" r="1.2" />
            </svg>
            <span>Cart</span>
            <span className="cart-count" aria-label={`${cartCount} items in cart`}>{cartCount}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
