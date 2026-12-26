import { useEffect, useState } from 'react'
import { youtubeVideos } from '../data/contentLinks'
import { getYouTubeThumbnailUrl, fetchYouTubeTitle } from '../utils/youtube'
import styles from './YouTube.module.css'

const YOUTUBE_CHANNEL = 'https://www.youtube.com/@TheStoryTribe'

function FeaturedCard({ video, title }) {
  const thumb = getYouTubeThumbnailUrl(video.url, 'maxresdefault') || getYouTubeThumbnailUrl(video.url)
  const effectiveTitle = title || null
  return (
    <article className={styles.featuredCard}>
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.featuredCardLink}
        aria-label={effectiveTitle ? `Watch ${effectiveTitle} on YouTube` : 'Watch featured video on YouTube'}
      >
        {thumb && <img src={thumb} alt="" className={styles.featuredThumb} />}
        <span className={styles.featuredLabel}>FEATURED VIDEO</span>
        {effectiveTitle && (
          <div className={styles.videoOverlay} aria-hidden>
            <p className={styles.videoCardTitle}>{effectiveTitle}</p>
          </div>
        )}
      </a>
    </article>
  )
}

function VideoCard({ video, index, title }) {
  const thumb = getYouTubeThumbnailUrl(video.url, 'oardefault')
  const effectiveTitle = title || null
  return (
    <article className={styles.videoCard}>
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.videoCardLink}
        aria-label={effectiveTitle ? `Watch ${effectiveTitle} on YouTube` : `Watch video ${index + 1} on YouTube`}
      >
        {thumb && (
          <img
            src={thumb}
            alt=""
            className={styles.videoThumb}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              // Upright cover missing: fall back once to the standard one.
              const fallback = getYouTubeThumbnailUrl(video.url)
              if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback
            }}
          />
        )}
        {effectiveTitle && (
          <div className={styles.videoOverlay} aria-hidden>
            <p className={styles.videoCardTitle}>{effectiveTitle}</p>
          </div>
        )}
      </a>
    </article>
  )
}

export default function YouTube() {
  const hasVideos = youtubeVideos && youtubeVideos.length > 0
  const featuredVideo = hasVideos
    ? youtubeVideos.find((v) => v.featured === true) || youtubeVideos[0]
    : null
  const [titles, setTitles] = useState({})

  useEffect(() => {
    if (!hasVideos) return
    let cancelled = false
    const urls = [...new Set(youtubeVideos.map((v) => v.url))]
    Promise.all(urls.map((url) => fetchYouTubeTitle(url))).then((results) => {
      if (cancelled) return
      const next = {}
      urls.forEach((url, i) => {
        if (results[i]) next[url] = results[i]
      })
      setTitles((prev) => ({ ...prev, ...next }))
    })
    return () => {
      cancelled = true
    }
  }, [hasVideos])

  if (!hasVideos) {
    return (
      <main className={styles.page} aria-label="YouTube content">
        <div className={styles.empty}>
          <p className={styles.emptyMessage}>You will see our latest content here soon.</p>
        </div>
      </main>
    )
  }

  return (
    <main className={styles.page} aria-label="The Story Stage — YouTube">
      {/* SECTION 1: Hero */}
      <section className={styles.hero} aria-labelledby="youtube-hero-title">
        <div className={styles.heroContent}>
          <h1 id="youtube-hero-title" className={styles.heroTitle}>
            Watch the stories unfold
          </h1>
          <p className={styles.heroDesc}>
            Shorts, videos, sharp ideas, and stories that stay with you, now all in one place on YouTube.
          </p>
          <a
            href={YOUTUBE_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            Watch on YouTube
          </a>
        </div>
        <div className={styles.heroFeatured}>
          <FeaturedCard video={featuredVideo} title={titles[featuredVideo?.url]} />
        </div>
      </section>

      {/* SECTION 2: Featured Shorts grid */}
      <section className={styles.featuredSection} aria-labelledby="featured-videos-title">
        <h2 id="featured-videos-title" className={styles.sectionTitle}>
          Featured Videos
        </h2>
        <div className={styles.shortsGrid}>
          {youtubeVideos.map((video, index) => (
            <VideoCard
              key={video.url}
              video={video}
              index={index}
              title={titles[video.url]}
            />
          ))}
        </div>
      </section>
    </main>
  )
}
