export interface Organization {
    id: string
    orgId: string
    hospitalId?: string
    hospitalLabId?: string
    name: string
    entityType: 'Global' | 'Hospital' | 'Lab'
    isEnterprise: boolean
    status: 'Active' | 'Inactive' | 'Pending' // Mapped to colors: Green, Purple, Grey/Red
}

export interface OrganizationStats {
    total: number
    active: number
    inactive: number
}
