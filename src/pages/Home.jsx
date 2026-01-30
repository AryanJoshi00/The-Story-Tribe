import Hero from '../components/Hero'
import ScrollReveal from '../components/ScrollReveal'
import FoundersStory from '../components/FoundersStory'
import Workshops from '../components/Workshops'
import ExpertiseGrid from '../components/ExpertiseGrid'

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mainContent">
        <ScrollReveal>
          <FoundersStory />
        </ScrollReveal>
        <ScrollReveal>
          <Workshops />
        </ScrollReveal>
        <ScrollReveal>
          <ExpertiseGrid />
        </ScrollReveal>
      </div>
    </>
  )
}
