import { Link } from 'react-router-dom'
import { upcomingWorkshop, workshops } from '../data/workshops'
import styles from './WorkshopsPage.module.css'

export default function WorkshopsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Workshops</h1>
        <p className={styles.subheading}>
          Learning in small groups: focused sessions on storytelling, communication, and craft.
          Browse upcoming and past workshops below.
        </p>
      </header>

      <section className={styles.upcomingSection} aria-labelledby="upcoming-heading">
        <h2 id="upcoming-heading" className={styles.sectionTitle}>
          Upcoming
        </h2>
        <article className={styles.upcomingCard}>
          <h3 className={styles.cardTitle}>{upcomingWorkshop.title}</h3>
          <p className={styles.cardDescription}>{upcomingWorkshop.description}</p>
          <Link
            to={upcomingWorkshop.registerUrl}
            className={styles.cta}
          >
            {upcomingWorkshop.registerLabel}
          </Link>
        </article>
      </section>

      <section className={styles.listSection} aria-labelledby="all-workshops-heading">
        <h2 id="all-workshops-heading" className={styles.sectionTitle}>
          All Workshops
        </h2>
        <div className={styles.grid}>
          {workshops.map((workshop) => (
            <article key={workshop.id} className={styles.card}>
              <h3 className={styles.cardTitle}>{workshop.title}</h3>
              <p className={styles.cardDescription}>{workshop.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
