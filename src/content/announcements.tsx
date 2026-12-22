import type { Announcement } from '@/lib/types'
import { boardLink } from '@/components/Announcements'
import { asset } from '@/lib/site' // internal links need the site's base path

/**
 * Home-page news, any order (sorted newest first on the page).
 *
 * Simple line:
 *   { date: '2027-02-16', body: <>The <a className={boardLink} href={asset('/calls/#papers')}>Call for Papers</a> is out.</> }
 *
 * Sponsor / partner with logo and a collapsible description:
 *   {
 *     date: '2027-04-30',
 *     body: <>Sponsorship Announcement — We are pleased to welcome <a className={boardLink} href="https://...">Company</a> as a sponsor.</>,
 *     logo: { src: '/media/partners/company.png', alt: 'Company logo', href: 'https://...' },
 *     about: { label: 'About Company', text: 'Two or three sentences supplied by the sponsor.' },
 *   }
 */
export const announcements: Announcement[] = [
  {
    date: '2026-12-21',
    body: (
      <>
        The{' '}
        <a className={boardLink} href={asset('/media/docs/EUVIP2027-CfP.pdf')} target="_blank" rel="noopener noreferrer">
          Call for Papers (PDF)
        </a>{' '}
        is posted and can be downloaded. EUVIP 2027 will take place on 18–21 October 2027. The{' '}
        <a className={boardLink} href={asset('/calls/')}>
          calls
        </a>{' '}
        for tutorials, special sessions, demos, the student session and project dissemination papers are also open.
      </>
    ),
  },
  {
    date: '2026-12-04',
    body: (
      <>
        The 15th edition of EUVIP will take place in Paris, France, in 2027, hosted by Université Sorbonne Paris
        Nord. The call for papers, dates and venue details will be published here.
      </>
    ),
  },
]
