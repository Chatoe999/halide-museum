import { MUSEUM } from '@/lib/museum-theme'

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-stone-950 text-stone-300">
      <div className="mx-auto grid max-w-screen-2xl gap-12 px-6 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="font-display text-4xl font-light tracking-[0.15em] text-stone-100">
            {MUSEUM.name}
          </p>
          <p className="mt-1.5 text-[10px] uppercase tracking-[0.35em] text-stone-500">
            {MUSEUM.tagline}
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-stone-400">
            A museum devoted to the single image seen slowly — single-author
            exhibitions, themed surveys, and a print room of limited editions.
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-stone-500">Visit</h3>
          <address className="mt-4 text-sm not-italic leading-relaxed text-stone-300">
            {MUSEUM.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <h3 className="mt-8 text-[10px] uppercase tracking-[0.3em] text-stone-500">Hours</h3>
          <div className="mt-4 text-sm leading-relaxed text-stone-300">
            {MUSEUM.hours.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-stone-500">Contact</h3>
          <div className="mt-4 text-sm leading-relaxed text-stone-300">
            {MUSEUM.contact.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </div>
          <h3 className="mt-8 text-[10px] uppercase tracking-[0.3em] text-stone-500">
            Editions Desk
          </h3>
          <p className="mt-4 text-sm text-stone-300">{MUSEUM.editionsDesk}</p>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-stone-500">
            Limited editions are printed under the supervision of the artist and
            ship worldwide, framed or unframed.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-screen-2xl flex-col items-start justify-between gap-2 px-6 py-5 text-[10px] uppercase tracking-[0.25em] text-stone-500 sm:flex-row sm:items-center md:px-10">
          <span>Founded 1987 — Hamburg</span>
          <span>© 2025 {MUSEUM.name}. All works © the artists.</span>
          <a
            href="#top"
            className="min-h-[44px] py-3 transition-colors hover:text-stone-300"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
