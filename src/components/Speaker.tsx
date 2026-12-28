'use client'

import { useId, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { Speaker as SpeakerT } from '@/lib/types'
import { asset } from '@/lib/site'

function preview(text: string, max: number) {
  const clean = text.trim().replace(/\s+/g, ' ')
  if (clean.length <= max) return { full: clean, short: clean, cut: false }
  const sliced = clean.slice(0, max).replace(/\s+\S*$/, '')
  return { full: clean, short: `${sliced}…`, cut: true }
}

function MoreText({ text, max }: { text: string; max: number }) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const p = preview(text, max)
  return (
    <>
      <p id={id} className="text-container-foreground/70 text-md">
        {open ? p.full : p.short}
      </p>
      {p.cut ? (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="text-container-foreground/80 mt-2 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-sm py-1 text-sm font-semibold transition hover:bg-gray-50"
        >
          {open ? 'Show less' : 'Show more'}
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      ) : null}
    </>
  )
}

export function Speaker({ speaker }: { speaker: SpeakerT }) {
  const { name, affiliation, country, imageUrl, profileUrl, talkTitle, talkAbstract, bio } = speaker
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

  return (
    <div className="bg-container text-container-foreground flex w-full flex-col gap-6 rounded-xs border border-gray-200 p-6 shadow-sm md:flex-row">
      <div className="flex flex-col items-center md:w-1/4">
        <div className="bg-background relative mb-4 h-36 w-36 overflow-hidden rounded-md shadow-sm md:h-40 md:w-40">
          {imageUrl ? (
            <img src={asset(imageUrl)} alt={name} className="h-full w-full object-cover object-[50%_20%]" loading="lazy" />
          ) : (
            <span className="text-container-foreground/50 flex h-full w-full items-center justify-center text-4xl font-bold">
              {initials}
            </span>
          )}
        </div>
        {profileUrl ? (
          <a href={profileUrl} target="_blank" rel="noopener noreferrer">
            <h3 className="mb-1 text-center text-lg font-semibold hover:underline">{name}</h3>
          </a>
        ) : (
          <h3 className="mb-1 text-center text-lg font-semibold">{name}</h3>
        )}
        <p className="text-center text-sm text-gray-600">{affiliation}</p>
        {country ? <p className="text-center text-sm text-gray-600">{country}</p> : null}
      </div>

      <div className="flex flex-1 flex-col justify-center md:w-3/4">
        {talkTitle ? (
          <>
            <h3 className="mb-1 text-xl font-bold md:text-2xl">{talkTitle}</h3>
            {talkAbstract ? <MoreText text={talkAbstract} max={360} /> : null}
          </>
        ) : (
          <div className="text-lg text-gray-500 italic">Talk title to be announced.</div>
        )}
        {bio ? (
          <>
            <h3 className="mt-6 mb-1 text-xl font-bold md:text-2xl">Biography</h3>
            <MoreText text={bio} max={260} />
          </>
        ) : null}
      </div>
    </div>
  )
}
