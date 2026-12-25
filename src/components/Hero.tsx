import { ScreenshotFrame } from './ScreenshotFrame';

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-ambient" aria-hidden="true">
        <div className="beam beam-left" />
        <div className="beam beam-right" />
        <div className="hero-glow" />
      </div>

      <div className="container hero-content">
        <div className="hero-badge-icon" aria-hidden="true">
          <img src="./clipstack-icon.png" alt="" width="58" height="58" />
        </div>

        <p className="hero-descriptor">
          Windows clipboard manager · Local-first
        </p>

        <h1 className="hero-headline">
          Your clipboard.
          <br />
          Finally, organized.
        </h1>

        <p className="hero-subcopy">
          Everything you copy, ready when you need it. Capture, search, pin and
          manage your clipboard history with a fast, private Windows desktop
          application.
        </p>

        <div className="hero-ctas">
          <a href="#download" className="btn btn-primary">
            Download for Windows
          </a>
          <a href="#features" className="btn btn-secondary">
            Explore features
          </a>
        </div>

        <div className="hero-showcase">
          <ScreenshotFrame
            src="./screenshots/main-history.png"
            alt="ClipStack main desktop application showing clipboard history list and selected item detail pane"
            title="ClipStack Main Window — History & Detail Pane"
            dimensionsLabel="1320 × 820"
            description="Drop a captured screenshot of the main ClipStack History window here."
          />
        </div>
      </div>
    </section>
  );
}
