import { OrganizationInfoCard } from "@/components/organization/OrganizationInfoCard"
import { OrganizationForm } from "@/components/organization/OrganizationForm"

export default function AddOrganization() {
    return (
        <div className="min-h-screen bg-gray-50/50 pb-12">

            <form id="organization-form" onSubmit={(e) => { e.preventDefault(); console.log("Form Submitted") }}>
                <div className="container mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Left Sidebar - 1 Column */}
                        <div className="lg:col-span-1">
                            <OrganizationInfoCard />
                        </div>

                        {/* Right Form - 3 Columns */}
                        <div className="lg:col-span-3">
                            <OrganizationForm />
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}
