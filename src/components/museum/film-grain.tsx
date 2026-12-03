'use client'

import { useEffect } from 'react'
import { useMuseumStore } from '@/lib/museum-store'

const NOISE_URL =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"

/**
 * Site-wide, toggleable film-grain overlay. Blends over everything —
 * including the lightbox — for an analogue, gallery-print feel.
 */
export function FilmGrain() {
  const grainEnabled = useMuseumStore((s) => s.grainEnabled)
  const setGrain = useMuseumStore((s) => s.setGrain)

  useEffect(() => {
    const stored = window.localStorage.getItem('halide:grain')
    if (stored !== null) setGrain(stored === 'true')
  }, [setGrain])

  useEffect(() => {
    window.localStorage.setItem('halide:grain', String(grainEnabled))
  }, [grainEnabled])

  if (!grainEnabled) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[150] overflow-hidden mix-blend-overlay"
    >
      <div
        className="animate-grain motion-reduce:animate-none absolute -left-full -top-full h-[300%] w-[300%] opacity-[0.055]"
        style={{ backgroundImage: `url("${NOISE_URL}")` }}
      />
    </div>
  )
}
