'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { MuseumData } from '@/lib/museum-types'
import { useMuseumStore } from '@/lib/museum-store'
import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'
import { FilmGrain } from './film-grain'
import { Hero } from './hero'
import { ExhibitionsSection } from './exhibitions-section'
import { PhotographersSection } from './photographers-section'
import { ThemesSection } from './themes-section'
import { PrintsSection } from './prints-section'
import { ExhibitionView } from './exhibition-view'
import { Lightbox } from './lightbox'
import { EssayOverlay } from './essay-overlay'

function LoadingState() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-stone-50">
      <p className="animate-pulse font-display text-3xl font-light tracking-[0.3em]">
        HALIDE
      </p>
      <p className="text-[10px] uppercase tracking-[0.35em] text-stone-400">
        Preparing the galleries
      </p>
      <span className="animate-pulse block h-px w-24 bg-stone-300" aria-hidden />
    </div>
  )
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-stone-50 px-6 text-center">
      <p className="font-display text-3xl font-light">The galleries are being re-hung</p>
      <p className="max-w-sm text-sm leading-relaxed text-stone-500">
        We could not load the collection. Please check your connection and try
        again.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex h-12 items-center border border-stone-900 px-8 text-[11px] uppercase tracking-[0.25em] transition-colors hover:bg-stone-900 hover:text-white"
      >
        Try again
      </button>
    </div>
  )
}

export function MuseumApp() {
  const [data, setData] = useState<MuseumData | null>(null)
  const [failed, setFailed] = useState(false)

  const activeExhibitionSlug = useMuseumStore((s) => s.activeExhibitionSlug)
  const lightbox = useMuseumStore((s) => s.lightbox)
  const essaySlug = useMuseumStore((s) => s.essaySlug)

  const load = useCallback(async () => {
    setFailed(false)
    try {
      const res = await fetch('/api/museum')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = (await res.json()) as MuseumData
      setData(json)
    } catch {
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  // Scroll to top when opening an exhibition page
  useEffect(() => {
    if (activeExhibitionSlug) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [activeExhibitionSlug])

  const exhibition = useMemo(() => {
    if (!data || !activeExhibitionSlug) return null
    return data.exhibitions.find((e) => e.slug === activeExhibitionSlug) ?? null
  }, [data, activeExhibitionSlug])

  const allWorks = useMemo(
    () => (data ? data.exhibitions.flatMap((e) => e.works) : []),
    [data],
  )

  if (!data) return failed ? <ErrorState onRetry={load} /> : <LoadingState />

  return (
    <div id="top" className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <SiteHeader />
      <FilmGrain />

      <main className="flex-1">
        {exhibition ? (
          <ExhibitionView exhibition={exhibition} />
        ) : (
          <>
            <Hero exhibition={data.exhibitions.find((e) => e.featured) ?? data.exhibitions[0]} />
            <ExhibitionsSection exhibitions={data.exhibitions} />
            <PhotographersSection photographers={data.photographers} />
            <ThemesSection works={allWorks} />
            <PrintsSection prints={data.prints} />
          </>
        )}
      </main>

      <SiteFooter />

      <Lightbox />
      <EssayOverlay exhibitions={data.exhibitions} />

      {/* Lightbox and essay overlays hidden from screen readers while closed */}
      <span className="sr-only" aria-live="polite">
        {lightbox ? 'Fullscreen presentation open' : essaySlug ? 'Curator essay open' : ''}
      </span>
    </div>
  )
}
