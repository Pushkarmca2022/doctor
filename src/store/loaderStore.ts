import { create } from 'zustand'

interface LoaderState {
    isLoading: boolean
    showLoader: () => void
    hideLoader: () => void
    toggleLoader: () => void
}

export const useLoaderStore = create<LoaderState>((set) => ({
    isLoading: false,
    showLoader: () => set({ isLoading: true }),
    hideLoader: () => set({ isLoading: false }),
    toggleLoader: () => set((state) => ({ isLoading: !state.isLoading })),
}))
