import { useNavigate, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"

export function ManagementSubHeader() {
    const navigate = useNavigate()
    const location = useLocation()

    const navItems = [
        { label: "Organization Management", path: "/organization" },
        { label: "User & Doctor Management", path: "/users-doctors" },
        { label: "Patient Management", path: "/patients" },
        { label: "Data Management", path: "/data" },
        { label: "License Management", path: "/licenses" },
        // { label: "Integration Management", path: "/integrations" },
    ]

    return (
        <div className="w-full border-b bg-white py-4 shadow-sm">
            <div className="container mx-auto flex items-center gap-4 overflow-x-auto px-4 pb-2 pt-2 scrollbar-hide">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path
                    return (
                        <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className={cn(
                                "whitespace-nowrap rounded-full px-6 py-2 text-sm font-medium transition-all duration-300",
                                isActive
                                    ? "bg-gradient-to-r from-[#0f4c81] to-[#9c27b0] text-white shadow-md"
                                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                            )}
                        >
                            {item.label}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
