import { useState } from 'react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'What is ClipStack?',
    answer:
      'ClipStack is a local-first Windows desktop clipboard manager built with Electron, React, and TypeScript. It captures copied text and images, lets you search and pin important entries, and stores your history encrypted on your own device.',
  },
  {
    question: 'Which content types are supported?',
    answer:
      'ClipStack supports plain text (including multiline text and indented source code) and PNG images. Other rich formats such as HTML-only clipboard payloads are ignored.',
  },
  {
    question: 'How long are clipboard entries retained?',
    answer:
      'Temporary clipboard entries are retained for 24 hours by default before automatic expiration. Unpinning an entry starts a fresh 24-hour retention period from that moment.',
  },
  {
    question: 'Can I pin important entries?',
    answer:
      'Yes. Pinning an entry disables its 24-hour expiration and protects it from automatic storage quota cleanup.',
  },
  {
    question: 'How does the Quick Panel work?',
    answer:
      'Press Ctrl + Shift + V from anywhere on Windows to summon the compact Quick Panel near your cursor. Type to filter recent clips and select any text or image entry to restore it to the clipboard and close the panel.',
  },
  {
    question: 'Can I pause clipboard monitoring?',
    answer:
      'Yes. You can pause and resume monitoring from Settings or the system tray icon at any time. ClipStack also pauses automatically when Windows is locked or if critical storage pressure is reached.',
  },
  {
    question: 'Where is clipboard data stored?',
    answer:
      'Clipboard metadata and text are stored locally in a SQLCipher-encrypted SQLite database, and images are stored as individually AES-256-GCM encrypted files inside your Windows user data directory.',
  },
  {
    question: 'Does ClipStack synchronize clipboard data to the cloud?',
    answer:
      'No. ClipStack has no cloud account system and never synchronizes your clipboard history to external servers.',
  },
  {
    question: 'How do encrypted backups work?',
    answer:
      'ClipStack automatically creates local encrypted pinned-only backups every 12 hours, retaining the latest five verified snapshots. You can also export a portable encrypted backup protected by both a password and a generated 256-bit recovery key.',
  },
  {
    question: 'How can I restore data on another Windows device?',
    answer:
      'Export a portable backup from Settings, copy the .csbackup file to your other Windows device, and import it using either your password or recovery key from Settings or Recovery Startup Mode. ClipStack verifies the archive, re-encrypts the data under the new device’s local key, and commits it through a crash-safe restore journal.',
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="section faq-section"
      aria-labelledby="faq-heading"
    >
      <div className="container faq-container">
        <div className="section-header-centered">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-heading">Common questions, direct answers.</h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div
                key={item.question}
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
              >
                <h3>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-chevron" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
