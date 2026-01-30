import { Link } from 'react-router-dom'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero">
      <div className={styles.heroBg}>
        <img
          src="/images/herobanner.jpg"
          alt=""
          className={styles.heroImage}
          loading="eager"
          fetchPriority="high"
        />
        <div className={styles.heroOverlay} aria-hidden />
      </div>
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
    </section>
  )
}
