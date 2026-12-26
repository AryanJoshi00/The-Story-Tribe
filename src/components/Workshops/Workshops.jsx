import { useRef, useEffect, useState, useCallback, useMemo, useLayoutEffect } from 'react'
import styles from './Workshops.module.css'
import { workshops as allWorkshops } from '../../data/workshops'

const CARD_OFFSET_PX = 408
const TRANSITION_MS = 400
const EASING = 'cubic-bezier(0.4, 0, 0.2, 1)'
const SWIPE_THRESHOLD_PX = 60

const featuredWorkshops = allWorkshops.filter(w => w.featured === true)

function WorkshopCard({ title, description, image, position }) {
  return (
    <article
      className={`${styles.card} ${styles[position]}`}
      aria-hidden={position !== 'center' && position !== 'moving-to-center'}
    >
      <div className={styles.imageContainer}>
        <img src={image} alt={title} className={styles.cardImage} loading="lazy" />
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{description}</p>
    </article>
  )
}

export default function Workshops() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [transitionPhase, setTransitionPhase] = useState(null)
  const prevActiveIndexRef = useRef(0)
  const touchStartX = useRef(0)
  const carouselRef = useRef(null)

  const workshops = useMemo(() => featuredWorkshops, [])

  const getCardPosition = useCallback(
    (index) => {
      const total = workshops.length
      const prevIndex = (activeIndex - 1 + total) % total
      const nextIndex = (activeIndex + 1) % total

      if (direction === null) {
        if (index === activeIndex) return 'center'
        if (index === prevIndex) return 'left'
        if (index === nextIndex) return 'right'
        const diff = (index - activeIndex + total) % total
        return diff <= total / 2 ? 'hidden-left' : 'hidden-right'
      }

      const oldCenter = prevActiveIndexRef.current
      const oldRight = (prevActiveIndexRef.current + 1) % total
      const oldLeft = (prevActiveIndexRef.current - 1 + total) % total
      const enteringFromRightIndex = (activeIndex + 1) % total
      const enteringFromLeftIndex = (activeIndex - 1 + total) % total

      if (direction === 'right') {
        if (index === oldLeft) return 'exiting-left'
        if (index === oldCenter) return 'moving-to-left'
        if (index === oldRight) return 'moving-to-center'
        if (index === enteringFromRightIndex) {
          return transitionPhase === 'from' ? 'entering-from-right-initial' : 'entering-from-right'
        }
        const diff = (index - activeIndex + total) % total
        return diff <= total / 2 ? 'hidden-left' : 'hidden-right'
      }

      if (direction === 'left') {
        if (index === oldRight) return 'exiting-right'
        if (index === oldCenter) return 'moving-to-right'
        if (index === oldLeft) return 'moving-to-center'
        if (index === enteringFromLeftIndex) {
          return transitionPhase === 'from' ? 'entering-from-left-initial' : 'entering-from-left'
        }
        const diff = (index - activeIndex + total) % total
        return diff <= total / 2 ? 'hidden-left' : 'hidden-right'
      }

      return 'hidden-left'
    },
    [activeIndex, direction, transitionPhase, workshops]
  )

  const goToNext = useCallback(() => {
    if (isAnimating || workshops.length === 0) return
    const total = workshops.length
    setIsAnimating(true)
    setDirection('right')
    setTransitionPhase('from')
    setActiveIndex((prev) => {
      prevActiveIndexRef.current = prev
      return (prev + 1) % total
    })
  }, [isAnimating, workshops.length])

  const goToPrev = useCallback(() => {
    if (isAnimating || workshops.length === 0) return
    const total = workshops.length
    setIsAnimating(true)
    setDirection('left')
    setTransitionPhase('from')
    setActiveIndex((prev) => {
      prevActiveIndexRef.current = prev
      return (prev - 1 + total) % total
    })
  }, [isAnimating, workshops.length])

  useLayoutEffect(() => {
    if (direction === null || transitionPhase !== 'from') return
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setTransitionPhase('to'))
    })
    return () => cancelAnimationFrame(id)
  }, [direction, transitionPhase])

  useEffect(() => {
    if (transitionPhase !== 'to') return
    const t = setTimeout(() => {
      setDirection(null)
      setTransitionPhase(null)
      setIsAnimating(false)
    }, TRANSITION_MS)
    return () => clearTimeout(t)
  }, [transitionPhase])

  const handleDotClick = useCallback(
    (index) => {
      if (isAnimating || index === activeIndex) return
      const total = workshops.length
      const prevIdx = (activeIndex - 1 + total) % total
      const nextIdx = (activeIndex + 1) % total
      if (index === prevIdx) {
        goToPrev()
      } else if (index === nextIdx) {
        goToNext()
      } else {
        prevActiveIndexRef.current = activeIndex
        setActiveIndex(index)
      }
    },
    [isAnimating, activeIndex, workshops.length, goToNext, goToPrev]
  )

  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX
  }, [])

  const handleTouchEnd = useCallback(
    (e) => {
      if (isAnimating) return
      const endX = e.changedTouches[0].clientX
      const deltaX = touchStartX.current - endX
      if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
        if (deltaX > 0) goToNext()
        else goToPrev()
      }
    },
    [isAnimating, goToNext, goToPrev]
  )

  const total = workshops.length
  const prevIndex = (activeIndex - 1 + total) % total
  const nextIndex = (activeIndex + 1) % total
  const canGoPrev = !isAnimating && total > 0
  const canGoNext = !isAnimating && total > 0

  return (
    <section className={styles.section} aria-labelledby="workshops-heading">
      <h2 id="workshops-heading" className={styles.heading}>
        Workshops
      </h2>
      <div className={styles.carouselWrapper}>
        <button
          type="button"
          className={styles.arrowButton + ' ' + styles.arrowLeft}
          onClick={goToPrev}
          disabled={!canGoPrev}
          aria-label="Previous workshop"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div
          ref={carouselRef}
          className={styles.carousel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {workshops.map((workshop, index) => (
            <WorkshopCard
              key={workshop.id}
              title={workshop.title}
              description={workshop.description}
              image={workshop.image}
              position={getCardPosition(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.arrowButton + ' ' + styles.arrowRight}
          onClick={goToNext}
          disabled={!canGoNext}
          aria-label="Next workshop"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
        <div className={styles.dots}>
          {workshops.map((_, index) => {
            const isActive = index === activeIndex
            const isNeighbor = index === prevIndex || index === nextIndex
            return (
              <button
                key={index}
                type="button"
                className={`${styles.dot} ${isActive ? styles.dotActive : isNeighbor ? styles.dotNeighbor : styles.dotInactive}`}
                onClick={() => handleDotClick(index)}
                disabled={isAnimating}
                aria-label={`Go to workshop ${index + 1}`}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
