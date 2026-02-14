import { useLoaderStore } from "@/store/loaderStore"
import { Loader2 } from "lucide-react"

export function GlobalLoader() {
    const isLoading = useLoaderStore((state) => state.isLoading)

    if (!isLoading) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white p-4 rounded-full shadow-lg">
                <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
            </div>
        </div>
    )
}
