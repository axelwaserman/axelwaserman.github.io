# CV Interactive Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add collapsible work stints to the CV section, convert Hero links to ghost buttons, and insert subtle section dividers between all page sections.

**Architecture:** Three isolated changes touching four files. No new dependencies. `<details>`/`<summary>` for collapse (zero JS, static-export-safe). Ghost button classes copied verbatim from the existing Phase 10 system. `<hr>` elements in `page.tsx` for dividers.

**Tech Stack:** Next.js static export, React, Tailwind CSS v4, Vitest

## Global Constraints

- `output: 'export'` — no client JS required for collapse; must use native `<details>`/`<summary>`
- Ghost button classes must match exactly what's in `src/components/projects/Projects.tsx` "View all" link — do not invent new variants
- No new npm dependencies
- All existing tests must continue to pass (`npm test`)
- `next build` must exit 0 with no TypeScript errors

---

### Task 1: Collapsible work stints

**Files:**

- Modify: `src/components/cv/WorkStint.tsx`
- Modify: `src/components/cv/CV.tsx`
- Test: `src/components/cv/WorkStint.test.tsx` (create)

**Interfaces:**

- Consumes: `WorkStint` type from `@/data/cv` (unchanged); adds `isFirst: boolean` prop to `WorkStintProps`
- Produces: `WorkStint` component accepts `isFirst: boolean`; `CV.tsx` passes `isFirst={index === 0}`

- [ ] **Step 1: Write failing tests**

Create `src/components/cv/WorkStint.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import WorkStint from './WorkStint'
import type { WorkStint as WorkStintType } from '@/data/cv'

const fullStint: WorkStintType = {
  company: 'Acme Corp',
  roles: [
    { title: 'Senior Engineer', dates: 'Jan 2024 — Present' },
    { title: 'Engineer', dates: 'Jan 2023 — Dec 2023' },
  ],
  description: 'Built things.',
  bullets: ['Did A: accomplished X', 'Did B'],
}

const minimalStint: WorkStintType = {
  company: 'Tiny Co',
  roles: [{ title: 'Contractor', dates: 'Mar 2020 — Aug 2020' }],
  description: 'Short gig.',
  bullets: [],
}

describe('WorkStint', () => {
  it('renders company name', () => {
    const { getByText } = render(<WorkStint stint={fullStint} isFirst={true} />)
    expect(getByText('Acme Corp')).toBeTruthy()
  })

  it('renders all role titles in summary', () => {
    const { getByText } = render(<WorkStint stint={fullStint} isFirst={true} />)
    expect(getByText('Senior Engineer')).toBeTruthy()
    expect(getByText('Engineer')).toBeTruthy()
  })

  it('details element is open when isFirst=true', () => {
    const { container } = render(<WorkStint stint={fullStint} isFirst={true} />)
    const details = container.querySelector('details')
    expect(details).not.toBeNull()
    expect(details!.open).toBe(true)
  })

  it('details element is closed when isFirst=false', () => {
    const { container } = render(<WorkStint stint={fullStint} isFirst={false} />)
    const details = container.querySelector('details')
    expect(details).not.toBeNull()
    expect(details!.open).toBe(false)
  })

  it('renders bullets inside details', () => {
    const { getByText } = render(<WorkStint stint={fullStint} isFirst={false} />)
    expect(getByText('Did B')).toBeTruthy()
  })

  it('renders correctly with no bullets', () => {
    const { getByText } = render(<WorkStint stint={minimalStint} isFirst={false} />)
    expect(getByText('Short gig.')).toBeTruthy()
    expect(getByText('Tiny Co')).toBeTruthy()
  })
})
```

- [ ] **Step 2: Install @testing-library/react if not already present**

```bash
npm ls @testing-library/react 2>/dev/null | grep testing-library || npm install --save-dev @testing-library/react @testing-library/dom
```

Check `vitest.config.ts` or `vite.config.ts` has `environment: 'jsdom'`. If not, add it and install `jsdom`:

```bash
npm ls jsdom 2>/dev/null | grep jsdom || npm install --save-dev jsdom
```

- [ ] **Step 3: Run tests — expect FAIL**

```bash
npm test -- WorkStint
```

Expected: fails with "Cannot find module './WorkStint'" or prop type error.

- [ ] **Step 4: Rewrite `WorkStint.tsx`**

Replace full file content:

```tsx
import type { WorkStint as WorkStintType } from '@/data/cv'
import { splitBulletPrefix } from './work-entry-bullet'

interface WorkStintProps {
  stint: WorkStintType
  isFirst: boolean
}

export default function WorkStint({ stint, isFirst }: WorkStintProps) {
  return (
    <article>
      <details open={isFirst} className="group">
        <summary className="cursor-pointer list-none flex items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <div className="flex-1 min-w-0">
            <p className="text-[length:var(--text-ui)] text-[var(--color-muted)] mb-3">
              {stint.company}
            </p>
            <ul className="mb-0 space-y-1">
              {stint.roles.map((role) => (
                <li
                  key={`${role.title}-${role.dates}`}
                  className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5"
                >
                  <h3 className="text-[length:var(--text-body)] font-semibold">{role.title}</h3>
                  <span className="text-[length:var(--text-ui)] text-[var(--color-muted)] tabular-nums">
                    {role.dates}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="chevron mt-1 shrink-0 text-[var(--color-muted)] transition-transform duration-200 group-open:rotate-180"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </summary>

        <div className="mt-3">
          {stint.description ? (
            <p className="text-[length:var(--text-body)] max-w-[65ch]">{stint.description}</p>
          ) : null}
          {stint.bullets.length > 0 ? (
            <ul className="mt-3 space-y-2 list-disc list-outside pl-5 marker:text-[var(--color-muted)]">
              {stint.bullets.map((bullet, index) => {
                const split = splitBulletPrefix(bullet)
                return (
                  <li
                    key={index}
                    className="text-[length:var(--text-body)] text-[var(--color-text)] max-w-[65ch] leading-[1.6]"
                  >
                    {split === null ? (
                      bullet
                    ) : (
                      <>
                        <strong className="font-semibold">{split.prefix}</strong>
                        {split.rest}
                      </>
                    )}
                  </li>
                )
              })}
            </ul>
          ) : null}
        </div>
      </details>
    </article>
  )
}
```

