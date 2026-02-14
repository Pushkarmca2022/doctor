import { useRef, useState } from "react"
import { OrganizationInfoCard } from "@/components/organization/OrganizationInfoCard"
import { useNavigate } from "react-router-dom"
import { useOrganizationStore } from "@/store/organizationStore"
import type { Organization } from "@/types/organization"
import { OrganizationForm } from "@/components/organization/OrganizationForm"
import { AlertCircle } from "lucide-react"

function ValidationAlert({ message, validationErrors }: { message: string | null, validationErrors: any }) {
    if (!message && !validationErrors) return null;

    const flattenErrors = (errors: any, prefix = ''): any => {
        let result: any = [];

        if (!errors || typeof errors !== 'object') return result;

        // Handle _errors array at current level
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

        // Recurse for child objects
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

export default function AddOrganization() {
    const addOrganization = useOrganizationStore((state) => state.addOrganization)
    const navigate = useNavigate()
    const [globalError, setGlobalError] = useState<string | null>(null)
    const [validationErrors, setValidationErrors] = useState<any>(null)
    const [currentData, setCurrentData] = useState<Partial<Organization>>({})
    const [logoFile, setLogoFile] = useState<File | null>(null)
    const topRef = useRef<HTMLDivElement>(null)

    const handleSubmit = async (data: Partial<Organization>) => {
        setGlobalError(null)
        setValidationErrors(null)
        try {
            const newOrg = await addOrganization(data as Organization, logoFile)
            if (newOrg?.id) {
                navigate(`/organization/edit/${newOrg.id}`)
            } else {
                navigate("/organization")
            }
        } catch (error: any) {
            console.error("Failed to add organization", error)
            // ... rest of catch block
            if (error.response?.data) {
                const apiError = error.response.data;
                setGlobalError(apiError.message || "Failed to create organization");
                if (apiError.errors) {
                    setValidationErrors(apiError.errors);
                }
            } else {
                setGlobalError(error.message || "An unexpected error occurred.");
            }
            // Scroll to top to show error
            topRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }

    return (
        <div className="min-h-screen bg-gray-50/50 pb-12" ref={topRef}>

            <div className="container mx-auto px-4 py-8">
                <ValidationAlert message={globalError} validationErrors={validationErrors} />
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Left Sidebar - 1 Column */}
                    <div className="lg:col-span-1">
                        <OrganizationInfoCard organization={currentData} onLogoChange={setLogoFile} />
                    </div>

                    {/* Right Form - 3 Columns */}
                    <div className="lg:col-span-3">
                        <OrganizationForm onSubmit={handleSubmit} onChange={setCurrentData} />
                    </div>
                </div>
            </div>
        </div>
    )
}

