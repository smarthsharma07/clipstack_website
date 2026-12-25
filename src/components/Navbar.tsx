import { useState } from 'react';
import { RELEASE_CONFIG } from '../config/release';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" onClick={closeMenu}>
          <span className="brand-glyph" aria-hidden="true">
            <img src="./clipstack-icon.png" alt="" width="30" height="30" />
          </span>
          <span>{RELEASE_CONFIG.appName}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#features">Features</a>
          <a href="#privacy">Privacy</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="nav-actions">
          <a href="#download" className="nav-cta">
            Download
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              {menuOpen ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <a href="#features" onClick={closeMenu}>
            Features
          </a>
          <a href="#privacy" onClick={closeMenu}>
            Privacy
          </a>
          <a href="#faq" onClick={closeMenu}>
            FAQ
          </a>
          <a href="#download" className="mobile-nav-cta" onClick={closeMenu}>
            Download for Windows
          </a>
        </nav>
      )}
    </header>
  );
}
