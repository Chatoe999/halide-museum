import { create } from 'zustand'
import type { Work } from '@/lib/museum-types'

interface LightboxState {
  works: Work[]
  index: number
}

interface MuseumStore {
  /** Slug of the currently open exhibition page, or null for the home view */
  activeExhibitionSlug: string | null
  /** Fullscreen lightbox state */
  lightbox: LightboxState | null
  /** Slug of the exhibition whose curator essay is open */
  essaySlug: string | null
  /** Toggleable site-wide film grain */
  grainEnabled: boolean

  openExhibition: (slug: string) => void
  closeExhibition: () => void
  openLightbox: (works: Work[], index: number) => void
  closeLightbox: () => void
  stepLightbox: (dir: 1 | -1) => void
  openEssay: (slug: string) => void
  closeEssay: () => void
  setGrain: (enabled: boolean) => void
  toggleGrain: () => void
}

export const useMuseumStore = create<MuseumStore>((set) => ({
  activeExhibitionSlug: null,
  lightbox: null,
  essaySlug: null,
  grainEnabled: true,

  openExhibition: (slug) => set({ activeExhibitionSlug: slug }),
  closeExhibition: () => set({ activeExhibitionSlug: null }),

  openLightbox: (works, index) => set({ lightbox: { works, index } }),
  closeLightbox: () => set({ lightbox: null }),
  stepLightbox: (dir) =>
    set((state) => {
      if (!state.lightbox) return state
      const len = state.lightbox.works.length
      if (len === 0) return state
      const index = (state.lightbox.index + dir + len) % len
      return { lightbox: { ...state.lightbox, index } }
    }),

  openEssay: (slug) => set({ essaySlug: slug }),
  closeEssay: () => set({ essaySlug: null }),

  setGrain: (enabled) => set({ grainEnabled: enabled }),
  toggleGrain: () => set((s) => ({ grainEnabled: !s.grainEnabled })),
}))
