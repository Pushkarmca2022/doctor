import { useRef, useState, useEffect } from "react"
import { OrganizationInfoCard } from "@/components/organization/OrganizationInfoCard"
import { useNavigate, useParams } from "react-router-dom"
import { useOrganizationStore } from "@/store/organizationStore"
import type { Organization } from "@/types/organization"
import { OrganizationForm } from "@/components/organization/OrganizationForm"
import { AlertCircle } from "lucide-react"

function ValidationAlert({ message, validationErrors }: { message: string | null, validationErrors: any }) {
    if (!message && !validationErrors) return null;

    const flattenErrors = (errors: any, prefix = ''): any => {
        let result: any = [];

        if (!errors || typeof errors !== 'object') return result;

        if (Array.isArray(errors._errors) && errors._errors.length > 0) {
            errors._errors.forEach((msg: string, idx: number) => {
                const label = prefix.trim().replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                result.push(
                    <li key={`${prefix}-${idx}`}>
                        {label ? <span className="font-semibold">{label}: </span> : null}
                        {msg}
                    </li>
                );
            });
        }

        Object.entries(errors).forEach(([key, value]) => {
            if (key === '_errors') return;
            const newPrefix = prefix ? `${prefix} ${key}` : key;
            result = [...result, ...flattenErrors(value, newPrefix)];
        });

        return result;
    };

    const errorList = validationErrors ? flattenErrors(validationErrors) : [];

    return (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                    <h3 className="text-sm font-medium text-red-800">
                        {message || "There were errors with your submission"}
                    </h3>
                    {errorList.length > 0 && (
                        <ul className="mt-2 text-sm text-red-700 list-disc list-inside space-y-1">
                            {errorList}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    )
}

export default function EditOrganization() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { organizations, fetchOrganizations, updateOrganization: updateOrgAction } = useOrganizationStore()
    const [globalError, setGlobalError] = useState<string | null>(null)
    const [validationErrors, setValidationErrors] = useState<any>(null)
    const topRef = useRef<HTMLDivElement>(null)
    const [orgData, setOrgData] = useState<Organization | null>(null)
    console.log('-!!', orgData)

    useEffect(() => {
        if (organizations.length === 0) {
            fetchOrganizations()
        }
    }, [organizations.length, fetchOrganizations])

    useEffect(() => {
        if (id && organizations.length > 0) {
            console.log('organizationsorganizations', organizations, id)
            const foundOrg = organizations.find(o => o.id == id)
            if (foundOrg) {
                setOrgData(foundOrg)
            } else {
                setGlobalError("Organization not found")
            }
        }
    }, [id, organizations])


    const handleSubmit = async (data: Partial<Organization>) => {
        if (!id) return;
        setGlobalError(null)
        setValidationErrors(null)
        try {
            // We pass the partial data to update.
            // Ensure no sensitive fields (like password) are re-sent empty if they weren't changed.
            // However, the form state contains everything. For Edit, password might be optional in UI but API might handle it.
            // Usually, we don't send password on edit unless changed.
            await updateOrgAction(id, data)
            navigate("/organization")
        } catch (error: any) {
            console.error("Failed to update organization", error)

            if (error.response?.data) {
                const apiError = error.response.data;
                setGlobalError(apiError.message || "Failed to update organization");
                if (apiError.errors) {
                    setValidationErrors(apiError.errors);
                }
            } else {
                setGlobalError(error.message || "An unexpected error occurred.");
            }
            topRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }

    if (!orgData && !globalError) {
        return <div className="p-8 text-center">Loading...</div>
    }

    return (
        <div className="min-h-screen bg-gray-50/50 pb-12" ref={topRef}>
            <div className="container mx-auto px-4 py-8">
                <ValidationAlert message={globalError} validationErrors={validationErrors} />
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Left Sidebar - 1 Column */}
                    <div className="lg:col-span-1">
                        <OrganizationInfoCard organization={orgData} />
                    </div>

                    {/* Right Form - 3 Columns */}
                    <div className="lg:col-span-3">
                        <OrganizationForm
                            initialData={orgData || undefined}
                            onSubmit={handleSubmit}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
