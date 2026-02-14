import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function Home() {
    return (
        <div className="flex h-screen flex-col items-center justify-center space-y-4 bg-background text-foreground">
            <h1 className="text-4xl font-bold">Admin Auth</h1>
            <p className="text-muted-foreground">A simple authentication example using Vite + React + Zustand + shadcn/ui.</p>
            <div className="flex gap-4">
                <Link to="/login">
                    <Button>Login</Button>
                </Link>
                <Link to="/dashboard">
                    <Button variant="secondary">Dashboard</Button>
                </Link>
            </div>
        </div>
    )
}
