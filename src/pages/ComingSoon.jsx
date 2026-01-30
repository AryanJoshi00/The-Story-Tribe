import { Link } from 'react-router-dom'
import styles from './ComingSoon.module.css'

export default function ComingSoon() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Coming Soon</h1>
      <p className={styles.subtitle}>
        We're working on something great. Check back soon.
      </p>
      <Link to="/" className={styles.link}>
        ← Back to Home
      </Link>
    </main>
  )
}
