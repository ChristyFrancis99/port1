import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { DiagonalMarquee } from '@/components/diagonal-marquee'
import { Projects } from '@/components/projects'
import {
  Achievements,
  Contact,
  FAQ,
  Footer,
  Skills,
} from '@/components/portfolio-sections'

export default function Page() {
  return (
    <>
      <main id="top" className="overflow-x-hidden">
        <Hero />
        <DiagonalMarquee />
        <About />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
