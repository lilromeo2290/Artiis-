import { create } from "zustand"

type PageName = "home" | "art" | "rbm" | "5g-6g-ai-satellite" | "csp" | "wte" | "stop-corruption" | "waste-management" | "agriculture" | "body-camera"

interface PageStore {
  activePage: PageName
  setActivePage: (page: PageName) => void
  goHome: () => void
}

export const usePageStore = create<PageStore>((set) => ({
  activePage: "home",
  setActivePage: (page) => set({ activePage: page }),
  goHome: () => set({ activePage: "home" }),
}))

export type { PageName }
