import type { EditionConfig } from '@/lib/types'
import linksData from './content/data/links.json' with { type: 'json' }

const links = linksData as unknown as Partial<EditionConfig['links']>

/**
 * ONE FILE TO EDIT FIRST.
 * Everything that identifies this edition lives here. Page content lives in src/content/.
 * Empty strings / null mean "not known yet": the site shows "To be announced" instead.
 */
const edition: EditionConfig = {
  number: 15,
  year: 2027,
  seriesName: 'European Conference on Visual Information Processing',
  city: 'Paris',
  country: 'France',
  anniversary: 20, // the series began in 2008 (VISPA, Université Paris 13): 2027 is its 20th year

  startDate: '2027-10-18', // Monday
  endDate: '2027-10-21', // Thursday
  localTimeLabel: 'local time (Paris)',

  hosts: [{ label: 'Université Sorbonne Paris Nord', href: 'https://www.univ-spn.fr/' }],
  venue: null, // e.g. { name: '...', place: 'City, Country', description: '...', mapQuery: '...' }

  siteUrl: 'https://euvip.org/2027',
  seriesUrl: 'https://euvip.org',
  contactEmail: 'euvip@sorbonne-paris-nord.fr',
  socials: [], // e.g. [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/...' }]

  // Registration, submission (CMT) and travel-support links: src/content/data/links.json, edited online at /admin/
  links: { registration: links.registration ?? '', submission: links.submission ?? '', travelSupport: links.travelSupport ?? '' },

  hero: {
    video: '/media/hero.mp4', // short loop, muted, ~10–30 s, 1920×1080, < 8 MB (how it was made: hero/README.md)
    image: '/media/hero-poster.jpg', // also used as the video poster
    credit: null, // { label: '©Photographer', href: 'https://source', title: 'Source title' }
  },
  shareImage: '/media/social/EUVIP2027-share.png', // link preview in chat apps (npm run email-banner writes it)

  pages: {
    committee: true,
    speakers: true,
    calls: true,
    specialSessions: true,
    authors: true,
    programme: true,
    attend: true,
    contact: true,
    sponsors: true,
    awards: false, // switch on after the conference
  },

  banners: {
    committee: '/media/banners/committee.jpg',
    speakers: '/media/banners/speakers.jpg',
    calls: '/media/banners/calls.jpg',
    specialSessions: '/media/banners/special-session.jpg',
    authors: '/media/banners/information.jpg',
    programme: '/media/banners/program.jpg',
    attend: '/media/banners/announced-soon.jpg',
    contact: '/media/banners/contact.jpg',
    sponsors: '/media/banners/sponsors.jpg',
    awards: '/media/banners/awards.jpg',
    tba: '/media/banners/announced-soon.jpg',
  },
}

export default edition
