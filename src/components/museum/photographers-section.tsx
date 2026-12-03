'use client'

import type { Photographer } from '@/lib/museum-types'

export function PhotographersSection({ photographers }: { photographers: Photographer[] }) {
  return (
    <section
      id="photographers"
      aria-label="Photographers"
      className="scroll-mt-24 border-t border-stone-200"
    >
      <div className="mx-auto max-w-screen-2xl px-6 py-20 md:px-10 md:py-28">
        <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-stone-500">
              (02) — Photographers
            </p>
            <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] md:text-6xl">
              Monographs
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-stone-500 md:text-right">
            The artists of the season, each represented by a single-author
            exhibition and a published monograph.
          </p>
        </header>

        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {photographers.map((p) => (
            <article key={p.slug} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
                <img
                  src={p.portraitUrl}
                  alt={`Portrait of photographer ${p.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-stone-950/75 p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400">
                    b. {p.born}, {p.nationality}
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed text-stone-200">
                    {p.bio}
                  </p>
                </div>
              </div>
              <div className="mt-5">
                <h3 className="font-display text-2xl font-normal">{p.name}</h3>
                <p className="mt-1 text-sm text-stone-500">
                  b. {p.born}, {p.nationality}
                </p>
                <div className="mt-4 border-t border-stone-200 pt-4">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400">
                    Monograph
                  </p>
                  <p className="mt-2 text-sm text-stone-700">
                    <span className="font-display text-base italic">
                      {p.monographTitle}
                    </span>
                    <span className="text-stone-500">
                      {' '}
                      — {p.monographPublisher}, {p.monographYear}
                    </span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
