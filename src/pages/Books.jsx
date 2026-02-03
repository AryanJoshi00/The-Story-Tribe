import { useState } from 'react'
import { books } from '../data/books'
import Book3DCard from '../components/Book3DCard'
import styles from './Books.module.css'

export default function Books() {
  const [openBookId, setOpenBookId] = useState(null)

  const handleOpenBook = (bookId) => {
    setOpenBookId(bookId)
  }

  const handleCloseBook = () => {
    setOpenBookId(null)
  }

  return (
    <main className={styles.booksPage}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Books</h1>
        <p className={styles.subtitle}>Stories you can hold. Explore our collection.</p>
      </div>

      <div className={styles.booksGrid}>
        {books.map((book) => (
          <Book3DCard
            key={book.id}
            book={book}
            isOpen={openBookId === book.id}
            onOpen={() => handleOpenBook(book.id)}
            onClose={handleCloseBook}
          />
        ))}
      </div>
    </main>
  )
}
