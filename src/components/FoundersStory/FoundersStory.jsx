import { Link } from 'react-router-dom'
import styles from './FoundersStory.module.css'

export default function FoundersStory() {
  return (
    <section className={styles.section} aria-labelledby="founder-heading">
      <div className={styles.container}>
        <div className={styles.contentBlock}>
          <p className={styles.label}>OUR JOURNEY</p>
          <h2 id="founder-heading" className={styles.heading}>
            Meet the Storyteller
          </h2>
          <p className={styles.text}>
            Hi, I’m Yogesh Kamath, founder of The Story Tribe. What began as a fascination with how stories move people slowly grew into a space where storytelling is explored as a way of thinking, creating, and connecting. Through workshops, conversations, and shared learning, The Story Tribe brings people together to experience how stories can change the way we see our work and the world around us.
          </p>
          <Link to="/about" className={styles.cta}>
            Read Our Story
          </Link>
        </div>
        <div className={styles.imageBlock}>
          <img
            src="/images/founder.jpg"
            alt="Founder"
            className={styles.founderImage}
            loading="lazy"
            width={480}
            height={640}
          />
        </div>
      </div>
    </section>
  )
}
