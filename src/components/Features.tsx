interface FeatureItem {
  title: string;
  description: string;
}

const FEATURES: readonly FeatureItem[] = [
  {
    title: 'Clipboard history',
    description:
      'Capture copied plain text, multiline code, and PNG images automatically and retrieve them whenever you need them.',
  },
  {
    title: 'Instant search',
    description:
      'Filter history by text query, content type (text or image), date range, or pinned status.',
  },
  {
    title: 'Pin important clips',
    description:
      'Keep essential snippets and images indefinitely, protected from 24-hour expiration and automatic storage cleanup.',
  },
  {
    title: 'Quick Panel',
    description:
      'Press Ctrl + Shift + V from anywhere on Windows to open the floating Quick Panel, search, and paste in one motion.',
  },
  {
    title: 'Smart retention',
    description:
      'Temporary clips expire automatically after 24 hours by default, keeping your workspace tidy without manual pruning.',
  },
  {
    title: 'Desktop integration',
    description:
      'Runs quietly in the Windows system tray with Automatic, Semi-auto, and Manual startup modes plus pause/resume controls.',
  },
  {
    title: 'Storage management',
    description:
      'Track database and image usage against a 1 GB default quota with a 200 MB emergency buffer and explicit cleanup previews.',
  },
  {
    title: 'Privacy and security',
    description:
      'Local SQLCipher database encryption, per-image AES-256-GCM encryption, OS-protected keys, and portable encrypted backups.',
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="section features-section"
      aria-labelledby="features-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="eyebrow">Capabilities</p>
            <h2 id="features-heading">Built around real daily workflows.</h2>
          </div>
          <p className="section-intro">
            Everything needed to capture, find, protect, and restore your
            clipboard history—without cloud accounts or background bloat.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="feature-cell">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
