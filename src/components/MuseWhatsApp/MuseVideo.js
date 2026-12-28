'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './MuseWhatsApp.module.css';
import { VIDEO } from './museContent';

/**
 * Lazy "facade" for the Muse Reel: only a small self-hosted poster is delivered up front, and the YouTube player
 * (privacy-enhanced youtube-nocookie.com) is mounted on click. No third-party JS or cookies until the visitor presses play,
 * which keeps LCP/INP healthy and avoids loading YouTube for people who never watch.
 */
export default function MuseVideo({ t, onPlay }) {
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef(null);

  useEffect(() => {
    if (playing && frameRef.current) frameRef.current.focus();
  }, [playing]);

  const start = () => {
    setPlaying(true);
    if (onPlay) onPlay();
  };

  return (
    <div className={styles.phone}>
      <div className={styles.screen}>
        {playing ? (
          <iframe
            ref={frameRef}
            className={styles.frame}
            src={VIDEO.playerSrc}
            title={t.iframeTitle}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" className={styles.poster} onClick={start} aria-label={t.playLabel}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={VIDEO.poster.src}
              width={VIDEO.poster.width}
              height={VIDEO.poster.height}
              alt={t.posterAlt}
              decoding="async"
            />
            <span className={styles.playIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                <path d="M8 5.6v12.8a1 1 0 0 0 1.52.85l10.4-6.4a1 1 0 0 0 0-1.7L9.52 4.75A1 1 0 0 0 8 5.6z" />
              </svg>
            </span>
            <span className={styles.playBadge}>{t.badge}</span>
          </button>
        )}
      </div>
    </div>
  );
}
