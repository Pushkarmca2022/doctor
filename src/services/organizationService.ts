import type { Organization } from "@/types/organization";
import api from "@/lib/api";

// Helper to map API response (flat structure) to Organization type (nested)
const mapApiDataToOrganization = (data: any): Organization => {
    return {
        id: String(data.id),
        name: data.name,
        email_address: data.email_address,
        logo: data.logo,
        contact_number: data.contact_number,
        contact_country_code: data.contact_country_code || "+91",
        is_enterprise: Boolean(data.is_enterprise),
        status: data.account_status === 'ACTIVE' ? 'Active' : 'Inactive',
        address: {
            address_line: data.address_line || "",
            country: data.country || "",
            state: data.state || "",
            city: data.city || "",
            postal_code: data.postal_code || ""
        },
        // If admin_id is present, populate admin object. Password is not returned.
        admin: {
            username: data.admin_username || "",
            email: data.admin_email || "",
            password: ""
        },
        licenses: {
            org_hospital_lab_licenses: data.licenses?.org_hospital_lab_licenses || 0,
            hospital_lab_licenses: data.licenses?.hospital_lab_licenses || 0,
            user_licenses: data.licenses?.user_licenses || 0
        },
        app_access: data.app_access || [],
        prefix: data.prefix || "",
        sequence_number: data.sequence_number || 0,


        // UI Mappings
        orgId: data.code, // Map 'code' to 'orgId'
        entityType: 'Global', // Default or derive if available
        created_at: data.created_at,
        updated_at: data.updated_at
    };
};

export const organizationService = {
    // Get all organizations with pagination and search
    getAllOrganizations: async (page = 1, limit = 5, search = "", sortBy?: string, sortOrder?: 'asc' | 'desc'): Promise<{ organizations: Organization[], total: number }> => {
        try {
            // Ensure search is empty if not provided or empty object string
            // Ensure search is valid JSON or empty string (optional validation, skipping for now as we pass it directly)

            const params = { page, limit, search, sort: sortBy, order: sortOrder };
            const response = await api.get<{ data: any[], meta?: { total: number }, total?: number, count?: number }>("/organizations", { params });

            // Prioritize meta.total as per user request
            const total = response.data.meta?.total ?? 0;

            return {
                organizations: response.data.data.map(mapApiDataToOrganization),
                total
            };
        } catch (error) {
            console.error("Error fetching organizations:", error);
            throw error;
        }
    },

    // Create a new organization
    createOrganization: async (data: Organization, logoFile?: File | null): Promise<Organization> => {
        try {
            let response;
            if (logoFile) {
                const formData = new FormData();
                formData.append('logo', logoFile);

                // Append other data fields
                Object.entries(data).forEach(([key, value]) => {
                    if (value !== undefined && value !== null && key !== 'logo') {
                        if (typeof value === 'object') {
                            formData.append(key, JSON.stringify(value));
                        } else {
                            formData.append(key, String(value));
                        }
                    }
                });

                response = await api.post<{ data: any }>("/organizations", formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                response = await api.post<{ data: any }>("/organizations", data);
            }
            return mapApiDataToOrganization(response.data.data);
        } catch (error) {
            console.error("Error creating organization:", error);
            throw error;
        }
    },

    // Update an organization
    updateOrganization: async (id: string, data: Partial<Organization>, logoFile?: File | null): Promise<Organization> => {
        try {
            let response;
            if (logoFile) {
                const formData = new FormData();
                formData.append('logo', logoFile);

                Object.entries(data).forEach(([key, value]) => {
                    if (value !== undefined && value !== null && key !== 'logo') {
                        if (typeof value === 'object') {
                            formData.append(key, JSON.stringify(value));
                        } else {
                            formData.append(key, String(value));
                        }
                    }
                });

                // For PUT with file, usually need workaround or just use POST with method override, but let's try PUT
                response = await api.put<{ data: any }>(`/organizations/${id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                response = await api.put<{ data: any }>(`/organizations/${id}`, data);
            }
            return mapApiDataToOrganization(response.data.data);
        } catch (error) {
            console.error("Error updating organization:", error);
            throw error;
        }
    },

    // Delete an organization
    deleteOrganization: async (id: string): Promise<void> => {
        try {
            await api.delete(`/organizations/${id}`);
        } catch (error) {
            console.error("Error deleting organization:", error);
            throw error;
        }
    },
};
