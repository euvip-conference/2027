/**
 * Printable Call for Papers (A4, EUVIP 2026 layout).   Build:  npm run cfp -- <folder>
 * Output: public/media/docs/EUVIP<year>-CfP.svg and .pdf
 *
 * Most of the CfP is read from the website files, so both always agree:
 *   src/edition.config.ts     edition number, year, city, country, conference dates, host,
 *                             website (siteUrl), contact email
 *   src/content/committee.ts  the committee groups listed below
 *   src/content/dates.ts      important dates
 *   src/content/topics.ts     topics of interest
 * Anything still empty prints as an orange [placeholder].
 *
 * Text markup: **bold**, [[placeholder]], ^superscript^.
 * Variables: {ordinal} {edition} {year} {place} {dates} {host}
 */
export default {
  // Groups from committee.ts shown under "Organizing Committee", in this order.
  committeeGroups: ['General Chairs', 'Technical Programme Chairs'],

  // Events from dates.ts to print, in this order. Empty = all of them.
  dates: [],

  // City drawing at the top right: an SVG file in this folder, or null.
  bannerArt: 'paris-banner.svg', // email banner scene, 600×200 (npm run email-banner)
  posterArt: 'paris-poster.svg', // social poster scene, 540×300 (npm run social-poster)
  skyline: 'paris-skyline.svg', // drawn for 2027: Sacré-Cœur, Arc de Triomphe, Haussmann rows, Notre-Dame, Eiffel Tower, Invalides

  // Technical co-sponsor logos beside the dates (e.g. an IEEE section, EURASIP): files in this folder.
  coSponsorLogos: [], // e.g. ['logos/ieee-section.png', 'logos/eurasip.png']
  coSponsorPlaceholders: false, // no empty boxes at the top while there are no co-sponsors

  // Host and sponsor logos, bottom right: files in this folder.
  sponsorLogos: ['logos/uspn.png', 'logos/institut-galilee.png'], // official colour logos (univ-spn.fr, galilee.univ-spn.fr)

  // Review both paragraphs each year (page limit, review process, awards).
  intro:
    'The {ordinal} European Conference on Visual Information Processing will be held in {place}, from {dates}, hosted by {host}; ' +
    'the first day will be dedicated to (one-day) tutorials. This edition marks the 20^th^ anniversary of the series, which began in ' +
    '2008 at Université Paris 13, now Université Sorbonne Paris Nord. The conference will bring together leading experts from academia ' +
    'and industry interested in visual information processing, applications and performance assessment for all types of visual ' +
    'modalities. The program will feature lecture, poster and plenary sessions, as well as tutorials and demo/industrial exhibitions.',

  submission:
    'Prospective authors are invited to submit full-length papers, with a maximum of 6 pages of technical content, figures, and ' +
    'references, through the submission system (page 6 should contain only references). Submitted papers will undergo a ' +
    'double-blind review process. Accepted papers will be presented in a lecture or poster session. Regular papers presented at ' +
    'the conference will be included in the conference proceedings. {edition} will recognize outstanding contributions with the ' +
    'Best Paper Award, as well as the Best Student Paper Award and the Student Demo Award.',
}
