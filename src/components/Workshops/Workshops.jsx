import { useRef, useEffect, useState, useCallback } from 'react'
import styles from './Workshops.module.css'

const workshops = [
  {
    id: 1,
    title: 'Lorem Ipsum Workshop One',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
  {
    id: 2,
    title: 'Lorem Ipsum Workshop Two',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
  {
    id: 3,
    title: 'Lorem Ipsum Workshop Three',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
  {
    id: 4,
    title: 'Lorem Ipsum Workshop Four',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
  {
    id: 5,
    title: 'Lorem Ipsum Workshop Five',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
]

function WorkshopCard({ title, description, position, isActive, index }) {
  const getCardStyle = () => {
    if (position === 'center') {
      return {
        left: '50%',
        transform: 'translateX(-50%) scale(1.1)',
        opacity: 1,
        zIndex: 10,
      }
    } else if (position === 'left') {
      return {
        left: '50%',
        transform: 'translateX(calc(-50% - 408px)) scale(0.9)',
        opacity: 0.65,
        zIndex: 1,
      }
    } else if (position === 'right') {
      return {
        left: '50%',
        transform: 'translateX(calc(-50% + 408px)) scale(0.9)',
        opacity: 0.65,
        zIndex: 1,
      }
    } else if (position === 'exiting-left') {
      return {
        left: '50%',
        transform: 'translateX(calc(-50% - 816px)) scale(0.9)',
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }
    } else {
      return {
        left: '50%',
        transform: 'translateX(calc(-50% + 816px)) scale(0.9)',
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }
    }
  }

  const style = getCardStyle()
  const positionClass = {
    center: styles.cardCenter,
    left: styles.cardLeft,
    right: styles.cardRight,
    'exiting-left': styles.cardExitingLeft,
    'hidden-right': styles.cardHiddenRight,
  }[position]

  return (
    <article 
      className={`${styles.card} ${positionClass} ${isActive ? styles.active : styles.inactive}`}
      style={style}
    >
      <div className={styles.imageContainer}>
        <div className={styles.imagePlaceholder} />
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{description}</p>
    </article>
  )
}

export default function Workshops() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const autoScrollIntervalRef = useRef(null)
  const resumeTimeoutRef = useRef(null)
  const containerRef = useRef(null)

  const getCardPosition = useCallback((index) => {
    const total = workshops.length
    const prevIndex = (activeIndex - 1 + total) % total
    const nextIndex = (activeIndex + 1) % total
    const exitingIndex = (activeIndex - 2 + total) % total

    if (index === activeIndex) return 'center'
    if (index === prevIndex) return 'left'
    if (index === nextIndex) return 'right'
    if (index === exitingIndex) return 'exiting-left'
    return 'hidden-right'
  }, [activeIndex])

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % workshops.length)
  }, [])

  const handleUserInteraction = useCallback(() => {
    setIsPaused(true)
    
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current)
    }
    
    resumeTimeoutRef.current = setTimeout(() => {
      setIsPaused(false)
      resumeTimeoutRef.current = null
    }, 5000)
  }, [])

  const startAutoScroll = useCallback(() => {
    if (autoScrollIntervalRef.current) return

    autoScrollIntervalRef.current = setInterval(() => {
      if (!isPaused) {
        goToNext()
      }
    }, 3000)
  }, [isPaused, goToNext])

  const stopAutoScroll = useCallback(() => {
    if (autoScrollIntervalRef.current) {
      clearInterval(autoScrollIntervalRef.current)
      autoScrollIntervalRef.current = null
    }
  }, [])

  useEffect(() => {
    startAutoScroll()
    return () => {
      stopAutoScroll()
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current)
      }
    }
  }, [startAutoScroll, stopAutoScroll])

  useEffect(() => {
    if (isPaused) {
      stopAutoScroll()
    } else {
      startAutoScroll()
    }
  }, [isPaused, startAutoScroll, stopAutoScroll])

  const handleNextClick = () => {
    goToNext()
    handleUserInteraction()
  }

  const handleDotClick = (index) => {
    setActiveIndex(index)
    handleUserInteraction()
  }

  return (
    <section className={styles.section} aria-labelledby="workshops-heading" ref={containerRef}>
      <h2 id="workshops-heading" className={styles.heading}>
        Workshops
      </h2>
      <div className={styles.carouselWrapper}>
        <button
          className={`${styles.arrowButton} ${styles.arrowLeft}`}
          onClick={() => {
            // allow manual backward navigation only
            setActiveIndex((prev) => (prev - 1 + workshops.length) % workshops.length)
            handleUserInteraction()
          }}
          aria-label="Previous workshop"
          onMouseEnter={handleUserInteraction}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div className={styles.carousel}>
          {workshops.map((workshop, index) => {
            const position = getCardPosition(index)
            return (
              <WorkshopCard
                key={workshop.id}
                title={workshop.title}
                description={workshop.description}
                position={position}
                isActive={index === activeIndex}
                index={index}
              />
            )
          })}
        </div>
        <button
          className={`${styles.arrowButton} ${styles.arrowRight}`}
          onClick={handleNextClick}
          aria-label="Next workshop"
          onMouseEnter={handleUserInteraction}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
        <div className={styles.dots}>
          {workshops.map((_, index) => {
            const total = workshops.length
            const prevIndex = (activeIndex - 1 + total) % total
            const nextIndex = (activeIndex + 1) % total
            const isActive = index === activeIndex
            const isNeighbor = index === prevIndex || index === nextIndex

            return (
              <button
                key={index}
                className={`${styles.dot} ${isActive ? styles.dotActive : isNeighbor ? styles.dotNeighbor : styles.dotInactive}`}
                onClick={() => handleDotClick(index)}
                aria-label={`Go to workshop ${index + 1}`}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
