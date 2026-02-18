import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardCardProps {
    title: string
    description: string
    icon?: LucideIcon
    colorClass?: string // For custom icon colors if needed
    variant?: "default" | "active"
    onClick?: () => void
}

export function DashboardCard({
    title,
    description,
    icon: Icon,
    variant = "default",
    onClick
}: DashboardCardProps) {

    const isActive = variant === "active"

    return (
        <div
            onClick={onClick}
            className={cn(
                "group relative flex cursor-pointer flex-col rounded-3xl p-[2px] transition-all duration-300 hover:shadow-xl",
                isActive
                    ? "bg-gradient-to-br from-[#0f4c81] to-[#9c27b0]"
                    : "bg-gradient-to-br from-[#0f4c8133] to-[#9c27b033] hover:from-[#0f4c81] hover:to-[#9c27b0]"
            )}
        >
            <div className={cn(
                "flex h-full w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-[calc(1.5rem-2px)] p-8 text-center transition-all duration-300",
                isActive
                    ? "bg-transparent text-white"
                    : "bg-white text-gray-600 hover:bg-transparent hover:text-white"
            )}>
                <h3 className={cn(
                    "text-lg font-bold transition-colors duration-300",
                    isActive ? "text-white" : "gradient-text group-hover:text-white group-hover:[-webkit-text-fill-color:white] "
                )}>
                    {title}
                </h3>

                <p className={cn(
                    "text-xs leading-relaxed opacity-80 transition-colors duration-300",
                    isActive ? "text-blue-100" : "text-gray-500 group-hover:text-blue-100"
                )}>
                    {description}
                </p>

                {Icon && <div className="mt-2 flex items-center justify-center">
                    <span className="mr-2 text-lg font-light opacity-60">+</span>
                    <Icon className={cn("h-6 w-6 transition-colors duration-300", isActive ? "text-white" : "text-[#9c27b0] group-hover:text-white")} />
                </div>}
            </div>
        </div>
    )
}
