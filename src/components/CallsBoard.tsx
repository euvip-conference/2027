'use client'

import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import type { Call, CallSection } from '@/lib/types'
import { asset } from '@/lib/site'
import { DatesTable } from '@/components/ImportantDates'

const isTBC = (d: string) => d.trim().toUpperCase() === 'TBC'

function CompactCard({ call, onOpen }: { call: Call; onOpen: () => void }) {
  const tbc = isTBC(call.description)
  return (
    <div className="bg-container text-container-foreground flex min-h-44 w-full flex-col shadow-sm md:h-[340px]">
      <div className="px-6 pt-6">
        <h2 className="text-2xl leading-tight font-bold">{call.title}</h2>
      </div>
      <div className="text-md relative flex-1 overflow-hidden px-6 py-4 opacity-80">
        <p className={`whitespace-pre-line ${tbc ? 'line-clamp-5' : 'line-clamp-6'}`}>
          {tbc ? 'To be announced soon.' : call.description}
        </p>
        <div
          className="from-container via-container/80 pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t to-transparent"
          aria-hidden="true"
        />
      </div>
      {!tbc ? (
        <button
          type="button"
          onClick={onOpen}
          className="border-information hover:bg-container/80 text-md mt-auto flex w-full items-center justify-center gap-2 border-t px-6 py-4 font-semibold transition hover:cursor-pointer"
        >
          More details
          <ChevronDown className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  )
}

function SectionCard({ section }: { section: CallSection }) {
  const inner = (
    <>
      <h3 className="text-xl leading-tight font-bold">{section.title}</h3>
      {section.lead ? <p className="mt-4 text-lg opacity-90">{section.lead}</p> : null}
      {section.bullets?.length ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-lg opacity-90">
          {section.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      ) : null}
      {section.content ? <div className="mt-4 text-lg opacity-90">{section.content}</div> : null}
    </>
  )
  const cls = 'border-information bg-container text-container-foreground min-w-0 border p-6 shadow-sm'
  return section.href ? (
    <a href={section.href} className={`${cls} hover:bg-container/80 block transition`}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

function FocusCard({ call, onBack }: { call: Call; onBack: () => void }) {
  return (
    <div className="bg-container text-container-foreground w-full shadow-sm">
      <div className="px-6 pt-6">
        <button
          type="button"
          onClick={onBack}
          className="border-information bg-container hover:bg-container/80 inline-flex items-center gap-2 border px-4 py-2 text-sm font-semibold transition hover:cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <div className="mt-6">
          <h2 className="text-2xl leading-tight font-bold">{call.title}</h2>
          <p className="mt-3 text-lg whitespace-pre-line opacity-80">{call.description}</p>
          {call.pdf ? (
            <p className="mt-3 text-lg opacity-90">
              <a href={asset(call.pdf)} target="_blank" rel="noopener noreferrer" className="font-bold hover:underline">
                Download (PDF)
              </a>
            </p>
          ) : null}
        </div>
      </div>

      {call.dates?.length ? (
        <div className="px-6 pb-6">
          <DatesTable rows={call.dates} className="bg-background mx-auto mt-8 max-w-2xl shadow-md" />
        </div>
      ) : null}

      {call.sections?.length ? (
        <div className="px-6 pt-6 pb-6">
          {call.sectionsTitle ? <p className="mt-3 mb-6 text-lg opacity-80">{call.sectionsTitle}</p> : null}
          <div
            className={
              call.sectionsVertical ? 'grid grid-cols-1 gap-6' : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
            }
          >
            {call.sections.map((s) => (
              <SectionCard key={s.id} section={s} />
            ))}
          </div>
        </div>
      ) : (
        <div className="px-6 pt-2 pb-6" />
      )}

      {call.footer ? <div className="space-y-4 px-6 pb-8 text-lg opacity-90">{call.footer}</div> : null}
    </div>
  )
}

/** Grid of calls; a card opens in place and is addressable as /calls/#<id> (2026 behaviour). */
export function CallsBoard({ calls }: { calls: Call[] }) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const active = activeId ? calls.find((c) => c.id === activeId) : null

  useEffect(() => {
    const valid = new Set(calls.map((c) => c.id))
    const sync = () => {
      const hash = decodeURIComponent(window.location.hash.replace(/^#/, ''))
      setActiveId(hash && valid.has(hash) ? hash : null)
    }
    sync()
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [calls])

  const open = useCallback((id: string) => {
    window.history.pushState(null, '', `#${encodeURIComponent(id)}`)
    setActiveId(id)
    window.scrollTo({ top: 0 })
  }, [])

  const close = useCallback(() => {
    window.history.pushState(null, '', window.location.pathname + window.location.search)
    setActiveId(null)
  }, [])

  return (
    <div className="py-10">
      {active ? (
        <div className="mx-auto max-w-7xl px-0 md:px-4">
          <FocusCard call={active} onBack={close} />
        </div>
      ) : (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {calls.map((c) => (
            <CompactCard key={c.id} call={c} onOpen={() => open(c.id)} />
          ))}
        </div>
      )}
    </div>
  )
}
