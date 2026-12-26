import { RELEASE_CONFIG } from '../config/release';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">{RELEASE_CONFIG.appName}</span>
          <p>Local-first clipboard manager for Windows.</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#features">Features</a>
          <a href="#privacy">Privacy</a>
          <a href="#faq">FAQ</a>
          <a
            href={RELEASE_CONFIG.repositoryUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href={RELEASE_CONFIG.releaseNotesUrl}
            target="_blank"
            rel="noreferrer"
          >
            Releases
          </a>
        </nav>

        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Smarth Sharma &middot; ClipStack &middot; MIT License &middot; All rights reserved
        </p>
      </div>
    </footer>
  );
}
