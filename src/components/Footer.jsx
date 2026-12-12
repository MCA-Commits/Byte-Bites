export default function Footer({ onNavigate }) {
  function navigateToSection(event, section) {
    event.preventDefault();
    onNavigate("/", section);
  }

  return (
    <footer className="site-footer" id="about">
      <div className="footer-main page-shell">
        <div className="footer-brand-block">
          <a
            className="brand footer-brand"
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("/");
            }}
            aria-label="Byte Bites home"
          >
            <span className="brand-mark" aria-hidden="true">
              B
            </span>
            <span>
              byte <span>bites</span>
            </span>
          </a>
          <p>
            Bringing the neighborhood’s
            <br />
            best bites right to your door.
          </p>
          <div className="social-links" aria-label="Social media">
            <a href="https://www.instagram.com/" aria-label="Instagram">
              ig
            </a>
            <a href="https://www.facebook.com/" aria-label="Facebook">
              f
            </a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn">
              in
            </a>
          </div>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <a href="/" onClick={(event) => navigateToSection(event, "")}>Home</a>
          <a href="/#restaurants" onClick={(event) => navigateToSection(event, "restaurants")}>Restaurants</a>
          <a href="/#categories" onClick={(event) => navigateToSection(event, "categories")}>Food categories</a>
        </div>
        <div className="footer-column">
          <h2>Byte Bites</h2>
          <a href="/#about" onClick={(event) => navigateToSection(event, "about")}>About us</a>
          <a href="mailto:hello@bytebites.example">Contact</a>
          <a href="mailto:hello@bytebites.example">Work with us</a>
        </div>
        <div className="footer-note">
          <span aria-hidden="true">♡</span>
          <p>Made for food lovers, delivered with love.</p>
        </div>
      </div>
      <div className="footer-bottom page-shell">
        <span>© 2025 Byte Bites. Made with love and a little extra sauce.</span>
        <a href="mailto:hello@bytebites.example">Need a hand? Get in touch</a>
      </div>
    </footer>
  );
}
