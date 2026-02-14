import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { OrganizationTable } from "@/components/organization/OrganizationTable"
import { Pagination } from "@/components/common/Pagination"
import { useOrganizationStore } from "@/store/organizationStore"

export default function OrganizationManagement() {
    const navigate = useNavigate()
    const { organizations, fetchOrganizations } = useOrganizationStore()

    // Mock state
    const [currentPage, setCurrentPage] = useState(1)

    useEffect(() => {
        fetchOrganizations()
    }, [fetchOrganizations])

    const totalOrgs = organizations.length // Dynamic count

    return (
        <div className="container mx-auto px-4 py-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-semibold text-gray-800">
                    Organization Management <span className="ml-2 text-sm font-normal text-gray-500">({totalOrgs})</span>
                </h1>

                <Button
                    onClick={() => navigate("/organization/add")}
                    className="bg-[#f3e8ff] text-[#9c27b0] hover:bg-[#e9d5fc] border border-[#e9d5fc] hover:border-[#dcbbf9] shadow-sm rounded-full px-6"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Organization
                </Button>
            </div>

            {/* Table */}
            <OrganizationTable data={organizations} />

            {/* Footer / Pagination */}
            <Pagination
                currentPage={currentPage}
                totalPages={68}
                onPageChange={setCurrentPage}
            />
        </div>
    )
}
