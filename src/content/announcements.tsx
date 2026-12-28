import type { Announcement } from '@/lib/types'
import { boardLink } from '@/components/Announcements'
import { InlineMarkdown } from '@/lib/markdown'
import data from './data/announcements.json' with { type: 'json' }

/**
 * Home-page news (sorted newest first on the page). The texts are in ./data/announcements.json,
 * edited online at /admin/ (or by hand): Markdown, with **bold** and [links](https://...).
 * A link to a page or file of this site starts with "/", e.g. [calls](/calls/).
 * Optional: logo, logoAlt and logoLink for a sponsor or partner; aboutLabel and aboutText for a
 * collapsible paragraph.
 */
type Row = {
  date?: string
  text?: string
  logo?: string
  logoAlt?: string
  logoLink?: string
  aboutLabel?: string
  aboutText?: string
}

export const announcements: Announcement[] = ((data as unknown as { items?: Row[] }).items ?? [])
  .filter((a) => a.date && a.text)
  .map((a) => ({
    date: a.date!,
    body: <InlineMarkdown text={a.text!} linkClassName={boardLink} />,
    logo: a.logo ? { src: a.logo, alt: a.logoAlt ?? '', href: a.logoLink || undefined } : undefined,
    about: a.aboutText ? { label: a.aboutLabel || 'About', text: a.aboutText } : undefined,
  }))
