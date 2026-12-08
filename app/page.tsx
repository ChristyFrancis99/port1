import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Projects } from '@/components/projects'
import {
  Achievements,
  Contact,
  FAQ,
  Footer,
  CurrentlyBuilding,
  Journey,
  Skills,
  TerminalSection,
} from '@/components/portfolio-sections'

export default function Page() {
  return (
    <>
      <main id="top" className="overflow-x-hidden">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Achievements />
        <CurrentlyBuilding />
        <TerminalSection />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
