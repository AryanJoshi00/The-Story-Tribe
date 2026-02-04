import { useState, useEffect } from 'react'
import Book3DStatic from '../components/Book3DStatic'
import styles from './Books.module.css'

const THRILLERS_BOOK = {
  title: '30 Seconds Thrillers',
  author: 'K. Sridhar',
  coverImage: '/images/bookcover.jpg',
  previewUrl: 'https://read.amazon.in/sample/B06XYSVRBV?clientId=share',
  buyUrl: 'https://www.amazon.in/30-Seconds-Thrillers-K-Sridhar/dp/9385936948',
  description:
    "The book will be a landmark in itself because it will be the first to cover behind the scenes of every loved ad, right from the Doordarshan days to today's YouTube; right from 'Chal meri luna' to 'Airtel smartphone ads'. It will cover interviews of creative heads and directors of all generations, right from vintage to new age. Author has handpicked each ad based on their popularity among viewers and met its creators and talked to them about the entire process. He had left out the marketing jargons and advertising sham and just weaved stories using wonderful stories. The book will feature legendary ad-creators like Alyque Padamsee, Piyush Pandey, Prahlad Kakkar, R Balki, Prasoon Joshi, Prasoon Pandey, Agnello Dias, KS Chakravarty, Prakash Varma, Nitesh Tiwari, Preeti Nair, Ram Madhvani, Kailash Surendranath, Amit Sharma, Ashish Khajanji, Parshuraman, AG Krishnamurthy, Shantanu Sheorey and many more. One unique aspect about this book is the coming together of virtually the entire ad industry.",
}

export default function Books() {
  const [thrillersModalOpen, setThrillersModalOpen] = useState(false)

  useEffect(() => {
    if (thrillersModalOpen) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [thrillersModalOpen])

  return (
    <main className={styles.booksPage}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Books</h1>
        <p className={styles.subtitle}>Stories you can hold. Explore our collection.</p>
      </div>

      <section className={styles.thrillersSection} aria-labelledby="thrillers-heading">
        <h2 id="thrillers-heading" className={styles.srOnly}>
          30 Seconds Thrillers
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
