import type { Call, ImportantDate } from '@/lib/types'
import { site, formatDateRange } from '@/lib/site'
import { importantDates } from './dates'
import { topics } from './topics'

/**
 * Cards on /calls/. Each card opens in place and can be linked as /calls/#<id>.
 * Write description: 'TBC' to show "To be announced soon." (card can't be opened).
 * The Call for Papers topics are in ./topics.ts (shared with the printable CfP).
 * Deadlines come from ./dates.ts (pick them by event name below), so each date is typed once.
 * Texts follow the EUVIP 2026 calls; review them each year.
 */

/** Rows of ./dates.ts with these event names, in this order. */
function datesFor(...events: string[]): ImportantDate[] {
  return events.map((event) => {
    const row = importantDates.find((d) => d.event === event)
    if (!row) throw new Error(`calls.tsx: no "${event}" in dates.ts`)
    return row
  })
}

const ed = site.shortName
const email = site.contactEmail
const tutorialDay = site.startDate ? formatDateRange(site.startDate, site.startDate).replace(/^.* – /, '') : 'the first day'

const mail = (subject: string) => (
  <a href={`mailto:${email}?subject=${encodeURIComponent(`${ed} – ${subject}`)}`} className="font-bold hover:underline">
    {email}
  </a>
)

/**
 * Required by Microsoft CMT, word for word, as plain text, on a page whose URL is given in the CMT
 * conference request (https://euvip.org/2027/information/paper-submission/). Shown there and under
 * the Call for Papers. Do not edit.
 */
export const cmtAcknowledgment =
  'The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was ' +
  'provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for ' +
  'software development and support.'

const submissionSystem = site.links.submission ? (
  <a href={site.links.submission} target="_blank" rel="noreferrer" className="font-bold hover:underline">
    {site.links.submission}
  </a>
) : (
  'the submission system (link to be announced)'
)

