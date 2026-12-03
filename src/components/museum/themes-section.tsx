'use client'

import { useMemo, useState } from 'react'
import type { ThemeSlug, Work } from '@/lib/museum-types'
import { useMuseumStore } from '@/lib/museum-store'
import { THEMES } from '@/lib/museum-theme'
import { X } from 'lucide-react'

export function ThemesSection({ works }: { works: Work[] }) {
  const [openTheme, setOpenTheme] = useState<ThemeSlug | null>(null)
  const openLightbox = useMuseumStore((s) => s.openLightbox)

  const byTheme = useMemo(() => {
    const map = new Map<ThemeSlug, Work[]>()
    for (const t of THEMES) map.set(t.slug, [])
    for (const w of works) {
      const list = map.get(w.theme)
      if (list) list.push(w)
    }
    return map
  }, [works])

  const activeMeta = THEMES.find((t) => t.slug === openTheme)
  const activeWorks = openTheme ? (byTheme.get(openTheme) ?? []) : []

  return (
    <section
      id="themes"
      aria-label="Themes"
      className="scroll-mt-24 border-t border-stone-200"
    >
      <div className="mx-auto max-w-screen-2xl px-6 py-20 md:px-10 md:py-28">
        <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-stone-500">
              (03) — Themes
            </p>
            <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] md:text-6xl">
              Four Ways of Seeing
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-stone-500 md:text-right">
            The collection, arranged by sensibility. Select a theme to browse
            the hang.
          </p>
        </header>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {THEMES.map((t) => {
            const themeWorks = byTheme.get(t.slug) ?? []
            const cover = themeWorks[0]?.imageUrl ?? ''
            const isActive = openTheme === t.slug
            return (
              <button
                key={t.slug}
                type="button"
                aria-expanded={isActive}
                aria-controls={`theme-panel-${t.slug}`}
                onClick={() => setOpenTheme(isActive ? null : t.slug)}
                className="group relative aspect-[4/5] overflow-hidden bg-stone-200 text-left outline-none ring-stone-900 transition-shadow focus-visible:ring-1"
              >
                {cover ? (
                  <img
                    src={cover}
                    alt={`${t.name} — theme overview photograph`}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                      isActive ? 'scale-[1.04]' : ''
                    }`}
                  />
                ) : null}
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />
                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5 text-white">
                  <span className="font-display text-2xl font-light md:text-3xl">
                    {t.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-white/70">
                    {themeWorks.length} works
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <div
          id={`theme-panel-${activeMeta?.slug ?? ''}`}
          aria-live="polite"
          className={activeMeta ? 'mt-8 animate-fade-up' : 'mt-8'}
        >
          {activeMeta ? (
            <div className="border border-stone-200 bg-stone-100/70 p-5 md:p-8">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-display text-3xl font-light">
                    {activeMeta.name}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-500">
                    {activeMeta.blurb}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenTheme(null)}
                  aria-label={`Close ${activeMeta.name} panel`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-stone-300 text-stone-600 transition-colors hover:border-stone-900 hover:text-stone-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-8 flex snap-x gap-5 overflow-x-auto pb-3">
                {activeWorks.map((w, i) => (
                  <figure
                    key={w.id}
                    className="group w-56 shrink-0 cursor-zoom-in snap-start md:w-72"
                    onClick={() => openLightbox(activeWorks, i)}
                  >
                    <div
                      className="relative overflow-hidden bg-stone-200"
                      style={{ aspectRatio: w.aspect }}
                    >
                      <img
                        src={w.imageUrl}
                        alt={`${w.title} — photograph by ${w.photographer?.name ?? 'the artist'}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="mt-3">
                      <p className="font-display text-lg italic leading-tight">
                        {w.title}
                      </p>
                      <p className="mt-1 text-xs text-stone-500">
                        {w.photographer?.name} · {w.year}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
