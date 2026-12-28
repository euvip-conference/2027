import type { ReactNode } from 'react'
import { asset } from '@/lib/site'

/**
 * Small Markdown reader for the texts edited online: paragraphs, ### headings, "-" and "1." lists,
 * **bold**, *italic*, [links](https://...) and plain web addresses. Anything else is shown as plain text (no raw HTML).
 * Links that start with "/" point inside this site; other sites and PDF files open in a new tab.
 */

const INLINE = /\\([\\`*_{}[\]()#+\-.!~>|])|\[((?:\\.|[^\]\\])+)\]\(\s*<?([^\s)>]+)>?(?:\s+"[^"]*")?\s*\)|(\*\*|__)(?=\S)([\s\S]+?\S|\S)\4|([*_])(?=\S)([\s\S]+?\S|\S)\6|<?(https?:\/\/[^\s<>]*[^\s<>.,;:!?)'\"])>?/

function safeHref(url: string): string | null {
  if (/^https?:\/\//i.test(url) || /^mailto:/i.test(url) || url.startsWith('#')) return url
  if (url.startsWith('/') && !url.startsWith('//')) return asset(url)
  return null
}

function inline(text: string, linkClassName?: string): ReactNode[] {
  const out: ReactNode[] = []
  let rest = text
  let key = 0
  for (let m = INLINE.exec(rest); m; m = INLINE.exec(rest)) {
    // "_" or "*" inside a word (file_name, 2*3) is not emphasis
    const mark = m[4] ?? m[6]
    if (mark?.startsWith('_') && /\w/.test(rest[m.index - 1] ?? '')) {
      const end = m.index + mark.length
      out.push(rest.slice(0, end))
      rest = rest.slice(end)
      continue
    }
    if (m.index) out.push(rest.slice(0, m.index))
    if (m[1]) out.push(m[1])
    else if (m[2]) {
      const href = safeHref(m[3])
      const label = inline(m[2], linkClassName)
      const newTab = /^https?:\/\//i.test(m[3]) || /\.pdf$/i.test(m[3])
      out.push(
        href ? (
          <a key={key++} className={linkClassName} href={href} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {label}
          </a>
        ) : (
          <span key={key++}>{label}</span>
        ),
      )
    } else if (m[8]) {
      const url = m[8].replace(/\\([_*~&])/g, '$1')
      out.push(
        <a key={key++} className={linkClassName} href={url} target="_blank" rel="noopener noreferrer">
          {url}
        </a>,
      )
    } else if (m[5]) out.push(<strong key={key++}>{inline(m[5], linkClassName)}</strong>)
    else out.push(<em key={key++}>{inline(m[7], linkClassName)}</em>)
    rest = rest.slice(m.index + m[0].length)
  }
  if (rest) out.push(rest)
  return out
}

const blocks = (text: string) =>
  text
    .replace(/\r\n?/g, '\n')
    .trim()
    .split(/\n[ \t]*\n+/)
    .filter((b) => b.trim())

/** One running text; blank lines become line breaks. For places that already are a paragraph. */
export function InlineMarkdown({ text, linkClassName }: { text: string; linkClassName?: string }) {
  return (
    <>
      {blocks(text).map((b, i) => (
        <span key={i} className={i ? 'mt-3 block' : undefined}>
          {inline(b.replace(/\s*\n\s*/g, ' '), linkClassName)}
        </span>
      ))}
    </>
  )
}

/** Paragraphs, headings and lists. Use inside <Prose>. */
export function Markdown({ text }: { text: string }) {
  const out: ReactNode[] = []
  let list: { ordered: boolean; items: string[] } | null = null
  const flush = () => {
    if (!list) return
    const items = list.items.map((t, i) => <li key={i}>{inline(t)}</li>)
    out.push(list.ordered ? <ol key={out.length}>{items}</ol> : <ul key={out.length}>{items}</ul>)
    list = null
  }
  for (const block of blocks(text)) {
    let para: string[] = []
    const endPara = () => {
      if (para.length) out.push(<p key={out.length}>{inline(para.join(' '))}</p>)
      para = []
    }
    let startsBlock = true
    for (const line of block.split('\n')) {
      const h = /^#{1,6}\s+(.*)$/.exec(line)
      const li = /^\s*(?:[-*+]|(\d+)[.)])\s+(.*)$/.exec(line)
      if (h) {
        endPara()
        flush()
        out.push(<h3 key={out.length}>{inline(h[1])}</h3>)
      } else if (li) {
        endPara()
        const ordered = Boolean(li[1])
        if (list && (list as { ordered: boolean }).ordered !== ordered) flush()
        list ??= { ordered, items: [] }
        list.items.push(li[2])
      } else if (list && !startsBlock) {
        ;(list as { items: string[] }).items[(list as { items: string[] }).items.length - 1] += ` ${line.trim()}`
      } else {
        flush()
        para.push(line.trim())
      }
      startsBlock = false
    }
    endPara()
  }
  flush()
  return <>{out}</>
}
