const PRIVACY_PRINCIPLES = [
  {
    title: 'User-controlled monitoring',
    detail:
      'Manual is the default Windows startup mode. You can pause and resume clipboard capture at any time from the app or system tray.',
  },
  {
    title: 'Automatic lock protection',
    detail:
      'ClipStack listens to Windows lock-screen events and pauses capture while your PC is locked, resuming only when your desired state allows it.',
  },
  {
    title: 'Strictly local storage',
    detail:
      'Clipboard history is stored locally in an encrypted SQLCipher database and AES-256-GCM encrypted image files. There is no cloud clipboard synchronization.',
  },
  {
    title: 'Portable encrypted backups',
    detail:
      'Automatic pinned-only backups run every 12 hours locally, and portable exports use password + recovery-key encryption independent of Windows DPAPI.',
  },
] as const;

export function Privacy() {
  return (
    <section
      id="privacy"
      className="section privacy-section"
      aria-labelledby="privacy-heading"
    >
      <div className="container">
        <div className="privacy-panel">
          <div className="privacy-copy">
            <p className="eyebrow">Privacy Architecture</p>
            <h2 id="privacy-heading">Your clipboard stays on your machine.</h2>
            <p className="privacy-lead">
              ClipStack is designed around local-first storage and explicit user
              control—never syncing your copied data to external servers.
            </p>

            <div className="security-boundary-box">
              <p className="boundary-label">Security Boundary</p>
              <p>
                Windows DPAPI-backed local key protection (via Electron{' '}
                <code>safeStorage</code>) protects stored clipboard data against
                offline disk theft and other OS users,{' '}
                <strong>
                  but not against arbitrary processes running under the same
                  Windows user session
                </strong>
                .
              </p>
            </div>
          </div>

          <div className="privacy-list">
            {PRIVACY_PRINCIPLES.map((item) => (
              <div key={item.title} className="privacy-item">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
