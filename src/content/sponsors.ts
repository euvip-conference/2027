import type { SponsorPackage, SponsorTier } from '@/lib/types'
import data from './data/sponsors.json' with { type: 'json' }

/**
 * Confirmed sponsors, by level. They are in ./data/sponsors.json, edited online at /admin/ (or by
 * hand). Logos go in /public/media/sponsors/. The look of each level is set here.
 */
const levels: Record<string, Omit<SponsorTier, 'sponsors'>> = {
  hosted: {
    tier: 'HOSTED BY',
    background: 'bg-white',
    logoHeight: 'h-10 md:h-12',
    columns: 'grid-cols-1 sm:grid-cols-2',
  },
  platinum: {
    tier: 'PLATINUM',
    icon: '/brand/sponsors-platinum.png',
    background: 'bg-[#f7fbfc]',
    logoHeight: 'h-32 md:h-40',
    columns: 'grid-cols-1 sm:grid-cols-2',
  },
  gold: {
    tier: 'GOLD',
    icon: '/brand/sponsors-gold.png',
    background: 'bg-[#fcfaf2]',
    logoHeight: 'h-24 md:h-32',
    columns: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  },
  silver: {
    tier: 'SILVER',
    icon: '/brand/sponsors-silver.png',
    background: 'bg-white',
    logoHeight: 'h-20 md:h-24',
    columns: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  },
  bronze: {
    tier: 'BRONZE',
    icon: '/brand/sponsors-bronze.png',
    background: 'bg-white',
    logoHeight: 'h-16 md:h-20',
    columns: 'grid-cols-2 lg:grid-cols-4',
  },
  partner: {
    tier: 'PARTNERS',
    background: 'bg-white',
    logoHeight: 'h-16 md:h-20',
    columns: 'grid-cols-2 lg:grid-cols-4',
  },
}

type Row = { level?: string; sponsors?: { name?: string; logo?: string; href?: string }[] }

export const sponsorTiers: SponsorTier[] = ((data as unknown as { tiers?: Row[] }).tiers ?? [])
  .map((t) => ({
    ...(levels[t.level ?? ''] ?? levels.partner),
    sponsors: (t.sponsors ?? [])
      .filter((s) => s.name && s.logo)
      .map((s) => ({ name: s.name!, logo: s.logo!, href: s.href ?? '' })),
  }))
  .filter((t) => t.sponsors.length)

/** Packages offered to potential sponsors (prices excl. VAT). Empty = section hidden. */
export const sponsorPackages: SponsorPackage[] = [
  // {
  //   title: 'GOLD PACKAGE',
  //   price: '€3,000',
  //   background: 'bg-[#fcfaf2]',
  //   icon: '/brand/sponsors-gold.png',
  //   features: ['Logo on the website and printed programme', 'Two full registrations', '...'],
  // },
]
