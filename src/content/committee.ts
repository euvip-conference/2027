import type { CommitteeGroup, Person } from '@/lib/types'
import people from './data/committee.json' with { type: 'json' }
import roles from './data/committee-roles.json' with { type: 'json' }

/**
 * Committee, edited online at /admin/ (or by hand):
 *   ./data/committee-roles.json  the roles, in display order
 *   ./data/committee.json        the people, each with a `role`; the order within a role is the file's
 * Photos go in /public/media/committee/; no photo = initials.
 * A role with no members shows "To be announced soon."
 */
type Row = Partial<Person> & { role?: string }

const rows = (people as unknown as Row[]).filter((p) => p.firstName || p.lastName)
const titles = (roles as unknown as { title?: string }[]).map((r) => r.title ?? '').filter(Boolean)
// A role that is not in the list (renamed or deleted) still shows its people, at the end.
const extra = rows.map((p) => p.role || 'Committee').filter((r) => !titles.includes(r))

export const committee: CommitteeGroup[] = [...new Set([...titles, ...extra])].map((title) => ({
  title,
  members: rows
    .filter((p) => (p.role || 'Committee') === title)
    .map((p) => ({
      firstName: p.firstName ?? '',
      lastName: p.lastName ?? '',
      organization: p.organization ?? '',
      country: p.country ?? '',
      imageUrl: p.imageUrl ?? '',
      link: p.link || undefined,
    })),
}))
