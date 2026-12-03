import type { ThemeSlug } from '@/lib/museum-types'

export interface ThemeMeta {
  slug: ThemeSlug
  name: string
  blurb: string
}

export const THEMES: ThemeMeta[] = [
  {
    slug: 'portraiture',
    name: 'Portraiture',
    blurb: 'Proximity, patience, and the small theatre of a face.',
  },
  {
    slug: 'landscape',
    name: 'Landscape',
    blurb: 'Land as condition, not scenery — silence measured in light.',
  },
  {
    slug: 'documentary',
    name: 'Documentary',
    blurb: 'Architecture, labour, and the record of how we live.',
  },
  {
    slug: 'conceptual',
    name: 'Conceptual',
    blurb: 'The photograph as constructed object — staged, suspended, exact.',
  },
]

export const MUSEUM = {
  name: 'HALIDE',
  tagline: 'Museum of Photography',
  address: ['Königstraße 61', '22767 Hamburg'],
  hours: ['Tue – Sun 10:00 – 18:00', 'Thu until 21:00', 'Mondays closed'],
  contact: ['welcome@halide-museum.org', '+49 40 228 71 30'],
  editionsDesk: 'editions@halide-museum.org',
}
