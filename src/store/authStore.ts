import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface AuthState {
    isAuthenticated: boolean
    user: any | null
    token: string | null
    loading: boolean
    error: string | null
    login: (code: string, token: string, user: any) => void
    logout: () => void
    setLoading: (loading: boolean) => void
    setError: (error: string | null) => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            isAuthenticated: false,
            user: null,
            token: null,
            loading: false,
            error: null,
            login: (code, token, user) => set({ isAuthenticated: true, user, token, error: null }),
            logout: () => set({ isAuthenticated: false, user: null, token: null }),
            setLoading: (loading) => set({ loading }),
            setError: (error) => set({ error }),
        }),
        {
            name: 'auth-storage', // unique name
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                isAuthenticated: state.isAuthenticated,
                user: state.user,
                token: state.token
            }),
        }
    )
)
