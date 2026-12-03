'use client'

import { useEffect, useState } from 'react'
import type { Exhibition } from '@/lib/museum-types'
import { useMuseumStore } from '@/lib/museum-store'
import { X } from 'lucide-react'

/**
 * "Read the curator's essay" — text panels fading in over 600ms.
 * Stays mounted briefly on close so the fade-out completes.
 */
export function EssayOverlay({ exhibitions }: { exhibitions: Exhibition[] }) {
  const essaySlug = useMuseumStore((s) => s.essaySlug)
  const closeEssay = useMuseumStore((s) => s.closeEssay)

  const [rendered, setRendered] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (essaySlug) {
      const raf = requestAnimationFrame(() => {
        setRendered(true)
        requestAnimationFrame(() => setVisible(true))
      })
      return () => cancelAnimationFrame(raf)
    }
    const raf = requestAnimationFrame(() => {
      setVisible(false)
      window.setTimeout(() => setRendered(false), 640)
    })
    return () => cancelAnimationFrame(raf)
  }, [essaySlug])

  // Esc to close + scroll lock while open
  useEffect(() => {
    if (!rendered) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEssay()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [rendered, closeEssay])

  if (!rendered) return null

  const exhibition = exhibitions.find((e) => e.slug === essaySlug)
  if (!exhibition) return null

  const paragraphs = exhibition.essay.split('\n\n')

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Curator's essay: ${exhibition.essayTitle}`}
      className={`fixed inset-0 z-[110] transition-opacity duration-[600ms] ease-out ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close essay"
        onClick={closeEssay}
        className="absolute inset-0 h-full w-full cursor-default bg-stone-950/85 backdrop-blur-sm"
      />

      {/* Paper panel */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 md:p-8">
        <div
          className={`pointer-events-auto relative max-h-[88vh] w-full max-w-2xl overflow-y-auto bg-stone-50 text-stone-900 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.6)] transition-all duration-[600ms] ease-out ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={closeEssay}
            aria-label="Close essay"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-stone-300 bg-stone-50 text-stone-600 transition-colors hover:border-stone-900 hover:text-stone-900"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>

          <div className="px-7 py-10 md:px-14 md:py-14">
            <p className="text-[10px] uppercase tracking-[0.35em] text-stone-400">
              Curator&rsquo;s Essay — {exhibition.title}
            </p>
            <h2 className="mt-4 font-display text-4xl font-light italic leading-tight md:text-5xl">
              {exhibition.essayTitle}
            </h2>
            <div className="mt-2 h-px w-16 bg-stone-900" aria-hidden />

            <div className="mt-8 space-y-7">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`font-display text-lg leading-loose text-stone-800 md:text-xl ${
                    i === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-normal first-letter:leading-[0.85]'
                      : ''
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>

            <footer className="mt-12 border-t border-stone-200 pt-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400">
                Written for the exhibition
              </p>
              <p className="mt-2 font-display text-xl italic">{exhibition.curator}</p>
              <p className="mt-1 text-xs text-stone-500">
                {exhibition.curator.startsWith('Dr.') ? 'Chief Curator' : 'Curator'}, HALIDE Museum of Photography
              </p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  )
}
