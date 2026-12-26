import { useState } from 'react'
import Book3DStatic from '../components/Book3DStatic'
import { useDialog } from '../utils/useDialog'
import styles from './Books.module.css'

const THRILLERS_BOOK = {
  title: '30 Second Thrillers',
  author: 'K. V. Sridhar',
  coverImage: '/images/bookcover.jpg',
  previewUrl: 'https://read.amazon.in/sample/B06XYSVRBV?clientId=share',
  buyUrl: 'https://www.amazon.in/30-Seconds-Thrillers-K-Sridhar/dp/9385936948',
  description:
    "The stories behind popular Indian ads, from the Doordarshan days to YouTube, and from 'Chal Meri Luna' to Airtel's smartphone ads. K. V. Sridhar picked ads for their popularity with viewers, met the people who made them, and tells how each one came together, leaving the marketing jargon out. The ad-makers featured include Alyque Padamsee, Piyush Pandey, Prahlad Kakkar, R. Balki, Prasoon Joshi, Prasoon Pandey, Agnello Dias, KS Chakravarthy, Prakash Varma, Nitesh Tiwari, Preeti Nair, Ram Madhvani, Kailash Surendranath, Amit Sharma, Ashish Khazanchi, Parshuraman, AG Krishnamurthy and Shantanu Sheorey.",
}

export default function Books() {
  const [thrillersModalOpen, setThrillersModalOpen] = useState(false)

  const dialogRef = useDialog(thrillersModalOpen, () => setThrillersModalOpen(false))

  return (
    <main className={styles.booksPage}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Books</h1>
        <p className={styles.subtitle}>Stories you can hold. Go behind the ads you remember.</p>
      </div>

      <section className={styles.thrillersSection} aria-labelledby="thrillers-heading">
        <h2 id="thrillers-heading" className={styles.srOnly}>
          30 Second Thrillers
        </h2>
        <div className={styles.thrillersBlock}>
          <Book3DStatic
            title={THRILLERS_BOOK.title}
            author={THRILLERS_BOOK.author}
            coverImage={THRILLERS_BOOK.coverImage}
            onClick={() => setThrillersModalOpen(true)}
          />
          <div className={styles.thrillersActions}>
            <a
              href={THRILLERS_BOOK.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSecondary}
            >
              Preview
            </a>
            <a
              href={THRILLERS_BOOK.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              <span className={styles.btnPrimaryText}>Get a Copy</span>
            </a>
          </div>
        </div>
      </section>

      {thrillersModalOpen && (
        <div
          className={styles.thrillersModalOverlay}
          onClick={() => setThrillersModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="thrillers-modal-title"
        >
          <div
            ref={dialogRef}
            className={styles.thrillersModal}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.thrillersModalClose}
              onClick={() => setThrillersModalOpen(false)}
              aria-label="Close"
            >
              ×
            </button>
            <h2 id="thrillers-modal-title" className={styles.thrillersModalTitle}>
              {THRILLERS_BOOK.title}
            </h2>
            <p className={styles.thrillersModalAuthor}>{THRILLERS_BOOK.author}</p>
            <p className={styles.thrillersModalDesc}>{THRILLERS_BOOK.description}</p>
          </div>
        </div>
      )}
    </main>
  )
}
