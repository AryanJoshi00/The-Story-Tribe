import styles from './About.module.css'

export default function About() {
  return (
    <main className={styles.page}>
      <section className={styles.section} aria-labelledby="about-heading">
        <h1 id="about-heading" className={styles.heading}>
          Meet the Storyteller
        </h1>
        <div className={styles.container}>
          <div className={styles.imageBlock}>
            <img
              src="/images/founder.webp"
              alt="Yogesh Kamath holding a bouquet"
              className={styles.founderImage}
              loading="eager"
              width={600}
              height={800}
            />
            <div className={styles.caption}>
              <span className={styles.captionName}>Yogesh Kamath</span>
              <span className={styles.captionRole}>Co-founder, The Story Tribe</span>
            </div>
          </div>
          <div className={styles.contentBlock}>
              <p className={styles.text}>
  After 5 years of dwelling upon the thought, waiting for the perfect moment, I finally took the leap. I left a full-time teaching role to actually focus more on teaching. I finally began building something I had been carrying quietly for a long time, The Story Tribe. The moment I stopped waiting for the "right time" and simply started, doors didn't just open, they revealed themselves. And what followed, surprised me.
</p>

<p className={styles.text}>
  What began with the announcement of one small workshop, today, has taken me to places I never planned for. Meeting the most interesting, passionate and wonderful storytellers, in a few of the most renowned institutions, across a long list of workshops and events, we continue to grow The Tribe, every step of the way.
</p>

<p className={styles.text}>
  Yet the one moment that sparked a realisation was when someone asked for my autograph! It wasn't about fame but the moment it dawned upon me: Movement Creates Momentum. It stripped away the illusion that I had to do this alone. And as Majrooh sahab said, "Main akela hi chala tha jaanib-e-manzil magar, log saath aate gaye aur kaarvaan banta gaya."
</p>

<p className={styles.text}>
  It taught me to start before I was ready. To do what I love, so I could love what I do. We celebrate simply because we had the courage to start.
</p>

<p className={styles.text}>
  I continue to feel grateful, not just for the milestones, but for the courage to start, and for the many people who chose to walk alongside. And if you too believe in the power of stories and the art of storytelling then, <span style={{ fontWeight: 900, fontStyle: "italic", }}>Welcome to the Tribe.</span> 
</p>

          </div>
        </div>
      </section>
    </main>
  )
}
