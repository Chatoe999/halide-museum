'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { Work } from '@/lib/museum-types'
import { useMuseumStore } from '@/lib/museum-store'
import { formatDimensions } from '@/lib/museum-types'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const PX_PER_CM = 37.795 // 96 dpi — approximates true physical scale on screen

interface Snapshot {
  works: Work[]
  index: number
}

/**
 * Fullscreen presentation. Arrow keys browse, Esc closes, and while the
 * pointer is over the stage a custom cursor renders the physical print size
 * at scale — a frame outline sized to the real dimensions of the edition,
 * with a small label.
 */
export function Lightbox() {
  const lightbox = useMuseumStore((s) => s.lightbox)
  const closeLightbox = useMuseumStore((s) => s.closeLightbox)
  const stepLightbox = useMuseumStore((s) => s.stepLightbox)

  const [rendered, setRendered] = useState(false)
  const [visible, setVisible] = useState(false)
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null)
  const [hovered, setHovered] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // Mount / unmount with fade (all state updates deferred to animation frames)
  useEffect(() => {
    if (lightbox) {
      const raf = requestAnimationFrame(() => {
        setSnapshot({ works: lightbox.works, index: lightbox.index })
        setRendered(true)
        requestAnimationFrame(() => setVisible(true))
      })
      return () => cancelAnimationFrame(raf)
    }
    const raf = requestAnimationFrame(() => {
      setVisible(false)
      window.setTimeout(() => setRendered(false), 440)
    })
    return () => cancelAnimationFrame(raf)
  }, [lightbox])

  // Keyboard browsing + scroll lock
  useEffect(() => {
    if (!rendered) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      else if (e.key === 'ArrowRight') stepLightbox(1)
      else if (e.key === 'ArrowLeft') stepLightbox(-1)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [rendered, closeLightbox, stepLightbox])

  const work = snapshot ? snapshot.works[snapshot.index] : null

  const frame = useMemo(() => {
    if (!work || typeof window === 'undefined') {
      return { w: 320, h: 400, scaled: false }
    }
    const rawW = work.printWidthCm * PX_PER_CM
    const rawH = work.printHeightCm * PX_PER_CM
    const maxW = window.innerWidth * 0.6
    const maxH = window.innerHeight * 0.52
    const scale = Math.min(1, maxW / rawW, maxH / rawH)
    return { w: rawW * scale, h: rawH * scale, scaled: scale < 1 }
  }, [work])

  if (!rendered || !snapshot || !work) return null

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = overlayRef.current
    if (el) el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
  }

  const counter = `${String(snapshot.index + 1).padStart(2, '0')} / ${String(
    snapshot.works.length,
  ).padStart(2, '0')}`

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen view of ${work.title}`}
      className={`fixed inset-0 z-[120] bg-[#060606] text-white transition-opacity duration-[420ms] ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Top chrome */}
      <div className="absolute inset-x-0 top-0 z-20 flex h-16 items-center justify-between px-5 md:h-20 md:px-10">
        <span className="text-[11px] tracking-[0.35em] tabular-nums text-white/70">
          {counter}
        </span>
        <span className="hidden text-[10px] uppercase tracking-[0.3em] text-white/40 md:block">
          {work.photographer?.name}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={closeLightbox}
          aria-label="Close fullscreen view"
          className="flex h-11 w-11 items-center justify-center border border-white/30 transition-colors hover:bg-white hover:text-black"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {/* Stage — custom print-size cursor */}
      <div
        className="absolute inset-0 flex items-center justify-center px-6 md:cursor-none md:px-28"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          key={work.id}
          src={work.imageUrl}
          alt={`${work.title} (${work.year}) — ${work.medium} by ${work.photographer?.name ?? 'the artist'}`}
          className="animate-fade-up pointer-events-none max-h-[78vh] max-w-full object-contain"
          draggable={false}
        />

        {/* Print-size-at-scale cursor overlay */}
        <div
          ref={overlayRef}
          aria-hidden
          className={`pointer-events-none fixed left-0 top-0 z-10 transition-opacity duration-200 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 border border-white/50 bg-white/[0.05]"
            style={{ width: frame.w, height: frame.h }}
          />
          <div className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
          <div
            className="absolute -translate-x-1/2 whitespace-nowrap text-center"
            style={{ top: -(frame.h / 2 + 44) }}
          >
            <span className="inline-block bg-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white backdrop-blur-sm">
              {formatDimensions(work.printWidthCm, work.printHeightCm)}
            </span>
            <span className="mt-1 block text-[9px] uppercase tracking-[0.25em] text-white/50">
              {frame.scaled ? 'scaled to screen' : 'at scale · 96 dpi'}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <button
        type="button"
        onClick={() => stepLightbox(-1)}
        aria-label="Previous work"
        className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/30 transition-colors hover:bg-white hover:text-black md:left-8 md:h-14 md:w-14"
      >
        <ChevronLeft className="h-6 w-6" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => stepLightbox(1)}
        aria-label="Next work"
        className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/30 transition-colors hover:bg-white hover:text-black md:right-8 md:h-14 md:w-14"
      >
        <ChevronRight className="h-6 w-6" aria-hidden />
      </button>

      {/* Caption */}
      <div className="absolute inset-x-0 bottom-0 z-20 p-5 pb-6 text-center md:p-7">
        <p className="animate-fade-up font-display text-xl italic md:text-2xl" key={work.id}>
          {work.title}
        </p>
        <p className="mt-1.5 text-xs text-white/55">
          {work.year} · {work.medium}
          {work.locationNote ? ` · ${work.locationNote}` : ''}
          {` · ${formatDimensions(work.printWidthCm, work.printHeightCm)}`}
        </p>
      </div>
    </div>
  )
}
