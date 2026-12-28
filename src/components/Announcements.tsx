import type { Announcement } from '@/lib/types'
import { asset, formatShortDate } from '@/lib/site'
import { ExpandableText } from '@/components/ExpandableText'

/** The dark "Announcements" board. Newest first. */
export function Announcements({ items }: { items: Announcement[] }) {
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="border-muted/60 bg-primary mt-6 border p-6 text-white shadow-sm">
      {sorted.length === 0 ? (
        <p className="text-lg text-white/80">News about the call for papers, keynotes and registration will appear here.</p>
      ) : (
        <ul className="space-y-4">
          {sorted.map((item, i) => {
            const label = <strong className="text-xl">{formatShortDate(item.date)}:</strong>
            if (!item.logo && !item.about) {
              return (
                <li key={i} className="flex gap-3 text-lg">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-white" aria-hidden="true" />
                  <div>
                    {label} {item.body}
                  </div>
                </li>
              )
            }
            return (
              <li key={i} className="rounded-xl border border-white/20 bg-white/5 p-5 shadow-sm">
                <div className="flex flex-col items-start gap-5 sm:flex-row">
                  {item.logo ? (
                    <a
                      href={item.logo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-28 w-40 shrink-0 items-center justify-center rounded-xl bg-white p-3 shadow-sm transition hover:scale-[1.02]"
                    >
                      <img src={asset(item.logo.src)} alt={item.logo.alt} className="max-h-full max-w-full object-contain" loading="lazy" />
                    </a>
                  ) : null}
                  <div className="flex min-w-0 flex-1 gap-3 text-lg">
                    <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-white" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p>
                        {label} {item.body}
                      </p>
                      {item.about ? <ExpandableText label={item.about.label}>{item.about.text}</ExpandableText> : null}
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

/** Link style used inside announcements on the dark board. */
export const boardLink = 'font-bold underline decoration-white/50 underline-offset-4 transition hover:decoration-white'
