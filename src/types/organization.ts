export interface OrganizationAddress {
    address_line: string
    country: string
    state: string
    city: string
    postal_code: string
}

export interface OrganizationLicenses {
    org_hospital_lab_licenses: number
    hospital_lab_licenses: number
    user_licenses: number
}

export interface OrganizationAdmin {
    username: string
    email: string
    password?: string // Optional primarily for display, required for creation
}

export interface Organization {
    id?: string // Optional for creation
    name: string

    email_address: string
    contact_number: string
    contact_country_code: string // e.g., "+91"
    is_enterprise: boolean
    address: OrganizationAddress
    licenses: OrganizationLicenses
    app_access: string[] // e.g., ["OBC", "OBL"]
    prefix: string
    sequence_number: number
    hospital_code?: string,
    lab_code?: string,
    org_code?: string,
    status?: 'Active' | 'Inactive' | 'Pending' // Backend might return this
    // Admin details might not be returned in the list view, but needed for creation
    admin?: OrganizationAdmin

    // UI specific mappings or backend alternatives (handling legacy or display fields)
    orgId?: string
    entityType?: 'Global' | 'Hospital' | 'Lab'
    created_at?: string
    updated_at?: string
    logo?: string
}

export interface OrganizationStats {
    total: number
    active: number
    inactive: number
}
