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
            className="flex w-full items-center justify-between bg-white shadow-sm z-50 sticky top-0 pl-4 md:pl-10"
        >
            {/* Left Header - 25% Width on Desktop, Auto on Mobile */}
            <div
                className="flex items-center py-4 cursor-pointer hover:opacity-80 transition-opacity md:basis-1/4 basis-auto pr-4"
                onClick={() => isAddPage ? navigate(-1) : navigate("/dashboard")}
            >

                <img src={loginIcon} alt="Logo" className="h-[40px] w-[40px] md:h-[50px] md:w-[50px] object-contain flex-shrink-0" />

                {/* Vertical Divider */}
                <div className="h-[30px] md:h-[40px] w-[3px] rounded-l-[50px] rounded-r-[50px] bg-[#424243] mx-2 flex-shrink-0"></div>

                {/* Text Block */}
                <div className="flex flex-col text-left font-black leading-none text-blue-900">
                    <span className="text-lg md:text-xl font-bold text-[#0a7bcf] block">Onco</span>
                    <span className="text-lg md:text-xl font-bold text-[#0a7bcf] block -mt-1">
                        Bench <span className="text-[24px] md:text-[29px] font-bold text-[#C946CF]">360</span>
                    </span>
                </div>
            </div>

            {/* Right Header - 75% Width on Desktop, remaining on Mobile */}
            <div
                className={`flex items-center justify-end p-2 md:p-4 ${isAddPage ? "justify-between" : "justify-end"} md:basis-3/4 basis-auto flex-1 self-stretch`}
                style={{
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
                    <div className="mr-2 md:mr-8 flex items-center gap-2 md:gap-3">
                        <span className="font-semibold text-gray-800 hidden md:inline">{user?.username || "Sanjana S."}</span>
                        <div className="h-[40px] w-[40px] md:h-[50px] md:w-[50px] overflow-hidden rounded-full border border-gray-200 flex-shrink-0">
                            <img src={profileIcon} alt="Profile" className="h-full w-full object-cover" />
                        </div>
                    </div>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleLogout}
                        className="mr-0 md:mr-4 text-gray-500 hover:text-red-500"
                        title="Logout"
                    >
                        <LogOut className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </header>
    )
}
