import type { CommitteeGroup, Person } from '@/lib/types'
import data from './data/committee.json' with { type: 'json' }

/**
 * Committee, in display order. The people are in ./data/committee.json, edited online at /admin/
 * (or by hand). Photos go in /public/media/committee/; no photo = initials.
 * A group with no members shows "To be announced soon."
 */
type Row = { title?: string; members?: Partial<Person>[] }

export const committee: CommitteeGroup[] = ((data as unknown as { groups?: Row[] }).groups ?? []).map((g) => ({
  title: g.title ?? '',
  members: (g.members ?? []).map((m) => ({
    firstName: m.firstName ?? '',
    lastName: m.lastName ?? '',
    organization: m.organization ?? '',
    country: m.country ?? '',
    imageUrl: m.imageUrl ?? '',
    link: m.link || undefined,
  })),
}))
