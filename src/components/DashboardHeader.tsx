import { useNavigate, useLocation } from "react-router-dom"
import { useAuthStore } from "@/store/authStore"
import { LogOut, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

// Assets
import profileIcon from "@/assets/profile-icon.jpg"
import loginIcon from "@/assets/loginIcon.jpg"

export function DashboardHeader() {
    const navigate = useNavigate()
    const location = useLocation()
    const { user, logout } = useAuthStore()

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    const isAddPage = location.pathname.includes("/add") || location.pathname.includes("/edit") || location.pathname.includes("/assign-admin")

    return (
        <header
            className="flex w-full items-center justify-between bg-white shadow-sm z-50 sticky top-0"
            style={{ padding: "0 0 0 40px" }}
        >
            {/* Left Header - 25% Width */}
            <div
                className="flex items-center gap-3 py-4 cursor-pointer hover:opacity-80 transition-opacity"
                style={{ flex: "0 0 25%" }}
                onClick={() => isAddPage ? navigate(-1) : navigate("/dashboard")}
            >

                <img src={loginIcon} alt="Logo" className="h-[50px] w-[50px] object-contain" />

                {/* Vertical Divider */}
                <div className="h-[40px] w-[3px] rounded-l-[50px] rounded-r-[50px] bg-[#424243]"></div>

                {/* Text Block */}
                <div className="flex flex-col text-left font-black leading-[0.8] text-blue-900">
                    <span className="text-xl font-bold text-[#424243] leading-[0.6]">Onco</span>
                    <span className="text-xl font-bold text-[#424243] leading-[0.6]">
                        Bench <span className="text-[29px] font-bold text-[#C946CF]">360</span>
                    </span>
                </div>
            </div>

            {/* Right Header - 75% Width */}
            <div
                className={`flex items-center justify-end p-4 ${isAddPage ? "justify-between" : "justify-end"}`}
                style={{
                    flex: "0 0 75%",
                    background: "linear-gradient(90deg, rgba(3, 97, 155, 0.08) 0%, rgba(201, 70, 207, 0.08) 100%)",
                    borderRadius: "0 0 0 16px"
                }}
            >
                {isAddPage && (
                    <div className="rounded-full bg-gray-100 p-1 mr-2 hover:bg-gray-200 transition-colors cursor-pointer"
                        onClick={() => navigate(-1)}
                    >
                        <ChevronLeft className="h-6 w-6 text-blue-600" />
                    </div>
                )}
                <div className="flex items-center">
                    <div className="mr-8 flex items-center gap-3">
                        <span className="font-semibold text-gray-800">{user?.username || "Sanjana S."}</span>
                        <div className="h-[50px] w-[50px] overflow-hidden rounded-full border border-gray-200">
                            <img src={profileIcon} alt="Profile" className="h-full w-full object-cover" />
                        </div>
                    </div>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleLogout}
                        className="mr-4 text-gray-500 hover:text-red-500"
                        title="Logout"
                    >
                        <LogOut className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </header>
    )
}
