import { RELEASE_CONFIG } from '../config/release';

export function Download() {
  const hasDownload =
    typeof RELEASE_CONFIG.downloadUrl === 'string' &&
    RELEASE_CONFIG.downloadUrl.length > 0;

  return (
    <section
      id="download"
      className="section download-section"
      aria-labelledby="download-heading"
    >
      <div className="container">
        <div className="download-card">
          <div className="download-main">
            <div className="release-status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>
                v{RELEASE_CONFIG.appVersion} · {RELEASE_CONFIG.releaseStatus}
              </span>
            </div>

            <h2 id="download-heading">Get ClipStack for Windows.</h2>
            <p className="download-subcopy">
              Built for {RELEASE_CONFIG.platform}. Local encrypted storage with
              no account required.
            </p>

            <div className="download-actions">
              {hasDownload ? (
                <a
                  href={RELEASE_CONFIG.downloadUrl!}
                  className="btn btn-primary"
                >
                  Download for Windows (v{RELEASE_CONFIG.appVersion})
                </a>
              ) : (
                <span
                  className="btn btn-disabled"
                  role="status"
                  aria-live="polite"
                >
                  Windows download coming soon
                </span>
              )}
              <a
                href={RELEASE_CONFIG.releaseNotesUrl}
                className="btn btn-secondary"
                target="_blank"
                rel="noreferrer"
              >
                Release notes
              </a>
            </div>
          </div>

          <div className="download-meta">
            <h3>Installation &amp; Verification</h3>
            <dl className="release-specs">
              <div>
                <dt>Compatibility</dt>
                <dd>{RELEASE_CONFIG.platform}</dd>
              </div>
              <div>
                <dt>Current version</dt>
                <dd>
                  {RELEASE_CONFIG.appVersion} ({RELEASE_CONFIG.releaseStatus})
                </dd>
              </div>
              <div>
                <dt>Default startup</dt>
                <dd>Manual (tray &amp; shortcut ready)</dd>
              </div>
            </dl>
            <p className="install-note">
              {hasDownload
                ? 'Run the Windows installer, launch ClipStack, and press Ctrl + Shift + V anytime to open the Quick Panel.'
                : 'A public Windows installer has not been published yet for this release candidate. You can track releases or build from source on GitHub.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
