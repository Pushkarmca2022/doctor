import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"

export function AccountSettingsCard() {
    const [isOpen, setIsOpen] = useState(true)
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()

    return (
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
            <div
                className="flex items-center justify-between cursor-pointer mb-4"
                onClick={() => setIsOpen(!isOpen)}
            >
                <h2 className="text-lg font-normal text-gray-800">Account & Login Settings</h2>
                {isOpen ? <ChevronUp className="h-5 w-5 text-gray-500" /> : <ChevronDown className="h-5 w-5 text-gray-500" />}
            </div>

            {isOpen && (
                <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-gray-50">
                        <span className="text-sm text-gray-600 font-medium">Organizational Admin</span>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-400">Organization Admin not assigned</span>
                            <button
                                type="button"
                                className="text-sm font-semibold text-[#0f4c81] hover:underline"
                                onClick={() => navigate(`/organization/assign-admin/${id}`)}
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
    )
}
