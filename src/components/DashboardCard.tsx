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
                "group relative flex cursor-pointer flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl border p-8 text-center transition-all duration-300 hover:shadow-xl",
                isActive
                    ? "bg-gradient-to-br from-[#0f4c81] to-[#9c27b0] text-white border-transparent shadow-xl"
                    : "bg-gradient-to-br from-[#03619B05] to-[#C946CF05]  border-gray-100 text-gray-600 hover:border-transparent hover:bg-gradient-to-br hover:from-[#0f4c81] hover:to-[#9c27b0] hover:text-white"
            )}
        >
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
    )
}
