import { create } from 'zustand'
import type { SectionId } from './content'

type State = {
  active: SectionId | null
  night: boolean
  introDone: boolean
  open: (id: SectionId) => void
  close: () => void
  toggleNight: () => void
  finishIntro: () => void
}

export const useStore = create<State>((set) => ({
  active: null,
  night: false,
  introDone: false,
  // Opening a section also ends the intro, so the nav works while the camera is still flying in.
  open: (id) => set({ active: id, introDone: true }),
  close: () => set({ active: null }),
  toggleNight: () => set((s) => ({ night: !s.night })),
  finishIntro: () => set({ introDone: true }),
}))

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
