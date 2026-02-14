import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { DashboardHeader } from "@/components/DashboardHeader"
import { DashboardCard } from "@/components/DashboardCard"
import { Building2, Users, UserCircle, Database, FileKey, Link as LinkIcon } from "lucide-react"


export default function Dashboard() {
    const navigate = useNavigate()
    const [activeIndex, setActiveIndex] = useState<number | null>(-1)

    const modules = [
        {
            title: "Organization Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",
            icon: Building2,
            path: "/organization",
        },
        {
            title: "User & Doctor Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",
            icon: Users,
            path: "/users-doctors",
        },
        {
            title: "Patient Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",
            icon: UserCircle,
            path: "/patients",
        },
        {
            title: "Data Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",
            icon: Database,
            path: "/data",
        },
        {
            title: "License Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",
            icon: FileKey,
            path: "/licenses",
        },
        {
            title: "Integration Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",
            icon: LinkIcon,
            path: "/integrations",
        },
    ]

    const handleCardClick = (index: number, path: string) => {
        setActiveIndex(index)
        // Add a small delay to show the active state before navigating if desired, 
        // or navigate immediately.
        navigate(path)
    }

    return (
        <div className="min-h-screen bg-gray-50/50">
            <DashboardHeader />

            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {modules.map((module, index) => (
                        <DashboardCard
                            key={index}
                            title={module.title}
                            description={module.description}
                            icon={module.icon}
                            variant={index === activeIndex ? "active" : "default"}
                            onClick={() => handleCardClick(index, module.path)}
                        />
                    ))}
                </div>
            </main>
        </div>
    )
}
