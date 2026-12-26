import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import ScrollReveal from '../components/ScrollReveal'
import FoundersStory from '../components/FoundersStory'
import Workshops from '../components/Workshops'
import ExpertiseGrid from '../components/ExpertiseGrid'

export default function Home() {
  const { key: locationKey } = useLocation()
  return (
    <main>
      <Hero />
      <div className="mainContent" key={locationKey}>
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
    </main>
  )
}
