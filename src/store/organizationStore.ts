import { create } from 'zustand'
import type { Organization } from "@/types/organization"
import { MOCK_ORGANIZATIONS } from "@/services/organizationMockData"

interface OrganizationState {
    organizations: Organization[]
    loading: boolean
    error: string | null
    fetchOrganizations: () => void
    addOrganization: (org: Omit<Organization, 'id'>) => void
}

export const useOrganizationStore = create<OrganizationState>((set) => ({
    organizations: MOCK_ORGANIZATIONS, // Initial mock data
    loading: false,
    error: null,
    fetchOrganizations: () => {
        // In a real app, this would be an API call
        set({ loading: true })
        setTimeout(() => {
            set((state) => ({
                organizations: state.organizations,
                loading: false
            }))
        }, 500)
    },
    addOrganization: (newOrg) => {
        set((state) => {
            const orgWithId = {
                ...newOrg,
                id: Math.random().toString(36).substr(2, 9), // Simple generic ID
            }
            return {
                organizations: [orgWithId, ...state.organizations]
            }
        })
    }
}))
