import type { Speaker } from '@/lib/types'
import data from './data/speakers.json' with { type: 'json' }

/**
 * Keynote speakers. They are in ./data/speakers.json, edited online at /admin/ (or by hand):
 * name, affiliation, country, imageUrl, profileUrl, talkTitle, talkAbstract, bio.
 * Photos go in /public/media/speakers/.
 */
export const speakers: Speaker[] = ((data as unknown as { speakers?: Partial<Speaker>[] }).speakers ?? [])
  .filter((s) => s.name)
  .map((s) => ({ ...s, name: s.name!, affiliation: s.affiliation ?? '', imageUrl: s.imageUrl ?? '' }))
