import ScrollReveal from '../components/ScrollReveal'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <main className={styles.main}>
      <section className={styles.section} aria-labelledby="contact-heading">
        <div className={styles.grid}>
          <div className={styles.left}>
            <ScrollReveal>
              <h1 id="contact-heading" className={styles.heading}>
                Let's Work Together
              </h1>
            </ScrollReveal>
            <ScrollReveal>
              <p className={styles.subheading}>
                Stories deserve the right platform. Reach out to collaborate,
                create, or build something meaningful.
              </p>
            </ScrollReveal>
          </div>
          <div className={styles.right}>
            <ScrollReveal>
              <ul className={styles.contactList}>
                <li>
                  <a href="mailto:yogeshkamath2013@gmail.com" className={styles.link}>
                    yogeshkamath2013@gmail.com
                  </a>
                </li>
                <li>
                  <a href="mailto:thestorytribeyk@gmail.com" className={styles.link}>
                    thestorytribeyk@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:+919970040775" className={styles.link}>
                    +91 9970040775
                  </a>
                </li>
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  )
}