- [ ] **Step 5: Update `CV.tsx` to pass `isFirst` prop**

In `src/components/cv/CV.tsx`, change the `workStints.map` call from:

```tsx
{
  workStints.map((stint) => (
    <WorkStint key={`${stint.company}-${stint.roles[0]?.dates ?? ''}`} stint={stint} />
  ))
}
```

to:

```tsx
{
  workStints.map((stint, index) => (
    <WorkStint
      key={`${stint.company}-${stint.roles[0]?.dates ?? ''}`}
      stint={stint}
      isFirst={index === 0}
    />
  ))
}
```

- [ ] **Step 6: Run tests — expect PASS**

```bash
npm test -- WorkStint
```

Expected: all 6 tests pass.

- [ ] **Step 7: Type check + build**

```bash
npx tsc --noEmit && npm run build
```

Expected: no errors, build exits 0.

- [ ] **Step 8: Commit**

```bash
git add src/components/cv/WorkStint.tsx src/components/cv/CV.tsx src/components/cv/WorkStint.test.tsx
git commit -m "feat(cv): collapsible work stints — senior EM open by default"
```

---

### Task 2: Hero links → ghost buttons

**Files:**

- Modify: `src/components/hero/Hero.tsx`

**Interfaces:**

- Consumes: nothing new
- Produces: no interface change; purely visual

- [ ] **Step 1: Replace all 4 link className values in `Hero.tsx`**

The current class on each link is:

```
text-[length:var(--text-ui)] text-[var(--color-text)] underline underline-offset-2 decoration-[var(--color-muted)] hover:decoration-[var(--color-accent)] hover:text-[var(--color-accent)] focus:outline-2 focus:outline-[var(--color-accent)] focus:outline-offset-2 py-2
```

Replace all 4 occurrences with the ghost button class (same as `Projects.tsx` "View all" link):

```
inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-card)] border border-[var(--color-muted)]/30 bg-transparent text-[length:var(--text-ui)] font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 transition-[color,border-color] duration-150 ease-out
```

Full updated `Hero.tsx`:

```tsx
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-card)] border border-[var(--color-muted)]/30 bg-transparent text-[length:var(--text-ui)] font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 transition-[color,border-color] duration-150 ease-out"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/axel-waserman-9753221a6/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-card)] border border-[var(--color-muted)]/30 bg-transparent text-[length:var(--text-ui)] font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 transition-[color,border-color] duration-150 ease-out"
            >
              LinkedIn
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-card)] border border-[var(--color-muted)]/30 bg-transparent text-[length:var(--text-ui)] font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 transition-[color,border-color] duration-150 ease-out"
            >
              Get in touch
            </a>
            <a
              href="/Axel_Waserman_Engineering_Manager.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-card)] border border-[var(--color-muted)]/30 bg-transparent text-[length:var(--text-ui)] font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 transition-[color,border-color] duration-150 ease-out"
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
```

- [ ] **Step 2: Type check + lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/hero/Hero.tsx
git commit -m "feat(hero): convert links to ghost buttons (Phase 10 system)"
```

---

### Task 3: Section dividers

**Files:**

- Modify: `src/app/page.tsx`

**Interfaces:**

- Consumes: nothing
- Produces: nothing

- [ ] **Step 1: Add `<hr>` dividers between sections in `page.tsx`**

Replace full file content:

```tsx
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
```

- [ ] **Step 2: Type check + build**

```bash
npx tsc --noEmit && npm run build
```

Expected: no errors, build exits 0.

- [ ] **Step 3: Run full test suite**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 4: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat(layout): add subtle section dividers between page sections"
```

---

### Task 4: Push and open PR

- [ ] **Step 1: Verify pre-push hooks pass**

```bash
git push -u origin feat/phase-12-cv-interactive-polish
```

Expected: format, lint, tsc, test all pass; branch pushed.

- [ ] **Step 2: Open PR**

```bash
gh pr create \
  --title "feat(ux): Phase 12 — collapsible CV stints, ghost hero buttons, section dividers" \
  --body "$(cat <<'EOF'
## Summary

- CV work stints now collapse/expand via native \`<details>\`/\`<summary>\` — Senior EM role open by default, all others collapsed
- Hero links converted to ghost buttons matching the Phase 10 unified button system
- Subtle \`<hr>\` dividers inserted between all page sections

## Test plan

- [ ] CV: Senior EM (Contentsquare) stint renders open on page load
- [ ] CV: All other stints (Data Engineer, PwC, Panodyssey) render collapsed
- [ ] CV: Clicking summary toggles open/closed; chevron rotates
- [ ] CV: Keyboard Tab + Space/Enter toggles work without JS
- [ ] CV: Panodyssey (no bullets) expands to show description only
- [ ] Hero: All 4 links render as ghost buttons with hover state
- [ ] Dividers: Subtle lines visible between Hero/Philosophy, Philosophy/Projects, Projects/CV, CV/Contact
- [ ] Build: \`next build\` exits 0

🤖 Generated with [Claude Code](https://claude.com/claude-code)
EOF
)"
```
