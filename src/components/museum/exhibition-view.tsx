'use client'

import { useState } from 'react'
import type { Exhibition } from '@/lib/museum-types'
import { useMuseumStore } from '@/lib/museum-store'
import { CinematicCycler, CyclerHud } from './cinematic-cycler'
import { ArrowLeft, ArrowDown } from 'lucide-react'

export function ExhibitionView({ exhibition }: { exhibition: Exhibition }) {
  const closeExhibition = useMuseumStore((s) => s.closeExhibition)
  const openEssay = useMuseumStore((s) => s.openEssay)
  const openLightbox = useMuseumStore((s) => s.openLightbox)
  const [index, setIndex] = useState(0)

  const images = exhibition.works.map((w) => ({
    url: w.imageUrl,
    caption: `${w.title}, ${w.year}`,
  }))
  const current = exhibition.works[index]
  const statusLabel = exhibition.status === 'now' ? 'Now on view' : `Opens ${exhibition.startDate}`

  const scrollToWorks = () => {
    document.querySelector('#exhibition-works')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleBack = () => {
    closeExhibition()
    window.setTimeout(() => {
      document.querySelector('#exhibitions')?.scrollIntoView({ behavior: 'smooth' })
    }, 120)
  }

  return (
    <article aria-label={`Exhibition: ${exhibition.title}`}>
      {/* ---------- Hero: auto-cycling, cinematic dissolves ---------- */}
      <section
        aria-label={`${exhibition.title} — exhibition introduction`}
        className="relative h-[76svh] min-h-[560px] overflow-hidden bg-stone-950 text-white"
      >
        <CinematicCycler images={images} className="absolute inset-0" onIndexChange={setIndex} />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/40"
        />

        <button
          type="button"
          onClick={handleBack}
          className="absolute left-5 top-24 z-10 inline-flex min-h-[44px] items-center gap-2.5 pr-4 text-[11px] uppercase tracking-[0.3em] text-white/80 transition-colors hover:text-white md:left-10"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All Exhibitions
        </button>

        <div className="absolute inset-x-0 bottom-0 p-6 pb-20 md:p-12 md:pb-24">
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/70">
            {statusLabel} — {exhibition.room}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-light leading-[0.95] sm:text-6xl lg:text-7xl">
            {exhibition.title}
          </h1>
          <p className="mt-4 text-sm text-white/75 md:text-base">
            {exhibition.subtitle} · {exhibition.startDate} — {exhibition.endDate}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openEssay(exhibition.slug)}
              className="inline-flex h-12 items-center bg-white px-7 text-[11px] uppercase tracking-[0.25em] text-stone-950 transition-colors hover:bg-white/85"
            >
              Read the Curator&rsquo;s Essay
            </button>
            <button
              type="button"
              onClick={scrollToWorks}
              className="inline-flex h-12 items-center gap-2.5 border border-white/40 px-7 text-[11px] uppercase tracking-[0.25em] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              View the Works
              <ArrowDown className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden md:block md:bottom-10 md:right-12">
          <CyclerHud
            total={images.length}
            index={index}
            caption={current ? `${current.title}, ${current.year}` : undefined}
            onSelect={setIndex}
          />
        </div>
      </section>

      {/* ---------- Introduction ---------- */}
      <section className="mx-auto grid max-w-screen-2xl gap-10 px-6 py-16 md:grid-cols-12 md:px-10 md:py-24">
        <aside className="md:col-span-4 lg:col-span-3">
          <dl className="space-y-5 text-sm">
            {[
              ['Photographer', exhibition.photographer?.name ?? '—'],
              ['Curator', exhibition.curator],
              ['Room', exhibition.room],
              ['Dates', `${exhibition.startDate} — ${exhibition.endDate}`],
              ['Admission', 'Included with museum entry'],
            ].map(([dt, dd]) => (
              <div key={dt}>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-stone-400">
                  {dt}
                </dt>
                <dd className="mt-1 text-stone-800">{dd}</dd>
              </div>
            ))}
          </dl>
        </aside>
        <div className="md:col-span-8 lg:col-span-9">
          <p className="max-w-3xl font-display text-2xl font-light leading-relaxed text-stone-800 md:text-[26px]">
            {exhibition.summary}
          </p>
          <button
            type="button"
            onClick={() => openEssay(exhibition.slug)}
            className="mt-9 inline-flex min-h-[44px] flex-wrap items-center gap-x-3 gap-y-1 border border-stone-900 px-6 py-3 text-[11px] uppercase tracking-[0.25em] transition-colors hover:bg-stone-900 hover:text-white"
          >
            Read the Curator&rsquo;s Essay
            <span className="font-display text-sm normal-case italic tracking-normal opacity-80">
              “{exhibition.essayTitle}”
            </span>
          </button>
        </div>
      </section>

      {/* ---------- Works ---------- */}
      <section
        id="exhibition-works"
        aria-label="Works in the exhibition"
        className="mx-auto max-w-screen-2xl scroll-mt-24 px-6 pb-24 md:px-10 md:pb-32"
      >
        <div className="flex flex-col justify-between gap-3 border-t border-stone-200 pt-10 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-light md:text-4xl">
              Works in the Exhibition
            </h2>
            <p className="mt-2 text-sm text-stone-500">
              {exhibition.works.length} photographs, hung in sequence
            </p>
          </div>
          <p className="text-xs leading-relaxed text-stone-400 md:text-right">
            Click any work for fullscreen presentation —
            <br className="hidden md:block" /> browse with the arrow keys.
          </p>
        </div>

        <div className="mt-12 columns-1 gap-8 sm:columns-2">
          {exhibition.works.map((w, i) => (
            <figure
              key={w.id}
              className="group mb-10 break-inside-avoid cursor-zoom-in"
              onClick={() => openLightbox(exhibition.works, i)}
            >
              <div
                className="relative overflow-hidden bg-stone-100"
                style={{ aspectRatio: w.aspect }}
              >
                <img
                  src={w.imageUrl}
                  alt={`${w.title} (${w.year}) — ${w.medium} by ${w.photographer?.name ?? 'the artist'}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden
                  className="absolute right-3 top-3 bg-stone-950/70 px-2 py-1 text-[10px] tracking-[0.25em] text-white tabular-nums"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-display text-lg italic leading-snug text-stone-900">
                  {w.title}
                </span>
                <span className="whitespace-nowrap text-xs tabular-nums text-stone-500">
                  {w.printWidthCm} × {w.printHeightCm} cm
                </span>
              </figcaption>
              <p className="mt-1 text-xs text-stone-500">
                {w.year} · {w.medium}
                {w.locationNote ? ` · ${w.locationNote}` : ''}
              </p>
            </figure>
          ))}
        </div>
      </section>
    </article>
  )
}
