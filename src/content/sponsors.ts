import type { SponsorPackage, SponsorTier } from '@/lib/types'

/**
 * Confirmed sponsors, by tier. Logos in /public/media/sponsors/.
 * Tier icons available: /brand/sponsors-platinum.png, -gold, -silver, -bronze.
 */
export const sponsorTiers: SponsorTier[] = [
  {
    tier: 'HOSTED BY',
    background: 'bg-white',
    logoHeight: 'h-10 md:h-12',
    columns: 'grid-cols-1 sm:grid-cols-2',
    sponsors: [
      { name: 'Université Sorbonne Paris Nord', logo: '/media/sponsors/uspn.png', href: 'https://www.univ-spn.fr/' },
      { name: 'Institut Galilée', logo: '/media/sponsors/institut-galilee.png', href: 'https://galilee.univ-spn.fr/' },
    ],
  },
  // {
  //   tier: 'PLATINUM',
  //   icon: '/brand/sponsors-platinum.png',
  //   background: 'bg-[#f7fbfc]',
  //   logoHeight: 'h-32 md:h-40',
  //   columns: 'grid-cols-1 sm:grid-cols-2',
  //   sponsors: [{ name: 'Company', logo: '/media/sponsors/company.png', href: 'https://...' }],
  // },
]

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
