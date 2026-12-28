import type { ReactNode } from 'react'

/* ------------------------------------------------------------------ */
/*  Edition identity — filled in src/edition.config.ts                */
/* ------------------------------------------------------------------ */

export type Link = { label: string; href: string }

export type MediaCredit = {
  /** Text shown in the corner, e.g. "©Paris Tourist Office" */
  label: string
  /** Where the credit links to (source page of the photo / video) */
  href?: string
  /** Longer tooltip, e.g. the title of the source video */
  title?: string
}

export type EditionConfig = {
  /** Ordinal of the edition in the series (2026 = 14, 2027 = 15, ...) */
  number: number
  year: number
  /** Full series name. Editions up to 2025 used "Workshop", 2026 onwards "Conference". */
  seriesName: string
  city: string
  country: string
  /** Optional milestone of the series, e.g. 20 → "20th anniversary" on the home page, CfP and graphics. */
  anniversary?: number | null
  /** ISO dates (YYYY-MM-DD). Leave null until confirmed: the site then shows "Dates to be announced". */
  startDate: string | null
  endDate: string | null
  /** Used next to times in the programme, e.g. "local time (Paris, CEST)" */
  localTimeLabel: string
  /** Hosting institution(s) */
  hosts: Link[]
  venue: {
    name: string
    /** Short line under the venue name, e.g. "Paris, France" */
    place: string
    /** Free text shown on the home page */
    description: string
    /** Query used for the Google Maps embed and the "Open in Google Maps" button */
    mapQuery: string
  } | null
  /** Public URL where this edition is deployed */
  siteUrl: string
  /** URL of the EUVIP series site listing every edition */
  seriesUrl: string
  contactEmail: string
  socials: Link[]
  /** External links used across the site (leave empty strings until they exist) */
  links: {
    registration: string
    submission: string
    travelSupport: string
  }
  hero: {
    /** Path in /public, e.g. "/media/hero.mp4". Empty = use the image. */
    video: string
    /** Still image (also used as the video poster). Empty = plain primary colour. */
    image: string
    credit: MediaCredit | null
  }
  /** Link-preview picture (1200×630 PNG in /public) for chat apps and social networks. Empty = hero image or logo. */
  shareImage?: string
  /** Turn pages on or off. A disabled page disappears from the menu and the sitemap. */
  pages: {
    committee: boolean
    speakers: boolean
    calls: boolean
    specialSessions: boolean
    authors: boolean
    programme: boolean
    attend: boolean
    contact: boolean
    sponsors: boolean
    awards: boolean
  }
  /** Banner photos at the top of inner pages (paths in /public) */
  banners: Record<
    | 'committee'
    | 'speakers'
    | 'calls'
    | 'specialSessions'
    | 'authors'
    | 'programme'
    | 'attend'
    | 'contact'
    | 'sponsors'
    | 'awards'
    | 'tba',
    string
  >
}

/* ------------------------------------------------------------------ */
/*  Content                                                           */
/* ------------------------------------------------------------------ */

export type Announcement = {
  /** ISO date, e.g. "2027-02-16" */
  date: string
  /** Main text (JSX allowed: links, bold...) */
  body: ReactNode
  /** Optional partner/sponsor logo shown on the left */
  logo?: { src: string; alt: string; href?: string }
  /** Optional collapsible "About ..." paragraph */
  about?: { label: string; text: ReactNode }
}

export type ImportantDate = {
  event: string
  /** ISO date of the current deadline, or null if not fixed yet ("TBA") */
  date: string | null
  /** Earlier deadlines that were extended — shown struck through */
  was?: string[]
  /** Call on /calls/ that also lists this date (its id in calls.tsx) */
  call?: string
}

export type Person = {
  firstName: string
  lastName: string
  organization: string
  country: string
  /** Path in /public (e.g. "/media/committee/jane-doe.jpg") or full URL. Empty = initials. */
  imageUrl: string
  /** Personal page, LinkedIn, ORCID... */
  link?: string
}

export type CommitteeGroup = { title: string; members: Person[] }

export type Speaker = {
  name: string
  affiliation: string
  country?: string
  imageUrl: string
  profileUrl?: string
  talkTitle?: string
  talkAbstract?: string
  bio?: string
}

export type CallSection = {
  id: string
  title: string
  lead?: string
  bullets?: string[]
  content?: ReactNode
  href?: string
}

export type Call = {
  id: string
  title: string
  /** PDF in /public, or a full URL */
  pdf?: string
  /** Short text on the card. Write "TBC" to show "To be announced soon." */
  description: string
  sectionsTitle?: string
  sectionsVertical?: boolean
  sections?: CallSection[]
  dates?: ImportantDate[]
  /** Optional block under the call (e.g. submission instructions) */
  footer?: ReactNode
}

export type SpecialSession = {
  slug: string
  title: string
  organizers: { name: string; affiliation: string }[]
  abstract: ReactNode
  topics?: string[]
  dates?: ImportantDate[]
  submission?: ReactNode
}

export type ScheduleItem = {
  title: string
  subtitle?: string
  speaker?: string
  meta?: string
  ids?: string
}

export type BlockType =
  | 'welcome'
  | 'keynote'
  | 'tutorial'
  | 'tour'
  | 'coffee'
  | 'oral'
  | 'lunch'
  | 'poster'
  | 'panel'
  | 'social'
  | 'closing'
  | 'free'
  | 'student'

export type ScheduleBlock = {
  time: string
  type: BlockType
  heading?: string
  items: ScheduleItem[]
  layout?: 'split'
}

export type ScheduleDay = { date: string; title: string; blocks: ScheduleBlock[] }

export type SocialEvent = {
  title: string
  /** Shown above the title, separated by bars: ['Monday 28 September 2026', '14:00 – 16:30', 'Place'] */
  meta: string[]
  image: string
  imageAlt: string
  credit?: string
  body: ReactNode
}

export type SponsorTier = {
  tier: string
  icon?: string
  background: string
  logoHeight: string
  columns: string
  sponsors: { name: string; logo: string; href: string }[]
}

export type SponsorPackage = {
  title: string
  price: string
  background: string
  icon: string
  features: string[]
}

export type Award = {
  title: string
  kind?: 'paper' | 'demo'
  authors: { name: string; affiliation: string }[]
  work: string
}

export type AuthorsPage = {
  slug: string
  /** Label in the "For Authors" menu */
  menuLabel: string
  title: string
  body: ReactNode
}
