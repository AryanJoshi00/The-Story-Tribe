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

/* Smooth curve so idle → scroll transition feels fluid (no snap) */
function easeParallax(t) {
  return t * t * (3 - 2 * t)
}

export default function Hero() {
  const heroRef = useRef(null)
  const farRef = useRef(null)
  const midRef = useRef(null)
  const nearRef = useRef(null)
  const logoRef = useRef(null)
  const rafRef = useRef(null)

  const [logoAnimate, setLogoAnimate] = useState(!hasLogoAnimated)

  const handleLogoAnimationEnd = () => {
    hasLogoAnimated = true
    setLogoAnimate(false)
  }

  /* Parallax only while hero is in view; clamped to hero height; GPU transform only */
  useEffect(() => {
    const tick = () => {
      const scrollY = window.scrollY
      const heroHeight = heroRef.current
        ? heroRef.current.getBoundingClientRect().height
        : window.innerHeight
      const rawProgress = Math.min(1, scrollY / heroHeight)
      const progress = easeParallax(rawProgress)

      const farY = progress * HERO_PARALLAX_FAR
      const midY = progress * HERO_PARALLAX_MID
      const nearY = progress * HERO_PARALLAX_NEAR
      const logoY = progress <= 1 ? -progress * LOGO_PARALLAX_UP : -LOGO_PARALLAX_UP

      if (farRef.current) {
        farRef.current.style.transform = `translate3d(0, ${farY}px, 0)`
      }
      if (midRef.current) {
        midRef.current.style.transform = `translate3d(0, ${midY}px, 0)`
      }
      if (nearRef.current) {
        nearRef.current.style.transform = `translate3d(0, ${nearY}px, 0)`
      }
      if (logoRef.current) {
        logoRef.current.style.transform = `translate(-50%, calc(-50% + ${logoY}px))`
      }
      rafRef.current = null
    }

    const onScroll = () => {
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    tick()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Hero">
      <div className={styles.heroBg}>
        <img
          src="/images/HeroBackground.jpeg"
          alt=""
          className={styles.heroImage}
          loading="eager"
          fetchPriority="high"
        />
        <div className={styles.heroOverlay} aria-hidden />
      </div>

      {/* Layer 1 — Far: very slow, almost static */}
      <div ref={farRef} className={`${styles.starsLayer} ${styles.starsFar}`}>
        {farStars.map(({ id, left, top, size, opacity, delay, duration }) => (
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
              opacity,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
            aria-hidden
          />
        ))}
      </div>

      {/* Layer 2 — Mid: subtle float + light parallax */}
      <div ref={midRef} className={`${styles.starsLayer} ${styles.starsMid}`}>
        {midStars.map(({ id, left, top, size, opacity, delay, duration }) => (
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
              opacity,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
            aria-hidden
          />
        ))}
      </div>

      {/* Layer 3 — Foreground: slightly faster */}
      <div ref={nearRef} className={`${styles.starsLayer} ${styles.starsNear}`}>
        {nearStars.map(({ id, left, top, size, opacity, delay, duration }) => (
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
              opacity,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
            aria-hidden
          />
        ))}
      </div>

      {/* Content layer: headline + description + CTA (left-aligned) */}
      <div className={styles.content}>
        <h1 className={styles.title}>
          Lorem Ipsum Dolor Sit Amet
        </h1>
        <p className={styles.subtitle}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <Link to="/courses" className={styles.cta}>
          Explore The Story Tribe
        </Link>
      </div>

      {/* Overlay layer: logo — absolutely positioned, independent of text layout */}
      <div ref={logoRef} className={styles.logoWrap}>
        <img
          src="/images/logo.png"
          alt="The Story Tribe"
          className={`${styles.logoImg} ${logoAnimate ? styles.animate : ''}`}
          onAnimationEnd={handleLogoAnimationEnd}
        />
      </div>
    </section>
  )
}
