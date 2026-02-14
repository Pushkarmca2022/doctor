import { create } from 'zustand'
import { useLoaderStore } from "@/store/loaderStore"
import type { Organization } from "@/types/organization"
import { organizationService } from "@/services/organizationService"

interface OrganizationState {
    organizations: Organization[]
    total: number
    page: number
    limit: number
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
    loading: boolean
    error: string | null
    fetchOrganizations: (page?: number, limit?: number, search?: string, sortBy?: string, sortOrder?: 'asc' | 'desc') => Promise<void>
    addOrganization: (org: Organization, logoFile?: File | null) => Promise<Organization>
    updateOrganization: (id: string, data: Partial<Organization>, logoFile?: File | null) => Promise<void>
    deleteOrganization: (id: string) => Promise<void>
}

export const useOrganizationStore = create<OrganizationState>((set) => ({
    organizations: [],
    total: 0,
    page: 1,
    limit: 5,
    sortBy: undefined,
    sortOrder: undefined,
    loading: false,
    error: null,

    fetchOrganizations: async (page = 1, limit = 5, search = "", sortBy, sortOrder) => {
        set({ loading: true, error: null })
        useLoaderStore.getState().showLoader()
        try {
            const { organizations, total } = await organizationService.getAllOrganizations(page, limit, search, sortBy, sortOrder)
            set({ organizations, total, page, limit, sortBy, sortOrder, loading: false })
        } catch (error: any) {
            set({ error: error.message || "Failed to fetch organizations", loading: false })
        } finally {
            useLoaderStore.getState().hideLoader()
        }
    },

    addOrganization: async (newOrg, logoFile) => {
        console.log("newOrg", newOrg)
        set({ loading: true, error: null })
        try {
            const createdOrg = await organizationService.createOrganization(newOrg, logoFile)
            set((state) => ({
                organizations: [createdOrg, ...state.organizations],
                loading: false
            }))
            return createdOrg; // Return the created organization
        } catch (error: any) {
            set({ error: error.message || "Failed to create organization", loading: false })
            throw error; // Re-throw to handle in component (e.g., showing toast)
        }
    },

    updateOrganization: async (id, data, logoFile) => {
        set({ loading: true, error: null })
        try {
            const updatedOrg = await organizationService.updateOrganization(id, data, logoFile)
            set((state) => ({
                organizations: state.organizations.map(org => org.id === id ? updatedOrg : org),
                loading: false
            }))
        } catch (error: any) {
            set({ error: error.message || "Failed to update organization", loading: false })
            throw error
        }
    },

    deleteOrganization: async (id) => {
        set({ loading: true, error: null })
        try {
            await organizationService.deleteOrganization(id)
            set((state) => ({
                organizations: state.organizations.filter(org => org.id !== id),
                loading: false
            }))
        } catch (error: any) {
            set({ error: error.message || "Failed to delete organization", loading: false })
        }
    }
}))
