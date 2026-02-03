import { useEffect, useState } from 'react'
import { instagramReels } from '../data/contentLinks'
import { fetchOgPreview } from '../utils/ogPreview'
import styles from './Instagram.module.css'

function ReelCard({ reel, preview }) {
  const { image, description } = preview || {}
  const hasImage = Boolean(image)

  return (
    <li className={styles.card}>
      <a
        href={reel.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.cardLink}
        aria-label="Watch reel on Instagram"
      >
        <div className={styles.thumbWrap}>
          {hasImage ? (
            <img
              src={image}
              alt=""
              className={styles.thumb}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className={styles.thumbPlaceholder} aria-hidden />
          )}
        </div>
        <div className={styles.overlay} aria-hidden>
          {description && (
            <p className={styles.caption}>{description}</p>
          )}
        </div>
      </a>
    </li>
  )
}

export default function Instagram() {
  const hasReels = instagramReels && instagramReels.length > 0
  const [previews, setPreviews] = useState(() => ({}))

  useEffect(() => {
    if (!hasReels) return
    let cancelled = false
    const urls = [...new Set(instagramReels.map((r) => r.url))]
    Promise.all(urls.map((url) => fetchOgPreview(url))).then((results) => {
      if (cancelled) return
      const next = {}
      urls.forEach((url, i) => {
        next[url] = results[i]
      })
      setPreviews((prev) => ({ ...prev, ...next }))
    })
    return () => { cancelled = true }
  }, [hasReels, instagramReels])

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
            <ReelCard key={reel.url} reel={reel} preview={previews[reel.url]} />
          ))}
        </ul>
      </section>
    </main>
  )
}
