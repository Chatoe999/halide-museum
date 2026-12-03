'use client'

import { useEffect, useState } from 'react'

export interface CycleImage {
  url: string
  caption?: string
}

/**
 * Auto-cycling hero with long cinematic cross-dissolves (2.2s) and a slow
 * Ken Burns drift on every layer. Reports the active index so overlays
 * (captions, counters) can stay in sync.
 */
export function CinematicCycler({
  images,
  intervalMs = 6200,
  onIndexChange,
  className = '',
}: {
  images: CycleImage[]
  intervalMs?: number
  onIndexChange?: (index: number) => void
  className?: string
}) {
  const [index, setIndex] = useState(0)
  const imageKey = images.map((i) => i.url).join('|')

  useEffect(() => {
    if (images.length <= 1) return
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % images.length)
    }, intervalMs)
    return () => clearInterval(t)
  }, [images.length, intervalMs])

  // Preload every frame so dissolves never flash while an image loads
  useEffect(() => {
    imageKey.split('|').forEach((url) => {
      const pre = new window.Image()
      pre.src = url
    })
  }, [imageKey])

  useEffect(() => {
    onIndexChange?.(index)
  }, [index, onIndexChange])

  return (
    <div className={`relative h-full w-full ${className}`} role="presentation">
      {images.map((img, i) => (
        <div
          key={`${img.url}-${i}`}
          aria-hidden={i !== index}
          className="absolute inset-0 transition-opacity ease-in-out duration-[2200ms]"
          style={{ opacity: i === index ? 1 : 0 }}
        >
          <img
            src={img.url}
            alt={img.caption ?? 'Exhibition photograph'}
            className="animate-kenburns motion-reduce:animate-none h-full w-full object-cover"
            draggable={false}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}
    </div>
  )
}

/**
 * Small HUD synced to a cycler: numeric counter, thin line indicators and the
 * caption of the current photograph.
 */
export function CyclerHud({
  total,
  index,
  caption,
  onSelect,
  className = '',
}: {
  total: number
  index: number
  caption?: string
  onSelect?: (index: number) => void
  className?: string
}) {
  return (
    <div className={`flex flex-col items-end gap-3 ${className}`}>
      {caption ? (
        <p
          key={index}
          className="animate-fade-up max-w-[240px] text-right text-[11px] leading-relaxed text-white/75"
        >
          {caption}
        </p>
      ) : null}
      <div className="flex items-center gap-3">
        <span className="text-[10px] tracking-[0.3em] text-white/70 tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="flex items-center gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show photograph ${i + 1}`}
              onClick={() => onSelect?.(i)}
              className={`h-[2px] w-6 transition-colors duration-700 ${
                i === index ? 'bg-white' : 'bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </span>
      </div>
    </div>
  )
}
