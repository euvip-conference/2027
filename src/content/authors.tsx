import type { AuthorsPage } from '@/lib/types'
import { site } from '@/lib/site'
import { cmtAcknowledgment } from './calls'

const cmt = site.links.submission

/**
 * Pages under "For Authors" (besides Important Dates, which reads dates.ts).
 * Each becomes /information/<slug>/. `body` is plain JSX styled automatically
 * (h3, h4, p, ul, ol, table, a). Use null body to show "To be announced soon."
 */
export const authorsPages: AuthorsPage[] = [
  {
    slug: 'paper-kit-guidelines',
    menuLabel: 'Paper kit and guidelines',
    title: 'Paper Kit and Guidelines',
    body: null,
  },
  {
    slug: 'paper-submission',
    menuLabel: 'Paper submission',
    title: 'Paper Submission',
    body: (
      <>
        <p>
          Prospective authors are invited to submit full-length papers, with a maximum of 6 pages of technical content,
          figures, and references (page 6 should contain only references). Submitted papers will undergo a double-blind
          review process. Accepted papers will be presented in a lecture or poster session. Regular papers presented at
          the conference will be included in the conference proceedings.
        </p>
        <p>
          All papers must be submitted electronically via the Microsoft CMT submission system
          {cmt ? (
            <>
              {' '}
              (
              <a href={cmt} target="_blank" rel="noreferrer">
                {cmt}
              </a>
              ).
            </>
          ) : (
            ' (link to be announced).'
          )}
        </p>
        <p>
          <strong>Note:</strong> for special session submissions, use the same CMT link, but be sure to select the
          appropriate track (special session) when creating your submission.
        </p>
        <p>{cmtAcknowledgment}</p>
      </>
    ),
  },
  { slug: 'tutorial-submission', menuLabel: 'Tutorial submission', title: 'Tutorial Submission', body: null },
  {
    slug: 'camera-ready',
    menuLabel: 'Camera-ready instructions',
    title: 'Camera-Ready Paper Preparation and Submission',
    body: null,
  },
]
