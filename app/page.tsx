import { About } from '@/components/About'
import { Community } from '@/components/Community'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { ResearchNotes } from '@/components/ResearchNotes'
import { Work } from '@/components/Work'

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Work />
        <About />
        <Community />
        <ResearchNotes />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
