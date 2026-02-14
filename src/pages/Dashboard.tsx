import { useState } from "react"
import { DashboardHeader } from "@/components/DashboardHeader"
import { DashboardCard } from "@/components/DashboardCard"
import { Building2, Users, UserCircle, Database, FileKey, Link as LinkIcon } from "lucide-react"


export default function Dashboard() {
    const [activeIndex, setActiveIndex] = useState<number | null>(0)

    const modules = [
        {
            title: "Organization Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",
            icon: Building2,
            variant: "active" as const,
        },
        {
            title: "User & Doctor Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",
            icon: Users,
        },
        {
            title: "Patient Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",
            icon: UserCircle,
        },
        {
            title: "Data Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",

        },
        {
            title: "License Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",

        },
        {
            title: "Integration Management",
            description: "Lorem Ipsum Lorem Smit Lorem Ipsum Dorem Smit Lorem Ipsum Dorem Smit",

        },
    ]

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
                            onClick={() => setActiveIndex(index)}
                        />
                    ))}
                </div>
            </main>
        </div>
    )
}
