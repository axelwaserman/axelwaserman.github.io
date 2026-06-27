import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/header/Header'

export const metadata: Metadata = {
  title: 'Thanks — Axel Waserman',
  robots: { index: false, follow: false },
}

export default function ThanksPage() {
  return (
    <>
      <Header />
      <main className="max-w-2xl mx-auto px-6 py-[var(--space-section)] text-center">
        <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-heading)] text-[var(--color-text)]">
          Thanks — message received.
        </h1>
        <p className="mt-6 text-[length:var(--text-body)] text-[var(--color-text)]">
          I read every message and will reply soon.
        </p>
        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-card)] border border-[var(--color-muted)]/30 bg-transparent text-[length:var(--text-ui)] font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 transition-[color,border-color] duration-150 ease-out"
          >
            ← Back to home
          </Link>
        </div>
      </main>
    </>
  )
}
