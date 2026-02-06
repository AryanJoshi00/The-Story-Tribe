import { useState } from 'react'
import { upcomingWorkshop, workshops } from '../data/workshops'
import WorkshopRegisterModal from '../components/WorkshopRegisterModal'
import styles from './WorkshopsPage.module.css'

export default function WorkshopsPage() {
  const [registerOpen, setRegisterOpen] = useState(false)
  const [registerWorkshopTitle, setRegisterWorkshopTitle] = useState(null)

  const openRegister = (title) => {
    setRegisterWorkshopTitle(title)
    setRegisterOpen(true)
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Workshops</h1>
        <p className={styles.subheading}>
          Join us to explore the power of storytelling in business, in life… and in being human.
        </p>
      </header>

      <section className={styles.upcomingSection} aria-labelledby="upcoming-heading">
        <h2 id="upcoming-heading" className={styles.sectionTitle}>
          Upcoming
        </h2>
        <article className={styles.upcomingCard}>
          <h3 className={styles.cardTitle}>{upcomingWorkshop.title}</h3>
          <p className={styles.cardDescription}>{upcomingWorkshop.description}</p>
          <button
            type="button"
            className={styles.cta}
            onClick={() => openRegister(upcomingWorkshop.title)}
          >
            {upcomingWorkshop.registerLabel}
          </button>
        </article>
      </section>

      <section className={styles.listSection} aria-labelledby="all-workshops-heading">
        <h2 id="all-workshops-heading" className={styles.sectionTitle}>
          All Workshops
        </h2>
        <div className={styles.grid}>
          {workshops.map((workshop) => (
            <article key={workshop.id} className={styles.card}>
              {workshop.image && (
                <div className={styles.imageContainer}>
                  <img 
                    src={workshop.image} 
                    alt={workshop.title}
                    className={styles.cardImage}
                    loading="lazy"
                  />
                </div>
              )}
              <h3 className={styles.cardTitle}>{workshop.title}</h3>
              <p className={styles.cardSubtitle}>{workshop.description}</p>
              {workshop.fullDescription && (
                <p className={styles.cardDescription}>{workshop.fullDescription}</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <WorkshopRegisterModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
        workshopTitle={registerWorkshopTitle}
      />
    </main>
  )
}
