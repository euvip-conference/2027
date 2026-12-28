'use client'

import { useEffect, useState } from 'react'
import type { ImportantDate } from '@/lib/types'
import { formatDate } from '@/lib/site'

/** Deadlines are 23:59 Anywhere on Earth (UTC−12) = 11:59 UTC the next day. */
function deadlineInstant(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + 1, 11, 59, 59))
}

function countdown(target: Date, now: Date) {
  const diff = target.getTime() - now.getTime()
  if (diff <= 0) return 'FINISHED'
  const s = Math.floor(diff / 1000)
  const days = Math.floor(s / 86400)
  const weeks = Math.floor(days / 7)
  const hh = String(Math.floor((s % 86400) / 3600)).padStart(2, '0')
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return `${String(weeks).padStart(2, '0')} weeks ${String(days % 7).padStart(2, '0')} days ${hh}:${mm}:${ss}`
}

export function DateCell({ row }: { row: ImportantDate }) {
  if (!row.date) return <span className="opacity-60">TBA</span>
  return (
    <>
      {formatDate(row.date)}, 23:59
      {row.was?.length ? (
        <>
          {' '}
          (
          {row.was.map((w, i) => (
            <span key={w}>
              {i > 0 ? ', ' : ''}
              <s>{formatDate(w)}</s>
            </span>
          ))}
          )
        </>
      ) : null}
    </>
  )
}

/** Home-page table with a live countdown (2026 style). */
export function ImportantDatesCountdown({ rows }: { rows: ImportantDate[] }) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="border-container mt-10 overflow-x-auto border shadow-sm">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead className="bg-primary text-white">
          <tr>
            <th className="px-6 py-4 text-lg font-semibold">Event</th>
            <th className="px-6 py-4 text-right text-lg font-semibold">
              Date <span className="text-xs font-normal">(AoE)</span>
            </th>
            <th className="px-6 py-4 text-right text-lg font-semibold">Countdown</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={`${row.event}-${idx}`} className={idx % 2 === 0 ? 'bg-container/40' : ''}>
              <td className="px-6 py-4 text-lg">{row.event}</td>
              <td className="px-6 py-4 text-right text-lg whitespace-nowrap">
                <DateCell row={row} />
              </td>
              <td className="text-accent px-6 py-4 text-right font-semibold whitespace-nowrap tabular-nums">
                {row.date ? (now ? countdown(deadlineInstant(row.date), now) : '') : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Plain two-column table (Important Dates page, calls, special sessions). */
export function DatesTable({ rows, className }: { rows: ImportantDate[]; className?: string }) {
  return (
    <div className={className ?? 'bg-background mx-auto mt-4 mb-8 max-w-3xl shadow-md'}>
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-container-foreground border-b">
            <th className="text-container-foreground px-6 py-4 text-2xl font-semibold">Event</th>
            <th className="text-container-foreground px-6 py-4 text-right text-2xl font-semibold">
              Date <span className="text-xs font-normal">(AoE)</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={`${row.event}-${idx}`} className={idx % 2 === 0 ? 'bg-container' : ''}>
              <td className="text-container-foreground px-6 py-4 text-lg">{row.event}</td>
              <td className="text-container-foreground px-6 py-4 text-right text-lg whitespace-nowrap">
                <DateCell row={row} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
