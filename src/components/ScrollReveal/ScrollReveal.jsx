import { useRef, useEffect, useState } from 'react'
import styles from './ScrollReveal.module.css'

export default function ScrollReveal({ children, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => {
      setReady(true)
    })
  }, [])

  useEffect(() => {
    if (!ready) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ready])

  return (
    <div
      ref={ref}
      className={`${styles.wrap} ${visible ? styles.visible : ''} ${className}`}
    >
      {children}
    </div>
  )
}
