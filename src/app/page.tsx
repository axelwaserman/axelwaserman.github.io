import Header from '@/components/header/Header'
import Hero from '@/components/hero/Hero'
import CV from '@/components/cv/CV'
import Philosophy from '@/components/philosophy/Philosophy'
import Projects from '@/components/projects/Projects'
import Contact from '@/components/contact/Contact'
import FadeUp from '@/components/ui/FadeUp'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <hr className="border-none border-t border-[var(--color-muted)]/15 mx-6 sm:mx-10 lg:mx-16" />
        <FadeUp>
          <CV />
        </FadeUp>
        <hr className="border-none border-t border-[var(--color-muted)]/15 mx-6 sm:mx-10 lg:mx-16" />
        <FadeUp>
          <Philosophy />
        </FadeUp>
        <hr className="border-none border-t border-[var(--color-muted)]/15 mx-6 sm:mx-10 lg:mx-16" />
        <FadeUp>
          <Projects />
        </FadeUp>
        <hr className="border-none border-t border-[var(--color-muted)]/15 mx-6 sm:mx-10 lg:mx-16" />
        <FadeUp>
          <Contact />
        </FadeUp>
      </main>
    </>
  )
}
