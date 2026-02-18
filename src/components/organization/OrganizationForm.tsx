import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronDown, Plus } from "lucide-react"
import type { Organization } from "@/types/organization"
import { cn } from "@/lib/utils"

interface OrganizationFormProps {
    onSubmit: (data: Partial<Organization>) => void
    initialData?: Partial<Organization>
    onChange?: (data: Partial<Organization>) => void
}

export function OrganizationForm({ onSubmit, initialData, onChange }: OrganizationFormProps) {
    const navigate = useNavigate()
    const [isAccountSettingsOpen, setIsAccountSettingsOpen] = useState(!!initialData)

    const [formData, setFormData] = useState<Partial<Organization>>({
        name: "",
        email_address: "",
        contact_number: "",
        contact_country_code: "+91",
        is_enterprise: false,
        status: "Active",
        prefix: "",
        sequence_number: 1,
        app_access: [],
        address: {
            address_line: "",
            country: "India",
            state: "",
            city: "",
            postal_code: ""
        },
        licenses: {
            org_hospital_lab_licenses: 0,
            hospital_lab_licenses: 0,
            user_licenses: 0
        },
        admin: {
            username: "",
            email: "",
            password: ""
        },
        ...initialData
    })

    useEffect(() => {
        if (initialData) {
            setFormData(prev => ({
                ...prev,
                ...initialData
            }))
        }
    }, [initialData])

    useEffect(() => {
        if (onChange) {
            onChange(formData)
        }
    }, [formData, onChange])

    const handleChange = (field: keyof Organization, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const handleNestedChange = (parent: 'address' | 'licenses' | 'admin', field: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            [parent]: {
                ...prev[parent] as any,
                [field]: value
            }
        }))
    }

    const handleAppAccessChange = (app: string) => {
        setFormData(prev => {
            const currentAccess = prev.app_access || []
            const newAccess = currentAccess.includes(app)
                ? currentAccess.filter(a => a !== app)
                : [...currentAccess, app]
            return { ...prev, app_access: newAccess }
        })
    }

    return (
        <form
            id="organization-form"
            onSubmit={(e) => {
                e.preventDefault()
                onSubmit(formData)
            }}
        >
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-[#0f4c81]">Organization Information</h1>
                    <Button
                        className={cn(
                            "text-white rounded-full px-8 transition-all hover:opacity-90 shadow-sm",
                            initialData
                                ? "bg-[#0f4c81] hover:bg-[#0a3b66]"
                                : "bg-gradient-to-r from-[#0f4c81] to-[#9c27b0]"
                        )}
                        type="submit"
                    >
                        {initialData ? "Edit" : "Save "}
                    </Button>
                </div>

                <div className="w-full">
                    <div className="rounded-2xl bg-white p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-[#0f4c81]">Organization Details</h2>
                            <Button variant="ghost" size="sm" type="button">
                                <ChevronDown className="h-5 w-5 text-gray-400" />
                            </Button>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            {/* Organization Name */}
                            <div className="col-span-2">
                                <Label className="text-gray-600 text-xs mb-1 block">Organization Name</Label>
                                <Input
                                    placeholder="Type organization name here..."
                                    className="bg-gray-50 border-gray-200"
                                    value={formData.name || ""}
                                    onChange={(e) => handleChange("name", e.target.value)}
                                    required
                                />
                            </div>

                            {/* Address Line */}
                            <div className="col-span-2">
                                <Label className="text-blue-600 text-xs mb-1 block font-medium">Address Line</Label>
                                <Input
                                    placeholder="Type address here..."
                                    className="bg-gray-50 border-blue-500 border-2"
                                    value={formData.address?.address_line}
                                    onChange={(e) => handleNestedChange("address", "address_line", e.target.value)}
                                />
                            </div>

                            {/* Country & Postal Code */}
                            <div>
                                <Label className="text-gray-600 text-xs mb-1 block">Country</Label>
                                <div className="relative">
                                    <select
                                        className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        value={formData.address?.country}
                                        onChange={(e) => handleNestedChange("address", "country", e.target.value)}
                                    >
                                        <option>India</option>
                                        <option>USA</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                            <div>
                                <Label className="text-gray-600 text-xs mb-1 block">Postal Code</Label>
                                <Input
                                    placeholder="Type Postal Code..."
                                    className="bg-gray-50 border-gray-200"
                                    value={formData.address?.postal_code}
                                    onChange={(e) => handleNestedChange("address", "postal_code", e.target.value)}
                                />
                            </div>

                            {/* State & City */}
                            <div>
                                <Label className="text-gray-600 text-xs mb-1 block">State</Label>
                                <Input
                                    placeholder="Type State..."
                                    className="bg-gray-50 border-gray-200"
                                    value={formData.address?.state}
                                    onChange={(e) => handleNestedChange("address", "state", e.target.value)}
                                />
                            </div>
                            <div>
                                <Label className="text-gray-600 text-xs mb-1 block">City</Label>
                                <Input
                                    placeholder="Type City..."
                                    className="bg-gray-50 border-gray-200"
                                    value={formData.address?.city}
                                    onChange={(e) => handleNestedChange("address", "city", e.target.value)}
                                />
                            </div>

                            {/* Email Address */}
                            <div className="col-span-2">
                                <Label className="text-gray-600 text-xs mb-1 block">Organization Email Address</Label>
                                <Input
                                    placeholder="Type email id here..."
                                    className="bg-gray-50 border-gray-200"
                                    value={formData.email_address}
                                    onChange={(e) => handleChange("email_address", e.target.value)}
                                />
                            </div>

                            {/* Contact Number */}
                            <div className="col-span-2 grid grid-cols-4 gap-4">
                                <div className="col-span-1">
                                    <Label className="text-gray-600 text-xs mb-1 block">Code</Label>
                                    <div className="relative">
                                        <select
                                            className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            value={formData.contact_country_code}
                                            onChange={(e) => handleChange("contact_country_code", e.target.value)}
                                        >
                                            <option>+91</option>
                                            <option>+1</option>
                                        </select>
                                        <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="col-span-3">
                                    <Label className="text-gray-600 text-xs mb-1 block">Contact Number</Label>
                                    <Input
                                        placeholder="Type contact number here..."
                                        className="bg-gray-50 border-gray-200"
                                        value={formData.contact_number}
                                        onChange={(e) => handleChange("contact_number", e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Is Enterprise Organization? */}
                            <div className="col-span-2">
                                <Label className="text-gray-600 text-xs mb-2 block">Is Enterprise Organization?</Label>
                                <div className="flex items-center gap-6">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="isEnterprise"
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                            checked={formData.is_enterprise === true}
                                            onChange={() => handleChange("is_enterprise", true)}
                                        />
                                        <span className="text-sm text-gray-600">Yes</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="isEnterprise"
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                            checked={formData.is_enterprise === false}
                                            onChange={() => handleChange("is_enterprise", false)}
                                        />
                                        <span className="text-sm text-gray-600">No</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Licensing Configuration */}
                        <div className="mt-8 pt-6 border-t border-gray-100">
                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">LICENSING CONFIGURATION</h3>
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4 items-center">
                                    <Label className="text-sm text-gray-600">No. of Org. Hospital Licenses</Label>
                                    <Input
                                        type="number"
                                        value={formData.licenses?.org_hospital_lab_licenses}
                                        onChange={(e) => handleNestedChange("licenses", "org_hospital_lab_licenses", parseInt(e.target.value) || 0)}
                                        className="bg-gray-50 border-gray-200"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4 items-center">
                                    <Label className="text-sm text-gray-600">No. of Hosp. Lab Licenses</Label>
                                    <Input
                                        type="number"
                                        value={formData.licenses?.hospital_lab_licenses}
                                        onChange={(e) => handleNestedChange("licenses", "hospital_lab_licenses", parseInt(e.target.value) || 0)}
                                        className="bg-gray-50 border-gray-200"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4 items-center">
                                    <Label className="text-sm text-gray-600">User Licenses</Label>
                                    <Input
                                        type="number"
                                        value={formData.licenses?.user_licenses}
                                        onChange={(e) => handleNestedChange("licenses", "user_licenses", parseInt(e.target.value) || 0)}
                                        className="bg-gray-50 border-gray-200"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4 items-start">
                                    <Label className="text-sm text-gray-600 mt-2">App Access</Label>
                                    <div className="flex flex-wrap gap-4">
                                        {['OBL', 'OBC', 'OBG', 'OTI', 'GCDA', 'OBD'].map((app) => (
                                            <label key={app} className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.app_access?.includes(app)}
                                                    onChange={() => handleAppAccessChange(app)}
                                                    className="h-4 w-4 rounded border border-gray-300"
                                                />
                                                <span className="text-sm text-gray-600">{app}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Organization ID Sequence */}
                        <div className="mt-8 pt-6 border-t border-gray-100">
                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">ORGANIZATION ID SEQUENCE</h3>
                            <div className="flex flex-col md:flex-row items-center justify-between bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <Label className="text-sm text-gray-600 min-w-[120px] whitespace-nowrap">Organization Prefix</Label>
                                    <div className="flex items-center gap-2">
                                        <div className="relative">
                                            <Input
                                                placeholder="Add Text"
                                                className="h-9 text-sm w-32 bg-gray-50 border-gray-200 text-center"
                                                value={formData.prefix}
                                                onChange={(e) => handleChange("prefix", e.target.value)}
                                            />
                                        </div>
                                        <Plus className="h-4 w-4 text-gray-400" />
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                placeholder="Add Number"
                                                className="h-9 text-sm w-32 bg-gray-50 border-gray-200 text-center"
                                                value={formData.sequence_number}
                                                onChange={(e) => handleChange("sequence_number", parseInt(e.target.value) || 1)}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8 mt-4 md:mt-0 w-full md:w-auto justify-end">
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm text-gray-600">Org. ID</span>
                                        <span className="text-sm text-gray-400 font-mono tracking-wider">#####</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Account & Login Settings */}
                        <div className="mt-8 pt-6 border-t border-gray-100">
                            <div
                                className="flex items-center justify-between cursor-pointer mb-4"
                                onClick={() => setIsAccountSettingsOpen(!isAccountSettingsOpen)}
                            >
                                <h2 className="text-lg font-normal text-gray-700">Account & Login Settings</h2>
                                <ChevronDown
                                    className={cn(
                                        "h-5 w-5 text-gray-400 transition-transform duration-200",
                                        isAccountSettingsOpen ? "rotate-180" : ""
                                    )}
                                />
                            </div>

                            {isAccountSettingsOpen && (
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center py-2 border-b border-gray-50">
                                        <span className="text-sm text-gray-600 font-medium">Organizational Admin</span>
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm text-gray-400">Organization Admin not assigned</span>
                                            <button
                                                type="button"
                                                className="text-sm font-semibold text-[#0f4c81] hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                                                onClick={() => initialData?.id && navigate(`/organization/assign-admin/${initialData.id}`)}
                                                disabled={!initialData?.id}
                                            >
                                                Assign Admin
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center py-2">
                                        <span className="text-sm text-gray-600 font-medium">Admin Account Status</span>
                                        <span className="text-sm text-gray-500">NA</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

        </form >
    )
}
