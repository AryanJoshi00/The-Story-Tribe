import { Link } from 'react-router-dom'
import styles from './FoundersStory.module.css'

export default function FoundersStory() {
  return (
    <section className={styles.section} aria-labelledby="founder-heading">
      <div className={styles.container}>
        <div className={styles.contentBlock}>
          <p className={styles.label}>OUR JOURNEY</p>
          <h2 id="founder-heading" className={styles.heading}>
            Founder's Story
          </h2>
          <p className={styles.text}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>
          <p className={styles.text}>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
          <Link to="/about" className={styles.cta}>
            Read Our Story
          </Link>
        </div>
        <div className={styles.imageBlock}>
          <img
            src="/images/founder.jpg"
            alt="Founder"
            className={styles.founderImage}
            loading="lazy"
            width={480}
            height={640}
          />
        </div>
      </div>
    </section>
  )
}
