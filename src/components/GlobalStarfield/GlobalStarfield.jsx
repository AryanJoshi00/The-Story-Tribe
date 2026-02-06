import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { farStars, midStars, nearStars } from '../Hero/heroStarsData'
import styles from './GlobalStarfield.module.css'

/* Global starfield: drift + twinkle only. No cursor (cursor parallax is hero-only). Hidden when hero is in view to avoid double stars. */

export default function GlobalStarfield() {
  const [heroInView, setHeroInView] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (location.pathname !== '/') {
      setHeroInView(false)
      return
    }
    const hero = document.querySelector('section[aria-label="Hero"]')
    if (!hero) {
      setHeroInView(false)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => setHeroInView(e.isIntersecting),
      { threshold: 0.01, rootMargin: '0px' }
    )
    io.observe(hero)
    return () => io.disconnect()
  }, [location.pathname])

  const renderStar = (star) => (
    <span
      key={star.id}
      className={styles.star}
      style={{
        left: `${star.left}%`,
        top: `${star.top}%`,
        width: star.size,
        height: star.size,
        minWidth: star.size,
        minHeight: star.size,
        '--base-opacity': star.opacity,
        '--base-scale': 0.95 + (star.opacity * 0.2),
        '--dur': `${star.duration}s`,
        '--delay': `${star.delay}s`,
        '--twinkle-dur': `${star.twinkleDuration}s`,
        '--twinkle-delay': `${star.twinkleDelay}s`,
        '--d1x': `${star.drift1x}px`,
        '--d1y': `${star.drift1y}px`,
        '--d2x': `${star.drift2x}px`,
        '--d2y': `${star.drift2y}px`,
        '--d3x': `${star.drift3x}px`,
        '--d3y': `${star.drift3y}px`,
      }}
      aria-hidden
    />
  )

  return (
    <div className={styles.wrap} style={{ opacity: heroInView ? 0 : 1 }} aria-hidden>
      <div className={`${styles.layer} ${styles.layerFar}`}>
        {farStars.map((s) => renderStar(s))}
      </div>
      <div className={`${styles.layer} ${styles.layerMid}`}>
        {midStars.map((s) => renderStar(s))}
      </div>
      <div className={`${styles.layer} ${styles.layerNear}`}>
        {nearStars.map((s) => renderStar(s))}
      </div>
    </div>
  )
}