export const calls: Call[] = [
  {
    id: 'papers',
    title: 'Call for Papers',
    pdf: '/media/docs/EUVIP2027-CfP.pdf',
    description:
      `The ${site.fullTitle} will be held in ${site.city}, ${site.country}, from ${site.dateLine}, hosted by Université ` +
      `Sorbonne Paris Nord. The first day will be dedicated to tutorials. This edition marks the 20th anniversary of the ` +
      `series, which began in 2008 at Université Paris 13, now Université Sorbonne Paris Nord. The conference will bring ` +
      `together leading experts from academia and industry interested in visual information processing, applications and ` +
      `performance assessment for all types of visual modalities. The programme will feature lecture, poster and plenary ` +
      `sessions, as well as tutorials and demo/industrial exhibitions.`,
    sectionsTitle: 'Topics of interest include, but are not limited to:',
    sections: topics,
    dates: datesFor('Paper Submissions', 'Paper Notifications', 'Camera Ready Paper Submissions'),
    footer: (
      <>
        <p>
          Prospective authors are invited to submit full-length papers, with a maximum of 6 pages of technical content,
          figures, and references, through {submissionSystem} (page 6 should contain only references). Submitted papers
          will undergo a double-blind review process. Accepted papers will be presented in a lecture or poster session.
          Regular papers presented at the conference will be included in the conference proceedings. {ed} will recognize
          outstanding contributions with the Best Paper Award, as well as the Best Student Paper Award and the Student
          Demo Award.
        </p>
        <p>{cmtAcknowledgment}</p>
      </>
    ),
  },
  {
    id: 'tutorials',
    title: 'Call for Tutorials',
    description:
      `The ${ed} organizing committee invites proposals for tutorials on established or emerging topics of interest for ` +
      `the computer vision, visual information processing, biomedical imaging, and pattern recognition communities. ` +
      `Half-day (about 3 hours each), in-person tutorials on topics related to the conference themes are welcome. Tutorial ` +
      `sessions will be held on ${tutorialDay}, the first day of the conference.\n\n` +
      `A EUVIP tutorial should aim to give a comprehensive overview of a specific topic related to computer vision, visual ` +
      `information processing, biomedical imaging or pattern recognition. Tutorials are intended to be educational rather ` +
      `than just a cursory survey of techniques. The topic should be of sufficient relevance and importance to attract ` +
      `significant interest from the EUVIP community. Typical tutorial audiences consist of Master and PhD students, as ` +
      `well as researchers and practitioners from both academia and industry.`,
    sections: [
      {
        id: 'tutorial-required-info',
        title: 'Required Proposal Information',
        bullets: [
          'Title: A short descriptive title.',
          'Presenters: Names, affiliation, contact information (email and mailing address), and short bio for each presenter.',
          'Description: A description of the tutorial topic, providing a sense of both the scope and depth of the tutorial, along with a tutorial outline.',
          'Expected audience: Include the background of the expected audience.',
          'Recent publications: List of recent publications related to the tutorial topic from the speakers in the past 3 years.',
          'Relevance: Address the importance and timeliness of the proposal, and its relevance to researchers and engineers.',
          `Previous editions: If the tutorial was given before, describe when and where it was given, and explain how it will be modified for ${ed}. If possible, provide a link to slides of the previous tutorial presentation.`,
          'Presentation material: A draft of the tutorial material (to be distributed to participants), if available, to help assess the proposal and give more constructive suggestions on its content.',
        ],
      },
      {
        id: 'tutorial-evaluation',
        title: 'Evaluation Criteria',
        lead: 'Proposals will be reviewed by the Tutorial Committee using the following criteria:',
        bullets: [
          `Timeliness of the proposal: Importance of the topic in ${site.year} and relevance to EUVIP.`,
          'Quality of the proposal: State-of-the-art coverage of the topic, coherence, and experience of the speakers.',
          'Spectrum of the proposal: Topic is of broad interest to academia and/or industry, researchers and/or engineers.',
          'Accessibility of presentation material: Presentation can be understood by the broad EUVIP audience, including graduate students, practicing engineers, researchers, and professors.',
        ],
      },
      {
        id: 'tutorial-submission',
        title: 'Submission Instructions',
        content: (
          <p>
            Proposals should be sent to the Tutorial Chairs at {mail('Tutorial proposal')}. The chairs are also happy to
            answer questions and give preliminary feedback.
          </p>
        ),
      },
    ],
    dates: datesFor('Tutorial Proposals', 'Tutorial Notifications'),
  },
  {
    id: 'special-sessions',
    title: 'Call for Special Sessions',
    description:
      `The ${ed} organizing committee invites proposals for special sessions on emerging or focused topics related to ` +
      `the conference themes. Special sessions complement the regular programme by gathering papers on a specific ` +
      `subject and bringing together researchers working on it.\n\n` +
      `Papers submitted to an accepted special session follow the same format and the same double-blind review process ` +
      `as regular papers, and accepted papers are included in the conference proceedings.`,
    sections: [
      {
        id: 'ss-required-info',
        title: 'Required Proposal Information',
        bullets: [
          'Title of the special session.',
          'Organizers: Names, affiliations, email addresses and a short bio for each organizer.',
          'Rationale: Why the topic is timely and relevant to EUVIP.',
          'Scope: A short description of the session and a list of topics.',
          'Potential contributions: Tentative paper titles and authors, if known.',
        ],
      },
      {
        id: 'ss-submission',
        title: 'Submission Instructions',
        content: (
          <p>
            Proposals should be sent as a single PDF to the Special Session Chairs at {mail('Special session proposal')}.
            Accepted special sessions will be listed on this page.
          </p>
        ),
      },
    ],
    dates: datesFor('Special Sessions Proposals', 'Special Sessions Notifications'),
  },
  {
    id: 'demos',
    title: 'Call for Demos',
    description:
      `The ${ed} committee is releasing a call for demonstrations of recent research outputs or innovations related to ` +
      `the topics covered by the conference, and for exhibitions of new equipment or technology related to these topics.\n\n` +
      `The objective of the demo and exhibition session is to provide a lively forum for researchers in both industry and ` +
      `academia to present their work and to foster stimulating discussions and constructive feedback from leading experts ` +
      `in the field.`,
    sections: [
      {
        id: 'demo-required-info',
        title: 'Submission Instructions',
        bullets: [
          'Exhibitions: A short description of the proposed exhibition (1 page maximum, PDF), for example new research equipment, tools or software relevant to the conference attendees.',
          'Demos: A 1–2 page description (PDF) of the proposed demonstration, with the demonstration title; the names, affiliations and emails of the contributors; and a technical description of the technology behind the demo and of the equipment it needs at the conference.',
          'A demo could be, for example, an implemented algorithm that runs on a computer and generates visible output, or videos showing recent research outputs. Demos can relate to previously published work, or to ongoing research that the authors have the right to disclose publicly.',
        ],
      },
      {
        id: 'demo-evaluation',
        title: 'Evaluation Criteria',
        lead: 'For both exhibition and demo proposals, submissions will be judged on:',
        bullets: [
          'Technical merit and innovation',
          'Relevance to the conference topics',
          'Potential to stimulate interesting discussions and exchange of ideas',
        ],
      },
      {
        id: 'demo-presentation',
        title: 'Presentation Format',
        lead: 'Before the Demo and Exhibition session, one representative of each accepted exhibition and demo will give a 1-minute “advertisement” (one slide) to the audience, to encourage them to come and see it.',
      },
      {
        id: 'demo-submission',
        title: 'Submission',
        content: (
          <p>
            Submissions, and any questions about the demos and industrial exhibitions, should be sent to the Demo and
            Exhibition Chairs at {mail('Demo / exhibition proposal')}.
          </p>
        ),
      },
    ],
    dates: datesFor('Demo Submissions', 'Demo Notifications'),
  },
  {
    id: 'student-session',
    title: 'Call for Student Session',
    description:
      `The Student Session gives PhD students and early-career researchers a valuable conference experience: an ` +
      `opportunity to present their work, engage with the academic community, and connect with leading researchers in ` +
      `the field.\n\n` +
      `To welcome students at different stages of their research, two submission formats are offered, both 2 pages long.`,
    sections: [
      {
        id: 'student-tracks',
        title: 'Submission Tracks',
        bullets: [
          'Track A – Technical Extended Abstract (2 pages): For students presenting specific technical results or preliminary findings.',
          'Track B – PhD Thesis Description (2 pages): For students who wish to present the overall vision, problem statement and methodology of their ongoing PhD thesis.',
        ],
      },
      {
        id: 'student-formats',
        title: 'Presentation Formats',
        lead: 'Accepted students will present their work interactively via:',
        bullets: [
          'Poster presentation: one-on-one discussions with attendees.',
          'Live demonstration: algorithms, software or hardware setups shown in real time.',
        ],
      },
      {
        id: 'student-guidelines',
        title: 'Submission Guidelines',
        content: (
          <>
            <p>
              All submissions must be exactly 2 pages long and formatted with the standard IEEE double-column conference
              template. All contributions will be peer-reviewed and evaluated on their scientific rigour and originality.
            </p>
            <p className="mt-3">
              Submitting implies the intention of the student to register for {ed} and present the work in the Student
              Session. Submissions are made through {submissionSystem}.
            </p>
          </>
        ),
      },
      {
        id: 'student-contact',
        title: 'Questions and Contact',
        content: <p>Questions about the Student Session can be sent to the Student Session Chairs at {mail('Student session')}.</p>,
      },
    ],
    dates: datesFor('Student Session Submissions', 'Student Session Notifications'),
  },
  {
    id: 'project-dissemination',
    title: 'Call for Project Dissemination Papers',
    description:
      `Following the success of previous editions, the ${ed} Project Dissemination Session is an opportunity for project ` +
      `leaders and partners to present their objectives and achievements and interact with colleagues from academia and ` +
      `industry working in similar or complementary research areas, contributing to the dissemination of results and the ` +
      `sharing of good practices.`,
    sections: [
      {
        id: 'pd-submission-guidelines',
        title: 'Submission Guidelines',
        content: (
          <p>
            Authors are invited to submit a two-page project paper using the IEEE conference template, available{' '}
            <a href="https://www.ieee.org/conferences/publishing/templates" target="_blank" rel="noreferrer" className="font-bold hover:underline">
              here
            </a>
            . Accepted project papers will be included in the conference booklet.
          </p>
        ),
      },
      {
        id: 'pd-assessment',
        title: 'Assessment Criteria',
        bullets: [
          `Relevance of the project topic to ${ed} themes`,
          "Novelty of the project's technical objectives",
          'Excellence of results already achieved',
          'Editorial quality of the project paper',
        ],
      },
      {
        id: 'pd-regular-authors',
        title: 'Regular Paper Authors',
        lead: `Authors of regular papers accepted through the ${ed} review process may be invited to present their work in the Project Dissemination Session, notably when the paper describes work developed within a funded research project.`,
      },
      {
        id: 'pd-submission-instructions',
        title: 'Submission Instructions',
        content: (
          <p>
            Project papers should be sent to the Project Dissemination Chairs at {mail('Project dissemination paper')}.
            Deadlines will be announced on this page; authors will be informed of decisions by email.
          </p>
        ),
      },
    ],
  },
]
