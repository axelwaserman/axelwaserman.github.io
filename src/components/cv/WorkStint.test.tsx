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

  it('renders most-recent role title in summary and other roles in body', () => {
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

  it('renders bold prefix for colon-prefixed bullets', () => {
    const { container } = render(<WorkStint stint={fullStint} isFirst={true} />)
    const strong = container.querySelector('strong')
    expect(strong).not.toBeNull()
    expect(strong!.textContent).toBe('Did A:')
  })
})
