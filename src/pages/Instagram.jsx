import { useState } from 'react'
import { instagramReels } from '../data/contentLinks'
import styles from './Instagram.module.css'

function ReelCard({ reel }) {
  const [failed, setFailed] = useState(false)
  const hasImage = Boolean(reel.cover) && !failed

  return (
    <li className={styles.card}>
      <a
        href={reel.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.cardLink}
        aria-label={`Watch ${reel.title || 'reel'} on Instagram`}
      >
        <div className={styles.thumbWrap}>
          {hasImage ? (
            <img
              src={reel.cover}
              alt=""
              className={styles.thumb}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className={styles.thumbPlaceholder} aria-hidden>
              <span className={styles.placeholderInner}>
                <img src="/images/logo.webp" alt="" loading="lazy" />
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
                Watch on Instagram
              </span>
            </div>
          )}
        </div>
        {hasImage && reel.title && (
          <div className={styles.overlay} aria-hidden>
            <p className={styles.caption}>{reel.title}</p>
          </div>
        )}
      </a>
    </li>
  )
}

export default function Instagram() {
  const hasReels = instagramReels && instagramReels.length > 0

  if (!hasReels) {
    return (
      <main className={styles.page} aria-label="Instagram content">
        <div className={styles.empty}>
          <p className={styles.emptyMessage}>You will see our latest content here soon.</p>
        </div>
      </main>
    )
  }

  return (
    <main className={styles.page} aria-label="The Story Gallery — Instagram">
      <section className={styles.section} aria-labelledby="instagram-gallery-title">
        <h1 id="instagram-gallery-title" className={styles.sectionTitle}>
          Stories beyond scrolling
        </h1>
        <p className={styles.sectionDesc}>
          Pause mid-scroll to watch stories, facts, ideas, observations, and theories made simple, engaging, and fun to explore, all on Instagram.
        </p>
        <ul className={styles.grid}>
          {instagramReels.map((reel) => (
            <ReelCard key={reel.url} reel={reel} />
          ))}
        </ul>
      </section>
    </main>
  )
}
