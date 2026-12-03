'use client'

import { useState } from 'react'
import type { PrintWork } from '@/lib/museum-types'
import { useMuseumStore } from '@/lib/museum-store'
import { formatDimensions, formatEdition, formatPrice } from '@/lib/museum-types'
import { InquiryDialog } from './inquiry-dialog'
import { Frame } from 'lucide-react'

export function PrintsSection({ prints }: { prints: PrintWork[] }) {
  const openLightbox = useMuseumStore((s) => s.openLightbox)
  const [inquiryWork, setInquiryWork] = useState<PrintWork | null>(null)

  return (
    <section
      id="prints"
      aria-label="Print sales"
      className="scroll-mt-24 border-t border-stone-200"
    >
      <div className="mx-auto max-w-screen-2xl px-6 py-20 md:px-10 md:py-28">
        <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-stone-500">
              (04) — Print Sales
            </p>
            <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] md:text-6xl">
              Limited Editions
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-stone-500 md:text-right">
            Archival prints, numbered and certificate-accompanied. Hover any
            edition to preview it framed.
          </p>
        </header>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 xl:grid-cols-4">
          {prints.map((work, i) => {
            const price = formatPrice(work.price)
            const edition = formatEdition(work)
            return (
              <article key={work.id} className="group">
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${work.title} fullscreen`}
                  onClick={() => openLightbox(prints, i)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      openLightbox(prints, i)
                    }
                  }}
                  className="relative cursor-zoom-in bg-stone-100 p-7 outline-none transition-colors focus-visible:bg-stone-200/70 md:p-9"
                >
                  {/* Faux-frame preview, revealed on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-4 top-4 bottom-4 border-[12px] border-[#181512] opacity-0 shadow-[0_35px_80px_-24px_rgba(24,21,18,0.55)] transition-all duration-500 ease-out scale-95 group-hover:opacity-100 group-hover:scale-100 md:inset-x-6 md:top-6 md:bottom-6"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-4 top-4 bottom-4 opacity-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)] transition-opacity duration-500 group-hover:opacity-100 md:inset-x-6 md:top-6 md:bottom-6"
                  />
                  <div
                    className="relative w-full overflow-hidden"
                    style={{ aspectRatio: work.aspect }}
                  >
                    <img
                      src={work.imageUrl}
                      alt={`${work.title} — limited edition print by ${work.photographer?.name ?? 'the artist'}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="pointer-events-none absolute inset-x-7 -bottom-9 text-center text-[9px] uppercase tracking-[0.3em] text-stone-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:inset-x-9">
                    <Frame className="mr-1 inline h-3 w-3 -translate-y-px" aria-hidden />
                    Preview framed — {formatDimensions(work.printWidthCm, work.printHeightCm)}
                  </p>
                </div>

                <div className="mt-6 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl italic leading-tight">
                      {work.title}
                    </h3>
                    <p className="mt-1 text-sm text-stone-500">
                      {work.photographer?.name}, {work.year}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-stone-500">
                      {formatDimensions(work.printWidthCm, work.printHeightCm)}
                      {edition ? ` · ${edition}` : ''}
                      {work.editionAvailable != null
                        ? ` · ${work.editionAvailable} available`
                        : ''}
                    </p>
                    {work.exhibition ? (
                      <p className="mt-1 text-[11px] italic text-stone-400">
                        From “{work.exhibition.title}”
                      </p>
                    ) : null}
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm tabular-nums text-stone-900">
                      {price ?? 'Price on request'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setInquiryWork(work)}
                      className="mt-3 inline-flex h-10 items-center border border-stone-900 px-5 text-[10px] uppercase tracking-[0.25em] transition-colors hover:bg-stone-900 hover:text-white"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <InquiryDialog work={inquiryWork} onClose={() => setInquiryWork(null)} />
    </section>
  )
}
