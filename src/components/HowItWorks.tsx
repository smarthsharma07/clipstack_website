const STEPS = [
  {
    step: '01',
    title: 'Copy anything',
    description:
      'Copy plain text, indented code snippets, or screenshots as you normally work in any Windows app.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect
          x="9"
          y="9"
          width="11"
          height="11"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'ClipStack captures and organizes it',
    description:
      'Entries are deduplicated by SHA-256 content hash, encrypted locally, and held for 24 hours—or kept indefinitely when pinned.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M12 12l8-4.5M12 12v9M12 12L4 7.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Search or retrieve it whenever needed',
    description:
      'Press Ctrl + Shift + V for the Quick Panel or open the main window to filter, inspect, and restore any entry.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <circle
          cx="11"
          cy="11"
          r="6.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M16 16l4.5 4.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
] as const;

export function HowItWorks() {
  return (
    <section
      className="section how-section"
      aria-labelledby="how-it-works-heading"
    >
      <div className="container">
        <div className="section-header-centered">
          <p className="eyebrow">Workflow</p>
          <h2 id="how-it-works-heading">Three steps from copy to recall.</h2>
        </div>

        <ol className="steps-grid">
          {STEPS.map((item) => (
            <li key={item.step} className="step-card">
              <div className="step-top">
                <span className="step-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="step-number">{item.step}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
