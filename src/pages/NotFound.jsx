import { Link } from 'react-router-dom'
import styles from './ComingSoon.module.css'

export default function NotFound() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.subtitle}>
        This page doesn't exist, or it has moved.
      </p>
      <Link to="/" className={styles.link}>
        ← Back to Home
      </Link>
    </main>
  )
}
