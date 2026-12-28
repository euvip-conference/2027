import type { SpecialSession } from '@/lib/types'
import { Markdown } from '@/lib/markdown'
import data from './data/special-sessions.json' with { type: 'json' }

/**
 * Accepted special sessions, edited online at /admin/ (or by hand in ./data/special-sessions.json).
 * Each entry becomes /special-sessions/<slug>/ and an item in the menu. Without a slug, the address
 * is made from the title; set one to keep the address if the title changes.
 */
type Row = {
  title?: string
  slug?: string
  organizers?: { name?: string; affiliation?: string }[]
  abstract?: string
  topics?: string[]
  submission?: string
}

const slugify = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const specialSessions: SpecialSession[] = ((data as unknown as { sessions?: Row[] }).sessions ?? [])
  .filter((s) => s.title)
  .map((s, i) => ({
    slug: slugify(s.slug || s.title!) || `session-${i + 1}`,
    title: s.title!,
    organizers: (s.organizers ?? []).map((o) => ({ name: o.name ?? '', affiliation: o.affiliation ?? '' })),
    abstract: <Markdown text={s.abstract ?? ''} />,
    topics: s.topics?.filter(Boolean),
    submission: s.submission ? <Markdown text={s.submission} /> : undefined,
  }))
