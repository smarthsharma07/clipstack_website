import { useState } from 'react';

interface ScreenshotFrameProps {
  src: string;
  alt: string;
  title: string;
  dimensionsLabel: string;
  aspectRatio?: 'desktop' | 'panel';
  description: string;
}

export function ScreenshotFrame({
  src,
  alt,
  title,
  dimensionsLabel,
  aspectRatio = 'desktop',
  description,
}: ScreenshotFrameProps) {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <figure
      className={`screenshot-frame ${aspectRatio === 'panel' ? 'is-panel' : 'is-desktop'}`}
    >
      <div className="screenshot-viewport">
        {!imageMissing ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onError={() => setImageMissing(true)}
          />
        ) : (
          <div
            className="screenshot-placeholder"
            role="img"
            aria-label={`${alt} (screenshot placeholder)`}
          >
            <div className="placeholder-chrome">
              <span className="placeholder-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="placeholder-title">{title}</span>
              <span className="placeholder-size">{dimensionsLabel}</span>
            </div>
            <div className="placeholder-body">
              <p className="placeholder-badge">Replaceable Screenshot Slot</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <code>website/public{src.replace(/^\./, '')}</code>
            </div>
          </div>
        )}
      </div>
      <figcaption className="visually-hidden">{alt}</figcaption>
    </figure>
  );
}
