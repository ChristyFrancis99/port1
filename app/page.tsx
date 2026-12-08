import { Hero } from '@/components/hero'
import { About } from '@/components/about'

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <About />
    </main>
  )
}
