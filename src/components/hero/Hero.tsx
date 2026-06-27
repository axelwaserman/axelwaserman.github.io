import { bio, title } from '@/data/cv'
import HeroMandala from './HeroMandala'

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="min-h-screen flex flex-col justify-center px-6 sm:px-10 lg:px-16 scroll-mt-16"
    >
      <div className="grid grid-cols-1 sm:grid-cols-[60%_40%] lg:grid-cols-2 gap-8 lg:gap-12 lg:items-center">
        <div className="max-w-[40rem]">
          <h1
            id="hero-heading"
            className="font-[var(--font-heading)] text-[length:var(--text-hero)] leading-[1.05] text-[var(--color-text)] mb-6"
          >
            Axel Waserman
          </h1>
          <p className="text-[length:var(--text-body)] font-semibold text-[var(--color-muted)] mb-4">
            {title}
          </p>
          <p className="text-[length:var(--text-body)] text-[var(--color-text)] max-w-[60ch] mb-10">
            {bio}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://github.com/axelwaserman"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-[var(--radius-card)] border border-[var(--color-muted)]/30 bg-transparent text-[length:var(--text-ui)] font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 transition-[color,border-color] duration-150 ease-out"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/axel-waserman-9753221a6/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-[var(--radius-card)] border border-[var(--color-muted)]/30 bg-transparent text-[length:var(--text-ui)] font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 transition-[color,border-color] duration-150 ease-out"
            >
              LinkedIn
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-5 py-2.5 rounded-[var(--radius-card)] border border-[var(--color-muted)]/30 bg-transparent text-[length:var(--text-ui)] font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 transition-[color,border-color] duration-150 ease-out"
            >
              Get in touch
            </a>
            <a
              href="/Axel_Waserman_Engineering_Manager.pdf"
              download
              aria-label="Download CV (PDF)"
              className="inline-flex items-center px-5 py-2.5 rounded-[var(--radius-card)] border border-[var(--color-muted)]/30 bg-transparent text-[length:var(--text-ui)] font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 transition-[color,border-color] duration-150 ease-out"
            >
              Download CV
            </a>
          </div>
        </div>
        <div className="lg:flex lg:justify-end">
          <HeroMandala />
        </div>
      </div>
    </section>
  )
}
