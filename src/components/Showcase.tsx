import { useState } from 'react';
import { ScreenshotFrame } from './ScreenshotFrame';

interface ShowcaseView {
  id: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  dimensions: string;
  aspectRatio: 'desktop' | 'panel';
}

const SHOWCASE_VIEWS: readonly ShowcaseView[] = [
  {
    id: 'history',
    label: 'Main History',
    title: 'Main History & Compact Previews',
    caption:
      'Browse captured text, indented source code, and PNG images in chronological order with instant filtering.',
    src: './screenshots/main-history.png',
    alt: 'ClipStack Main History interface with compact clipboard previews and type badges',
    dimensions: '1320 × 820',
    aspectRatio: 'desktop',
  },
  {
    id: 'detail',
    label: 'Detail Panel',
    title: 'Selected Clipboard Detail Panel',
    caption:
      'Inspect full text, formatted code indentation, or full-resolution images alongside timestamps, hashes, and pin controls.',
    src: './screenshots/detail-panel.png',
    alt: 'ClipStack selected clipboard item detail panel showing content, SHA-256 hash, and restore actions',
    dimensions: '1320 × 820',
    aspectRatio: 'desktop',
  },
  {
    id: 'settings',
    label: 'Settings & Backup',
    title: 'Settings, Quotas & Encrypted Backups',
    caption:
      'Configure Windows startup mode, monitor storage quotas, preview cleanup, and export portable encrypted backups.',
    src: './screenshots/settings-backup.png',
    alt: 'ClipStack Settings interface showing startup modes, storage quota meter, and backup controls',
    dimensions: '1320 × 820',
    aspectRatio: 'desktop',
  },
  {
    id: 'quick-panel',
    label: 'Quick Panel',
    title: 'Floating Quick Panel (Ctrl + Shift + V)',
    caption:
      'Summon a compact always-on-top drawer near your cursor, filter by typing, and press Enter or click to restore immediately.',
    src: './screenshots/quick-panel.png',
    alt: 'ClipStack floating Quick Panel opened with Ctrl+Shift+V',
    dimensions: '420 × 620',
    aspectRatio: 'panel',
  },
];

export function Showcase() {
  const [activeId, setActiveId] = useState<string>(SHOWCASE_VIEWS[0].id);
  const active =
    SHOWCASE_VIEWS.find((view) => view.id === activeId) ?? SHOWCASE_VIEWS[0];

  return (
    <section
      className="section showcase-section"
      aria-labelledby="showcase-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="eyebrow">Interface</p>
            <h2 id="showcase-heading">Designed for focus and speed.</h2>
          </div>
          <p className="section-intro">
            Every surface in ClipStack stays out of your way until you need a
            previous copy—from the full History workspace to the floating Quick
            Panel.
          </p>
        </div>

        <div
          className="showcase-tabs"
          role="tablist"
          aria-label="Application views"
        >
          {SHOWCASE_VIEWS.map((view) => (
            <button
              key={view.id}
              type="button"
              role="tab"
              aria-selected={view.id === active.id}
              className={`showcase-tab ${view.id === active.id ? 'is-active' : ''}`}
              onClick={() => setActiveId(view.id)}
            >
              {view.label}
            </button>
          ))}
        </div>

        <div className="showcase-stage" role="tabpanel">
          <div className="showcase-caption-bar">
            <h3>{active.title}</h3>
            <p>{active.caption}</p>
          </div>
          <ScreenshotFrame
            src={active.src}
            alt={active.alt}
            title={active.title}
            dimensionsLabel={active.dimensions}
            aspectRatio={active.aspectRatio}
            description={active.caption}
          />
        </div>
      </div>
    </section>
  );
}
