import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Hero.module.css'
import { farStars, midStars, nearStars } from './heroStarsData'

/* Logo entrance only on full page load */
let hasLogoAnimated = false

/* Parallax: harder depth on scroll — foreground moves much more, background less. Hero-only, eased. */
const HERO_PARALLAX_FAR = 55
const HERO_PARALLAX_MID = 115
const HERO_PARALLAX_NEAR = 200
const LOGO_PARALLAX_UP = 12

/* Cursor parallax: far subtle, mid moderate, near strongest. Increased strength for more alive feel. Clamped; desktop only. */
const CURSOR_FAR = 8
const CURSOR_MID = 20
const CURSOR_NEAR = 40
const CURSOR_LERP = 0.08
const CURSOR_CLAMP = 1

/* Smooth curve so idle → scroll transition feels fluid (no snap) */
function easeParallax(t) {
  return t * t * (3 - 2 * t)
}

const MOBILE_BREAKPOINT = 768

export default function Hero() {
  const heroRef = useRef(null)
  const farRef = useRef(null)
  const midRef = useRef(null)
  const nearRef = useRef(null)
  const logoRef = useRef(null)
  const rafRef = useRef(null)
  const cursorTargetRef = useRef({ x: 0, y: 0 })
  const cursorSmoothedRef = useRef({ x: 0, y: 0 })

  const [logoAnimate, setLogoAnimate] = useState(!hasLogoAnimated)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches
  )

  const handleLogoAnimationEnd = () => {
    hasLogoAnimated = true
    setLogoAnimate(false)
  }

  /* Mobile: sync isMobile with media query */
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`)
    const handleChange = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', handleChange)
    return () => mq.removeEventListener('change', handleChange)
  }, [])

  /* Scroll + cursor parallax; GPU transforms only. Cursor parallax desktop-only; mobile: scroll off, cursor off. */
  useEffect(() => {
    const clearParallax = () => {
      if (farRef.current) farRef.current.style.transform = ''
      if (midRef.current) midRef.current.style.transform = ''
      if (nearRef.current) nearRef.current.style.transform = ''
      if (logoRef.current) logoRef.current.style.transform = ''
    }

    const tick = () => {
      if (isMobile) {
        clearParallax()
        rafRef.current = null
        return
      }

      const hero = heroRef.current
      const heroRect = hero ? hero.getBoundingClientRect() : null
      const scrollY = window.scrollY
      const heroHeight = heroRect ? heroRect.height : window.innerHeight
      const rawProgress = Math.min(1, scrollY / heroHeight)
      const progress = easeParallax(rawProgress)

      /* Cursor influence only while hero is in view; stop as soon as user scrolls past */
      const heroInView = heroRect && heroRect.bottom > 0 && heroRect.top < window.innerHeight
      if (!heroInView) {
        cursorTargetRef.current.x = 0
        cursorTargetRef.current.y = 0
      }

      const farY = progress * HERO_PARALLAX_FAR
      const midY = progress * HERO_PARALLAX_MID
      const nearY = progress * HERO_PARALLAX_NEAR
      const logoY = progress <= 1 ? -progress * LOGO_PARALLAX_UP : -LOGO_PARALLAX_UP

      /* Cursor parallax: smoothed, clamped; only applied when heroInView */
      const target = cursorTargetRef.current
      const cur = cursorSmoothedRef.current
      cur.x += (target.x - cur.x) * CURSOR_LERP
      cur.y += (target.y - cur.y) * CURSOR_LERP
      const cx = heroInView ? Math.max(-CURSOR_CLAMP, Math.min(CURSOR_CLAMP, cur.x)) : 0
      const cy = heroInView ? Math.max(-CURSOR_CLAMP, Math.min(CURSOR_CLAMP, cur.y)) : 0

      const farX = cx * CURSOR_FAR
      const farYc = cy * CURSOR_FAR
      const midX = cx * CURSOR_MID
      const midYc = cy * CURSOR_MID
      const nearX = cx * CURSOR_NEAR
      const nearYc = cy * CURSOR_NEAR

      if (farRef.current) {
        farRef.current.style.transform = `translate3d(${farX}px, ${farY + farYc}px, 0)`
      }
      if (midRef.current) {
        midRef.current.style.transform = `translate3d(${midX}px, ${midY + midYc}px, 0)`
      }
      if (nearRef.current) {
        nearRef.current.style.transform = `translate3d(${nearX}px, ${nearY + nearYc}px, 0)`
      }
      if (logoRef.current) {
        logoRef.current.style.transform = `translate(-50%, calc(-50% + ${logoY}px))`
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      if (rafRef.current == null && !isMobile) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    const onMouseMove = (e) => {
      if (isMobile) return
      const hero = heroRef.current
      if (!hero) return
      const rect = hero.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const halfW = Math.max(rect.width / 2, 1)
      const halfH = Math.max(rect.height / 2, 1)
      cursorTargetRef.current.x = (e.clientX - centerX) / halfW
      cursorTargetRef.current.y = (e.clientY - centerY) / halfH
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    const onMouseLeave = () => {
      cursorTargetRef.current.x = 0
      cursorTargetRef.current.y = 0
    }

    if (isMobile) {
      clearParallax()
    } else {
      window.addEventListener('scroll', onScroll, { passive: true })
      const hero = heroRef.current
      if (hero) {
        hero.addEventListener('mousemove', onMouseMove, { passive: true })
        hero.addEventListener('mouseleave', onMouseLeave)
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      const hero = heroRef.current
      if (hero) {
        hero.removeEventListener('mousemove', onMouseMove)
        hero.removeEventListener('mouseleave', onMouseLeave)
      }
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [isMobile])

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Hero">
      <div className={styles.heroBg}>
        <img
          src="/images/hero-background.webp"
          alt=""
          className={styles.heroImage}
          loading="eager"
          fetchPriority="high"
        />
        <div className={styles.heroOverlay} aria-hidden />
      </div>

      {/* Layer 1 — Far: very slow, almost static */}
      <div ref={farRef} className={`${styles.starsLayer} ${styles.starsFar}`}>
        {farStars.map(({ id, left, top, size, opacity, delay, duration, twinkleDelay, twinkleDuration, drift1x, drift1y, drift2x, drift2y, drift3x, drift3y, drift4x, drift4y }) => (
          <span
            key={id}
            className={styles.star}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              minWidth: size,
              minHeight: size,
              '--base-opacity': opacity,
              '--float-delay': `${delay}s`,
              '--float-duration': `${duration}s`,
              '--twinkle-delay': `${twinkleDelay}s`,
              '--twinkle-duration': `${twinkleDuration}s`,
              '--drift1x': `${drift1x}px`,
              '--drift1y': `${drift1y}px`,
              '--drift2x': `${drift2x}px`,
              '--drift2y': `${drift2y}px`,
              '--drift3x': `${drift3x}px`,
              '--drift3y': `${drift3y}px`,
              '--drift4x': `${drift4x}px`,
              '--drift4y': `${drift4y}px`,
            }}
            aria-hidden
          />
        ))}
      </div>

      {/* Layer 2 — Mid: subtle float + light parallax */}
      <div ref={midRef} className={`${styles.starsLayer} ${styles.starsMid}`}>
        {midStars.map(({ id, left, top, size, opacity, delay, duration, twinkleDelay, twinkleDuration, drift1x, drift1y, drift2x, drift2y, drift3x, drift3y, drift4x, drift4y }) => (
          <span
            key={id}
            className={styles.star}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              minWidth: size,
              minHeight: size,
              '--base-opacity': opacity,
              '--float-delay': `${delay}s`,
              '--float-duration': `${duration}s`,
              '--twinkle-delay': `${twinkleDelay}s`,
              '--twinkle-duration': `${twinkleDuration}s`,
              '--drift1x': `${drift1x}px`,
              '--drift1y': `${drift1y}px`,
              '--drift2x': `${drift2x}px`,
              '--drift2y': `${drift2y}px`,
              '--drift3x': `${drift3x}px`,
              '--drift3y': `${drift3y}px`,
              '--drift4x': `${drift4x}px`,
              '--drift4y': `${drift4y}px`,
            }}
            aria-hidden
          />
        ))}
      </div>

      {/* Layer 3 — Foreground: slightly faster */}
      <div ref={nearRef} className={`${styles.starsLayer} ${styles.starsNear}`}>
        {nearStars.map(({ id, left, top, size, opacity, delay, duration, twinkleDelay, twinkleDuration, drift1x, drift1y, drift2x, drift2y, drift3x, drift3y, drift4x, drift4y }) => (
          <span
            key={id}
            className={styles.star}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              minWidth: size,
              minHeight: size,
              '--base-opacity': opacity,
              '--float-delay': `${delay}s`,
              '--float-duration': `${duration}s`,
              '--twinkle-delay': `${twinkleDelay}s`,
              '--twinkle-duration': `${twinkleDuration}s`,
              '--drift1x': `${drift1x}px`,
              '--drift1y': `${drift1y}px`,
              '--drift2x': `${drift2x}px`,
              '--drift2y': `${drift2y}px`,
              '--drift3x': `${drift3x}px`,
              '--drift3y': `${drift3y}px`,
              '--drift4x': `${drift4x}px`,
              '--drift4y': `${drift4y}px`,
            }}
            aria-hidden
          />
        ))}
      </div>

      {/* Logo: first in DOM so mobile stack shows it on top; desktop positions it absolute (right) */}
      <div ref={logoRef} className={styles.logoWrap}>
        <img
          src="/images/logo.webp"
          alt="The Story Tribe"
          className={`${styles.logoImg} ${logoAnimate ? styles.animate : ''}`}
          onAnimationEnd={handleLogoAnimationEnd}
        />
      </div>

      {/* Content layer: headline + description + CTA (left-aligned) */}
      <div className={styles.content}>
        {/* Hero title: forced two-line structure — each span is block-level to prevent wrapping collapse */}
        <h1 className={styles.title}>
          <span className={styles.titleLine}>If you want to make waves,</span>
          <span className={styles.titleLine}>tell a <span
  style={{
    fontStyle: "italic",
    textDecoration: "underline",
    textUnderlineOffset: "6px",
    textDecorationThickness: "2px"
  }}
>
  story
</span>.
</span>
        </h1>
        <p className={styles.subtitle}>
          Celebrate and explore the extraordinary power of storytelling across disciplines and genres.
        </p>
        <Link to="/workshops" className={styles.cta}>
          Explore The Story Tribe
        </Link>
      </div>
    </section>
  )
}
