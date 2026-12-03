export type ThemeSlug = 'portraiture' | 'landscape' | 'documentary' | 'conceptual'

export interface PhotographerRef {
  id: string
  slug: string
  name: string
  born: number
  nationality: string
  bio: string
  portraitUrl: string
  monographTitle: string
  monographYear: number
  monographPublisher: string
}

export interface ExhibitionRef {
  slug: string
  title: string
  status: string
}

export interface Photographer extends PhotographerRef {
  exhibitions: ExhibitionRef[]
}

export interface Work {
  id: string
  slug: string
  title: string
  year: number
  medium: string
  imageUrl: string
  aspect: string
  printWidthCm: number
  printHeightCm: number
  editionSize: number | null
  editionAvailable: number | null
  price: number | null
  forSale: boolean
  theme: ThemeSlug
  locationNote: string | null
  sortOrder: number
  photographerId: string | null
  photographer: PhotographerRef | null
}

export interface Exhibition {
  id: string
  slug: string
  title: string
  subtitle: string
  curator: string
  summary: string
  essayTitle: string
  essay: string
  room: string
  startDate: string
  endDate: string
  status: string
  featured: boolean
  sortOrder: number
  photographer: PhotographerRef | null
  works: Work[]
}

export interface PrintWork extends Work {
  exhibition?: { slug: string; title: string } | null
}

export interface MuseumData {
  exhibitions: Exhibition[]
  photographers: Photographer[]
  prints: PrintWork[]
}

export function formatPrice(price: number | null | undefined): string | null {
  if (price == null) return null
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatDimensions(w: number, h: number): string {
  return `${w} × ${h} cm`
}

export function formatEdition(work: Work): string | null {
  if (!work.editionSize) return null
  return `Edition of ${work.editionSize}`
}
