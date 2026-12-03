'use client'

import { useState } from 'react'
import type { Exhibition } from '@/lib/museum-types'
import { useMuseumStore } from '@/lib/museum-store'
import { CinematicCycler, CyclerHud } from './cinematic-cycler'

export function Hero({ exhibition }: { exhibition: Exhibition }) {
  const openExhibition = useMuseumStore((s) => s.openExhibition)
  const openEssay = useMuseumStore((s) => s.openEssay)
  const [index, setIndex] = useState(0)

  const images = exhibition.works.map((w) => ({
    url: w.imageUrl,
    caption: `${w.title}, ${w.year}`,
  }))
  const current = exhibition.works[index]

  return (
    <section
      aria-label={`Featured exhibition: ${exhibition.title}`}
      className="relative h-[100svh] min-h-[600px] overflow-hidden bg-stone-950 text-white"
    >
      <CinematicCycler images={images} className="absolute inset-0" onIndexChange={setIndex} />

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/45"
      />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-8 p-6 pb-24 md:p-12 md:pb-28">
        <div className="max-w-4xl">
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/70">
            Current Exhibition — {exhibition.room}
          </p>
          <h1 className="mt-5 font-display text-6xl font-light leading-[0.95] sm:text-7xl lg:text-8xl">
            {exhibition.title}
          </h1>
          <p className="mt-5 text-sm text-white/75 md:text-base">
            {exhibition.subtitle} · {exhibition.startDate} — {exhibition.endDate}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openExhibition(exhibition.slug)}
              className="inline-flex h-12 items-center bg-white px-8 text-[11px] uppercase tracking-[0.25em] text-stone-950 transition-colors hover:bg-white/85"
            >
              Enter the Exhibition
            </button>
            <button
              type="button"
              onClick={() => openEssay(exhibition.slug)}
              className="inline-flex h-12 items-center border border-white/40 px-8 text-[11px] uppercase tracking-[0.25em] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Read the Curator&rsquo;s Essay
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 hidden md:block md:bottom-10 md:right-12">
        <CyclerHud
          total={images.length}
          index={index}
          caption={current ? `${current.title}, ${current.year}` : undefined}
          onSelect={setIndex}
        />
      </div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="text-[9px] uppercase tracking-[0.4em] text-white/50">Scroll</span>
        <span className="animate-scroll-cue block h-10 w-px bg-white/50" aria-hidden />
      </div>
    </section>
  )
}
