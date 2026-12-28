import type { ImportantDate } from '@/lib/types'
import data from './data/dates.json' with { type: 'json' }

/**
 * Single source for every deadline (home countdown, Important Dates page, calls, printable CfP).
 * The rows are in ./data/dates.json, edited online at /admin/ (or by hand):
 *   date  YYYY-MM-DD, deadline 23:59 AoE; missing = "TBA"
 *   was   earlier deadlines that were extended, shown struck through
 *   call  id of the call (./calls.tsx) that also lists this date
 */
type Row = { event?: string; date?: string | null; was?: string[] | null; call?: string }

export const importantDates: ImportantDate[] = ((data as unknown as { dates?: Row[] }).dates ?? []).map((d) => ({
  event: d.event ?? '',
  date: d.date || null,
  was: d.was?.filter(Boolean),
  call: d.call || undefined,
}))
