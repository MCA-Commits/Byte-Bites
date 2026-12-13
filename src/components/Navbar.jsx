export default function Navbar({ cartCount = 0, wishlistCount = 0, onNavigate }) {
  function handleNavigation(event, path) {
    event.preventDefault();
    onNavigate(path);
  }

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <a
          className="brand"
          href="/"
          onClick={(event) => handleNavigation(event, "/")}
          aria-label="Byte Bites home"
        >
          <span className="brand-mark" aria-hidden="true">
            B
          </span>
          <span>
            byte <span>bites</span>
          </span>
        </a>

        <div className="nav-links">
          <a
            className="nav-link nav-link-active"
            href="/"
            onClick={(event) => handleNavigation(event, "/")}
          >
            Home
          </a>
          <a
            className="nav-link"
            href="/#restaurants"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("/", "restaurants");
            }}
          >
            Menu
          </a>
          <a
            className="nav-link"
            href="/#about"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("/", "about");
            }}
          >
            About
          </a>
        </div>

        <div className="nav-actions">
          <a
            className="login-link"
            href="/login"
            onClick={(event) => handleNavigation(event, "/login")}
          >
            Log in
          </a>
          <a
            className="signup-link"
            href="/signup"
            onClick={(event) => handleNavigation(event, "/signup")}
          >
            Sign up
          </a>
          <a
            className="wishlist-button"
            href="/wishlist"
            onClick={(event) => handleNavigation(event, "/wishlist")}
            aria-label={`Wishlist, ${wishlistCount} restaurants`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.8-7.7a5.5 5.5 0 0 0 1-8.9Z" />
            </svg>
            <span>Wishlist{wishlistCount > 0 ? ` (${wishlistCount})` : ""}</span>
          </a>
          <a
            className="cart-button"
            href="/cart"
            onClick={(event) => handleNavigation(event, "/cart")}
            aria-label={`Cart, ${cartCount} items`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" />
              <circle cx="10" cy="20" r="1.2" />
              <circle cx="18" cy="20" r="1.2" />
            </svg>
            <span>Cart{cartCount > 0 ? ` (${cartCount})` : ""}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
