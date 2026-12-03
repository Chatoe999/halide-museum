'use client'

import { useMuseumStore } from '@/lib/museum-store'

const NAV_ITEMS = [
  { href: '#exhibitions', label: 'Exhibitions' },
  { href: '#photographers', label: 'Photographers' },
  { href: '#themes', label: 'Themes' },
  { href: '#prints', label: 'Print Sales' },
]

export function SiteHeader() {
  const grainEnabled = useMuseumStore((s) => s.grainEnabled)
  const toggleGrain = useMuseumStore((s) => s.toggleGrain)
  const activeExhibitionSlug = useMuseumStore((s) => s.activeExhibitionSlug)
  const closeExhibition = useMuseumStore((s) => s.closeExhibition)

  const scrollToSection = (href: string) => {
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, 120)
  }

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    if (activeExhibitionSlug) {
      closeExhibition()
      scrollToSection(href)
    } else {
      scrollToSection(href)
    }
  }

  const handleHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (activeExhibitionSlug) closeExhibition()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-[80] text-white mix-blend-difference">
      <div className="flex h-16 items-center justify-between gap-4 px-5 md:h-20 md:px-10">
        <a
          href="#top"
          onClick={handleHome}
          aria-label="HALIDE Museum of Photography — home"
          className="flex min-h-[44px] items-center gap-3"
        >
          <span className="font-display text-2xl font-medium tracking-[0.18em] md:text-3xl">
            HALIDE
          </span>
          <span className="hidden text-[9px] uppercase tracking-[0.3em] text-white/70 sm:block">
            Museum of Photography
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="py-2 text-[11px] uppercase tracking-[0.28em] text-white/80 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleGrain}
          aria-pressed={grainEnabled}
          title="Toggle film grain"
          className="flex min-h-[44px] items-center gap-2.5 px-2 text-[10px] uppercase tracking-[0.3em] text-white/80 transition-colors hover:text-white"
        >
          <span>Grain</span>
          <span
            aria-hidden
            className={`h-1.5 w-1.5 rounded-full border transition-colors duration-300 ${
              grainEnabled ? 'border-white bg-white' : 'border-white/60 bg-transparent'
            }`}
          />
        </button>
      </div>

      <nav
        aria-label="Primary (compact)"
        className="flex items-center gap-6 overflow-x-auto px-5 pb-2 lg:hidden"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => handleNav(e, item.href)}
            className="whitespace-nowrap py-1 text-[10px] uppercase tracking-[0.25em] text-white/75 transition-colors hover:text-white"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
