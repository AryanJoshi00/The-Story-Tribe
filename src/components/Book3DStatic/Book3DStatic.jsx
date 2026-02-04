import styles from './Book3DStatic.module.css'

export default function Book3DStatic({ title, author, coverImage, onClick }) {
  const content = (
    <div className={styles.book}>
        <div className={styles.front}>
          {coverImage ? (
            <img src={coverImage} alt={title} className={styles.coverImg} />
          ) : (
            <div className={styles.coverGradient} />
          )}
          <div className={styles.coverShine} aria-hidden="true" />
          {!coverImage && (
            <div className={styles.coverContent}>
              <h3 className={styles.coverTitle}>{title}</h3>
              {author && <p className={styles.coverAuthor}>{author}</p>}
            </div>
          )}
        </div>
        <div className={styles.spine} aria-hidden="true" />
        <div className={styles.back} aria-hidden="true" />
    </div>
  )

  if (onClick) {
    return (
      <button
        type="button"
        className={`${styles.wrap} ${styles.wrapButton}`}
        onClick={onClick}
        aria-label={`Learn more about ${title}`}
      >
        {content}
      </button>
    )
  }

  return <div className={styles.wrap}>{content}</div>
}
