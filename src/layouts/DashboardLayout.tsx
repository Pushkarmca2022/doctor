import { Outlet, useLocation } from "react-router-dom"
import { DashboardHeader } from "@/components/DashboardHeader"
import { ManagementSubHeader } from "@/components/ManagementSubHeader"

export default function DashboardLayout() {
    const location = useLocation()
    const isAddPage = location.pathname.includes("/add") || location.pathname.includes("/edit")

    return (
        <div className="min-h-screen bg-gray-50/50">
            <DashboardHeader />
            {!isAddPage && <ManagementSubHeader />}
            <main>
                <Outlet />
            </main>
        </div>
    )
}
