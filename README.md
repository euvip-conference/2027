# EUVIP edition template

The EUVIP 2026 website turned into a reusable starter. Normally you don't copy this folder by hand:
from the repository root run `npm run new-edition -- --year <YYYY> --city <City> --country <Country>`.

## Where things are

| To change… | Edit |
| --- | --- |
| Edition number, year, city, dates, host, venue, email, socials, hero video, which pages exist | `src/edition.config.ts` |
| About text, Broadening Participation | `src/content/about.tsx` |
| Announcements on the home page | `src/content/announcements.tsx` |
| Deadlines (home countdown + Important Dates page) | `src/content/dates.ts` |
| Committee | `src/content/committee.ts` |
| Keynote speakers | `src/content/speakers.ts` |
| Calls (papers, tutorials, demos…) | `src/content/calls.tsx` |
| Topics of the Call for Papers (site + printable CfP) | `src/content/topics.ts` |
| Printable Call for Papers: logos, city drawing, paragraphs | `cfp/cfp.config.mjs` (build: `npm run cfp -- <folder>` from the repository root) |
| Special sessions (one page each) | `src/content/special-sessions.tsx` |
| For Authors pages | `src/content/authors.tsx` |
| Programme grid | `src/content/schedule.json` |
| Social programme | `src/content/social.tsx` |
| Registration, travel, accommodation, practical info | `src/content/attend.tsx` |
| Sponsors and sponsorship packages | `src/content/sponsors.ts` |
| Awards (after the conference) | `src/content/awards.ts` |
| Previous editions strip | `src/content/past-editions.json` (copied from the hub) |

Empty lists, `null` blocks and `description: 'TBC'` all render as "To be announced soon.", so the site can go
online on day one and fill up during the year.

Components (`src/components/`) and styles (`src/app/globals.css`) hold the EUVIP look; avoid editing them per
edition — improve them here in `template/` and run `npm run sync-template -- euvipYYYY`.

```bash
npm run dev      # http://localhost:3099
npm run build    # static site in out/
```
