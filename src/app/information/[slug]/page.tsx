import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageBanner } from '@/components/PageBanner'
import { Prose } from '@/components/Prose'
import { TBA } from '@/components/TBA'
import { authorsPages } from '@/content/authors'
import { site } from '@/lib/site'

export function generateStaticParams() {
  return authorsPages.length ? authorsPages.map((p) => ({ slug: p.slug })) : [{ slug: '_' }]
}
export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = authorsPages.find((x) => x.slug === slug)
  return { title: p?.title ?? 'For Authors', alternates: { canonical: `/information/${slug}/` } }
}

export default async function AuthorsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = authorsPages.find((x) => x.slug === slug)
  if (!page) {
    if (slug === '_') return <PageBanner title="For Authors" image={site.banners.authors} />
    notFound()
  }
  return (
    <>
      <PageBanner title={page.title} image={site.banners.authors} />
      <div className="mx-auto w-full max-w-7xl px-6 py-10 md:px-8">
        {page.body ? <Prose>{page.body}</Prose> : <TBA />}
      </div>
    </>
  )
}
