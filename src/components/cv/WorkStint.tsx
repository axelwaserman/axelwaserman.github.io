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
            <p className="text-[length:var(--text-ui)] text-[var(--color-muted)] mb-2">
              {stint.company}
            </p>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <h3 className="text-[length:var(--text-body)] font-semibold">
                {stint.roles[0].title}
              </h3>
              <span className="text-[length:var(--text-ui)] text-[var(--color-muted)] tabular-nums">
                {stint.roles[0].dates}
              </span>
            </div>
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
          {stint.roles.length > 1 && (
            <ul className="mb-3 space-y-1">
              {stint.roles.slice(1).map((role) => (
                <li
                  key={`${role.title}-${role.dates}`}
                  className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5"
                >
                  <span className="text-[length:var(--text-body)] font-medium text-[var(--color-muted)]">
                    {role.title}
                  </span>
                  <span className="text-[length:var(--text-ui)] text-[var(--color-muted)] tabular-nums">
                    {role.dates}
                  </span>
                </li>
              ))}
            </ul>
          )}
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
