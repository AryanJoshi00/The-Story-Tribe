import { youtubeVideos } from '../data/contentLinks'
import { getYouTubeThumbnailUrl } from '../utils/youtube'
import styles from './YouTube.module.css'

const YOUTUBE_CHANNEL = 'https://www.youtube.com/@TheStoryTribe'

function FeaturedCard({ video }) {
  const thumb = getYouTubeThumbnailUrl(video.url, 'maxresdefault') || getYouTubeThumbnailUrl(video.url)
  return (
    <div className={styles.featuredCard}>
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.featuredCardLink}
        aria-label="Watch featured video on YouTube"
      >
        {thumb && <img src={thumb} alt="" className={styles.featuredThumb} />}
        <div className={styles.featuredOverlay} aria-hidden>
          <span className={styles.playIcon}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </div>
      </a>
    </div>
  )
}

function VideoCard({ video, index }) {
  const thumb = getYouTubeThumbnailUrl(video.url, 'hqdefault')
  const title = `Video ${index + 1}`
  return (
    <article className={styles.videoCard}>
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.videoCardLink}
        aria-label={`Watch ${title} on YouTube`}
      >
        {thumb && <img src={thumb} alt="" className={styles.videoThumb} loading="lazy" decoding="async" />}
        <div className={styles.videoOverlay} aria-hidden>
          <span className={styles.videoCardPlay}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className={styles.videoCardTitle}>{title}</span>
        </div>
      </a>
    </article>
  )
}

export default function YouTube() {
  const hasVideos = youtubeVideos && youtubeVideos.length > 0
  const featuredVideo = hasVideos ? youtubeVideos[0] : null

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
            Stories That Move People
          </h1>
          <p className={styles.heroDesc}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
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
          <FeaturedCard video={featuredVideo} />
        </div>
      </section>

      {/* SECTION 2: Featured Shorts grid */}
      <section className={styles.featuredSection} aria-labelledby="featured-videos-title">
        <h2 id="featured-videos-title" className={styles.sectionTitle}>
          Featured Videos
        </h2>
        <div className={styles.shortsGrid} role="list">
          {youtubeVideos.map((video, index) => (
            <VideoCard key={video.url} video={video} index={index} />
          ))}
        </div>
      </section>

      {/* SECTION 3: Brand story block */}
      <section className={styles.storyBlock} aria-labelledby="story-heading">
        <p className={styles.storyLabel}>WHY WE CREATE</p>
        <h2 id="story-heading" className={styles.storyHeading}>
          Stories That Travel Further
        </h2>
        <p className={styles.storyText}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
        </p>
      </section>
    </main>
  )
}
