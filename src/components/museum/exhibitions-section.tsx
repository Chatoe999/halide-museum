'use client'

import type { Exhibition } from '@/lib/museum-types'
import { useMuseumStore } from '@/lib/museum-store'
import { ArrowRight } from 'lucide-react'

export function ExhibitionsSection({ exhibitions }: { exhibitions: Exhibition[] }) {
  const openExhibition = useMuseumStore((s) => s.openExhibition)

  return (
    <section
      id="exhibitions"
      aria-label="Exhibitions"
      className="scroll-mt-24 border-t border-stone-200"
    >
      <div className="mx-auto max-w-screen-2xl px-6 py-20 md:px-10 md:py-28">
        <header>
          <p className="text-[11px] uppercase tracking-[0.35em] text-stone-500">
            (01) — Exhibitions
          </p>
          <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] md:text-6xl">
            Curated Photography Shows
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-500">
            Single-author exhibitions and themed surveys, staged across the
            museum&rsquo;s four galleries. Each show is accompanied by a
            curator&rsquo;s essay.
          </p>
        </header>

        <div className="mt-14">
          {exhibitions.map((ex, i) => {
            const cover = ex.works[0]
            const statusLabel =
              ex.status === 'now' ? 'Now on view' : `Opens ${ex.startDate}`
            return (
              <article
                key={ex.slug}
                role="button"
                tabIndex={0}
                aria-label={`Open exhibition ${ex.title}`}
                onClick={() => openExhibition(ex.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openExhibition(ex.slug)
                  }
                }}
                className="group grid cursor-pointer grid-cols-1 gap-7 border-t border-stone-200 py-12 outline-none transition-colors first:border-t-0 first:pt-0 focus-visible:bg-stone-100/60 md:grid-cols-12 md:gap-10 md:py-16"
              >
                <div
                  className={`md:col-span-5 lg:col-span-5 ${
                    i % 2 === 1 ? 'md:order-2' : ''
                  }`}
                >
                  <div
                    className="relative w-full overflow-hidden bg-stone-100"
                    style={{ aspectRatio: cover?.aspect ?? '3/2' }}
                  >
                    <img
                      src={cover?.imageUrl ?? ''}
                      alt={`${cover?.title ?? ex.title} — photograph by ${ex.photographer?.name ?? 'the artist'}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-center md:col-span-7 ${
                    i % 2 === 1 ? 'md:order-1' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.3em] text-stone-500">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <span
                      className={
                        ex.status === 'now'
                          ? 'bg-stone-900 px-2.5 py-1 text-[10px] tracking-[0.25em] text-white'
                          : 'border border-stone-300 px-2.5 py-1 text-[10px] tracking-[0.25em]'
                      }
                    >
                      {statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-4xl font-light leading-none md:text-5xl">
                    {ex.title}
                  </h3>
                  <p className="mt-3 text-sm text-stone-500">{ex.subtitle}</p>
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-stone-600 line-clamp-3">
                    {ex.summary}
                  </p>
                  <p className="mt-6 text-xs tracking-wide text-stone-500">
                    {ex.startDate} — {ex.endDate} · {ex.room}
                  </p>
                  <p className="mt-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-stone-900">
                    View Exhibition
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
