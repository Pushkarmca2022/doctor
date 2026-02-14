import { useEffect, useState } from "react"
import { ArrowLeft } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
import { OrganizationInfoCard } from "@/components/organization/OrganizationInfoCard"
import { AssignAdminForm } from "@/components/organization/AssignAdminForm"
import { useOrganizationStore } from "@/store/organizationStore"
import type { Organization } from "@/types/organization"

export default function AssignAdmin() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { organizations, fetchOrganizations } = useOrganizationStore()
    const [orgData, setOrgData] = useState<Organization | null>(null)

    useEffect(() => {
        if (organizations.length === 0) {
            fetchOrganizations()
        }
    }, [organizations.length, fetchOrganizations])

    useEffect(() => {
        if (id && organizations.length > 0) {
            const foundOrg = organizations.find(o => o.id == id)
            if (foundOrg) {
                setOrgData(foundOrg)
            }
        }
    }, [id, organizations])

    if (!orgData) {
        return <div className="p-8 text-center">Loading...</div>
    }

    return (
        <div className="min-h-screen bg-gray-50/50 pb-12">
            <div className="container mx-auto px-4 py-8">


                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Left Sidebar - 1 Column */}
                    <div className="lg:col-span-1">
                        <OrganizationInfoCard organization={orgData} />
                    </div>

                    {/* Right Form - 3 Columns */}
                    <div className="lg:col-span-3">
                        <AssignAdminForm />
                    </div>
                </div>
            </div>
        </div>
    )
}
