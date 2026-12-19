import type { ImportantDate } from '@/lib/types'

/**
 * Single source for every deadline (home countdown + Important Dates page).
 * Dates are ISO (YYYY-MM-DD), deadline 23:59 AoE. null = "TBA".
 * When a deadline is extended, move the old date into `was` — it is shown struck through.
 *   { event: 'Paper Submissions', date: '2027-06-15', was: ['2027-06-05'] }
 */
export const importantDates: ImportantDate[] = [
  { event: 'Tutorial Proposals', date: '2027-03-01' },
  { event: 'Tutorial Notifications', date: '2027-03-08' },
  { event: 'Special Sessions Proposals', date: '2027-04-01' },
  { event: 'Special Sessions Notifications', date: '2027-04-08' },
  { event: 'Paper Submissions', date: '2027-05-05' },
  { event: 'Paper Notifications', date: '2027-06-10' },
  { event: 'Demo Submissions', date: '2027-06-17' },
  { event: 'Demo Notifications', date: '2027-06-24' },
  { event: 'Student Session Submissions', date: '2027-06-17' },
  { event: 'Student Session Notifications', date: '2027-06-30' },
  { event: 'Camera Ready Paper Submissions', date: '2027-07-05' },
]
