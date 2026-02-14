import { Building2, Mail, Phone, Calendar, MoreVertical, Plus } from "lucide-react"
import type { Organization } from "@/types/organization"
import { useRef, useState, useEffect } from "react"

interface OrganizationInfoCardProps {
    organization?: Partial<Organization> | null
    onLogoChange?: (file: File) => void
}

export function OrganizationInfoCard({ organization, onLogoChange }: OrganizationInfoCardProps) {
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    console.log(organization?.logo, 'previewUrl')

    // Reset preview when organization changes (specifically if it's a different org)
    useEffect(() => {
        if (organization?.logo) {
            if (organization.logo.startsWith('blob:') || organization.logo.startsWith('http')) {
                setPreviewUrl(organization.logo)
            } else {
                const baseUrl = import.meta.env.VITE_IMAGE_BASE_URL || 'http://localhost:7000';
                // Remove leading slash if present in logo, and trailing slash if present in baseUrl to avoid double slashes
                // But simple concatenation usually works if we know the format. 
                // Let's assume baseUrl has no trailing slash (as set in .env) and logo might or might not have leading.
                // Safest:
                const cleanBase = baseUrl.replace(/\/$/, '');
                const cleanLogo = organization.logo.startsWith('/') ? organization.logo : `/${organization.logo}`;
                setPreviewUrl(`${cleanBase}${cleanLogo}`);
            }
        } else if (!organization) {
            setPreviewUrl(null)
        }
    }, [organization?.logo]) // Dependency on logo URL update

    const formatDate = (dateString?: string) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' });
    }

    const formatTime = (dateString?: string) => {
        if (!dateString) return "";
        return new Date(dateString).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + " IST";
    }

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (file) {
            const url = URL.createObjectURL(file)
            setPreviewUrl(url)
            if (onLogoChange) {
                onLogoChange(file)
            }
        }
    }

    const handleLogoClick = () => {
        if (onLogoChange) {
            fileInputRef.current?.click()
        }
    }

    if (!organization) {
        return (
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 h-full flex items-center justify-center text-gray-400">
                No Organization Selected
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
            />

            {/* Identity Card - Matching Second Image Style */}
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-blue-100 relative overflow-hidden">
                {/* Blue Border/Background Effect if needed, simpler to just stick to white with border */}
                <div className="flex flex-col items-center text-center">
                    {/* Logo Upload Area */}
                    <div
                        className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 border-2 border-white shadow-sm cursor-pointer hover:bg-blue-100 transition-colors relative overflow-hidden group"
                        onClick={handleLogoClick}
                    >
                        {previewUrl ? (
                            <img src={previewUrl} alt="Org Logo" className="h-full w-full object-cover" />
                        ) : (
                            <Plus className="h-8 w-8 text-blue-600" />
                        )}

                        {onLogoChange && (
                            <div className="absolute inset-0 bg-black/20 hidden group-hover:flex items-center justify-center">
                                <Plus className="h-6 w-6 text-white" />
                            </div>
                        )}
                    </div>

                    {/* Name & ID */}
                    <h2 className="text-xl font-bold text-[#0f4c81] leading-tight mb-1">
                        {organization.name || "Organization Name"}
                    </h2>
                    <p className="text-sm font-medium text-gray-900 mb-1">
                        {organization.orgId || "-"}
                    </p>

                    {/* Email & Phone - Compact View */}
                    <div className="text-xs text-gray-600 space-y-0.5 mb-4">
                        <p>{organization.email_address}</p>
                        <p>{organization.contact_number}</p>
                    </div>

                    {/* Badge */}
                    {organization?.id && <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                        Organization
                    </span>}
                </div>
            </div>

            {/* Metadata Card - Matching First Image Style */}
            <div className="rounded-2xl bg-white p-6 shadow-sm space-y-4 text-sm text-gray-600">
                <div className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                    <span className="text-gray-500">Creation Date</span>
                    <span className="font-medium text-gray-900">{formatDate(organization.created_at)}</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                    <span className="text-gray-500">Total Doctors</span>
                    <span className="font-medium text-gray-900">—</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                    <span className="text-gray-500">Last Updated At</span>
                    <span className="font-medium text-gray-900 text-right">
                        {formatDate(organization.updated_at)}<br />
                        <span className="text-xs text-gray-400">{formatTime(organization.updated_at)}</span>
                    </span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-500">Last Updated By</span>
                    <span className="font-medium text-gray-900">UID / Ramesh Rao</span>
                </div>
            </div>
        </div>
    )
}
