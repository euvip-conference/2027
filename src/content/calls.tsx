import type { Call } from '@/lib/types'
import { site } from '@/lib/site'
import { topics } from './topics'

/**
 * Cards on /calls/. Each card opens in place and can be linked as /calls/#<id>.
 * Write description: 'TBC' to show "To be announced soon." (card can't be opened).
 * The Call for Papers topics are in ./topics.ts (shared with the printable CfP).
 */
export const calls: Call[] = [
  {
    id: 'papers',
    title: 'Call for Papers',
    // pdf: '/media/docs/EUVIP2027-CfP.pdf', // made with `npm run cfp`; uncomment once the CfP is final
    description: 'TBC',
    // description: `The ${site.fullTitle} will be held in ${site.city}. The first day will be dedicated to tutorials. ...`,
    sectionsTitle: 'Topics of interest include, but are not limited to:',
    sections: topics,
    footer: site.links.submission ? (
      <p>
        Papers are submitted through{' '}
        <a href={site.links.submission} target="_blank" rel="noreferrer" className="font-bold hover:underline">
          {site.links.submission}
        </a>
        .
      </p>
    ) : undefined,
  },
  { id: 'tutorials', title: 'Call for Tutorials', description: 'TBC' },
  { id: 'special-sessions', title: 'Call for Special Sessions', description: 'TBC' },
  { id: 'demos', title: 'Call for Demos', description: 'TBC' },
  { id: 'student-session', title: 'Call for Student Session', description: 'TBC' },
  { id: 'project-dissemination', title: 'Call for Project Dissemination Papers', description: 'TBC' },
]
