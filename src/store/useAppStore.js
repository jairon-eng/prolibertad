import { create } from 'zustand'

export const useAppStore = create((set) => ({
  activeModuleId: 'home',
  setActiveModuleId: (activeModuleId) => set({ activeModuleId }),
}))
