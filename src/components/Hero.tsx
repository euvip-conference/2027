import { asset, isFilled, ordinal, site } from '@/lib/site'

/** Full-screen opening (2026 style): looping video or photo, dark veil, left-aligned title. */
export function Hero() {
  const { hero } = site
  const hasVideo = isFilled(hero.video)
  const hasImage = isFilled(hero.image)

  return (
    <section className="bg-primary-deep relative isolate -mt-20 flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20 pb-16">
      {hasVideo ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={asset(hero.video)}
          poster={hasImage ? asset(hero.image) : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      ) : hasImage ? (
        <img className="absolute inset-0 h-full w-full object-cover" src={asset(hero.image)} alt="" />
      ) : null}
      <div className={`absolute inset-0 ${hasVideo || hasImage ? 'bg-black/45' : 'bg-black/10'}`} aria-hidden="true" />

      <div className="relative w-full text-center text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.55)] sm:text-left">
        {site.anniversary ? (
          <p className="mb-6 ml-0 inline-block border border-[#d9b663]/80 bg-[#d9b663]/10 px-4 py-1.5 text-[#e3c37a] text-xs font-semibold tracking-[0.2em] uppercase backdrop-blur-md sm:mb-8 sm:ml-10 sm:text-sm lg:ml-24">
            {ordinal(site.anniversary)} anniversary · {site.year - site.anniversary + 1}–{site.year}
          </p>
        ) : null}
        <h1 className="ml-0 text-4xl leading-[1.15] font-extrabold sm:ml-10 sm:text-5xl sm:leading-[1.2] lg:ml-24 lg:text-6xl lg:leading-[1.3]">
          {ordinal(site.number)} {seriesFirstLine(site.seriesName)} <br />
          {seriesSecondLine(site.seriesName)} <br /> {site.shortName}
        </h1>
        <p className="mt-8 ml-0 text-lg font-bold sm:mt-10 sm:ml-10 sm:text-xl lg:mt-16 lg:ml-24 lg:text-2xl">
          {site.dateLine}, {site.city}
          {site.hosts.length ? (
            <span className="mt-2 block text-base font-medium text-white/85 sm:text-lg">
              Hosted by{' '}
              {site.hosts.map((h, i) => (
                <span key={h.label}>
                  {i > 0 ? (i === site.hosts.length - 1 ? ' and ' : ', ') : ''}
                  {h.href ? (
                    <a href={h.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                      {h.label}
                    </a>
                  ) : (
                    h.label
                  )}
                </span>
              ))}
            </span>
          ) : null}
        </p>
        {site.socials.length ? (
          <div className="mt-8 flex flex-col items-center gap-4 sm:ml-10 sm:flex-row sm:items-start lg:ml-24">
            {site.socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white shadow-xl backdrop-blur-md transition hover:scale-105 hover:bg-white/20"
              >
                Follow us on {s.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>

      {hero.credit ? (
        <a
          href={hero.credit.href || undefined}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-[30px] bottom-[20px] z-10 text-xl font-medium text-white/80 transition-colors hover:text-white md:text-2xl"
          title={hero.credit.title}
          aria-label={hero.credit.title ? `Image source: ${hero.credit.title}` : hero.credit.label}
        >
          {hero.credit.label}
        </a>
      ) : null}
    </section>
  )
}

// "European Conference on Visual Information Processing" -> "European Conference on" / "Visual Information Processing"
function seriesFirstLine(name: string) {
  const i = name.indexOf(' on ')
  return i === -1 ? name : name.slice(0, i + 3)
}
function seriesSecondLine(name: string) {
  const i = name.indexOf(' on ')
  return i === -1 ? '' : name.slice(i + 4)
}
