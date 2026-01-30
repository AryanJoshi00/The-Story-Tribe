import styles from './ExpertiseGrid.module.css'

const items = [
  {
    icon: 'briefcase',
    title: 'Entrepreneur',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    icon: 'book',
    title: 'Content Creator',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    icon: 'pen',
    title: 'Author',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    icon: 'user-board',
    title: 'Investor',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
]

const iconMap = {
  briefcase: (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  book: (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <path d="M8 7h8" />
      <path d="M8 11h8" />
    </svg>
  ),
  pen: (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
    </svg>
  ),
  'user-board': (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  ),
}

export default function ExpertiseGrid() {
  return (
    <section className={styles.section} aria-labelledby="expertise-heading">
      <div className={styles.container}>
        <h2 id="expertise-heading" className={styles.heading}>
          Expertise
        </h2>
        <div className={styles.grid}>
          {items.map((item) => (
            <article key={item.title} className={styles.card}>
              <div className={styles.iconWrap}>
                {iconMap[item.icon]}
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
