import styles from './ExpertiseGrid.module.css'

const items = [
  {
    icon: 'briefcase',
    title: 'Entrepreneur',
    text: 'Founded The Story Tribe as a storytelling-first learning community that began with a single workshop and has since grown across institutes, cafés, festivals, and creative spaces.',
  },
  {
    icon: 'educator',
    title: 'Educator',
    text: 'Designs and conducts storytelling and communication workshops for students, professionals, or simply storytelling enthusiasts.',
  },
  {
    icon: 'book',
    title: 'Content Creator',
    text: 'Creates short-form content that simplifies brands, behaviour, and communication through storytelling-led breakdowns across social platforms.',
  },
  {
    icon: 'pen',
    title: 'Author',
    text: 'Writes and speaks about storytelling as a practical tool for thinking, marketing, and communication, drawn from real workshops, experiments, and experiences.',
  },
]

const iconMap = {
  briefcase: (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  educator: (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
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
}

export default function ExpertiseGrid() {
  return (
    <section className={styles.section} aria-labelledby="expertise-heading">
      <div className={styles.container}>
        <h2 id="expertise-heading" className={styles.heading}>
          Where Stories Meet Work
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
