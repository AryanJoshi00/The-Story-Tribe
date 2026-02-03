import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import styles from './Book3DCard.module.css'

export default function Book3DCard({ book, isOpen, onOpen, onClose }) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      const timer = setTimeout(() => setIsAnimating(false), 500)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  const renderContent = () => {
    return book.firstPageContent.split('\n\n').map((paragraph, idx) => {
      if (paragraph.includes('**')) {
        const parts = paragraph.split('**')
        return (
          <p key={idx} className={styles.paragraph}>
            <strong>{parts[1]}</strong> {parts[2]}
          </p>
        )
      }
      return <p key={idx} className={styles.paragraph}>{paragraph}</p>
    })
  }

  const showOverlay = isOpen || isAnimating
  const overlayContent = showOverlay ? (
    <div
      className={`${styles.overlay} ${isOpen ? styles.overlayActive : ''}`}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={`${book.title} – first page`}
    >
      <button
        type="button"
        className={styles.closeButton}
        onClick={onClose}
        aria-label="Close book"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      <div className={styles.openBookContainer}>
        <div className={`${styles.openBook} ${isOpen ? styles.openBookActive : ''}`}>
          <div className={styles.leftPage}>
            <div className={styles.pageCover}>
              {book.buyLink && (
                <a
                  href={book.buyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.buyCta}
                >
                  Get your copy
                </a>
              )}
            </div>
          </div>
          <div className={styles.spine} />
          <div className={styles.rightPage}>
            <div className={styles.pageContent}>
              <div className={styles.contentHeader}>
                <h2>{book.title}</h2>
                {book.author && <p className={styles.author}>{book.author}</p>}
              </div>
              <div className={styles.contentBody}>
                {renderContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null

  return (
    <>
      <div
        className={styles.bookCard}
        onClick={onOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      >
      <div className={styles.bookContainer}>
        <div className={styles.book}>
          <div className={styles.bookCover}>
            <img
              src={book.coverImage}
              alt={book.title}
              className={styles.coverImage}
            />
            <div className={styles.bookSpine} />
            <div className={styles.bookShadow} />
          </div>
        </div>
      </div>
      <div className={styles.bookInfo}>
        <h3 className={styles.bookTitle}>{book.title}</h3>
        {book.author && <p className={styles.bookAuthor}>{book.author}</p>}
      </div>
    </div>
    {showOverlay && createPortal(overlayContent, document.body)}
    </>
  )
}
