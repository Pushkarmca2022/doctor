import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

// Replace with actual logo import if available, or use text for now
// import smallLogo from "@/assets/small-logo.png" 

interface PaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
    return (
        <div className="flex items-center justify-between py-4">
            {/* Logo Section */}
            <div className="flex items-center gap-2">
                {/* Placeholder for 4baseCare logo */}
                <div className="flex items-center gap-1">
                    <span className="font-bold text-gray-700">4base</span>
                    <span className="text-blue-600">Care</span>
                </div>
                <span className="text-xs text-gray-400">Together We Beat Cancer</span>
            </div>


            <div className="flex items-center gap-2 text-sm text-gray-600">
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 gap-1 pl-2.5 text-gray-500 hover:text-gray-900"
                    disabled={currentPage <= 1}
                    onClick={() => onPageChange(currentPage - 1)}
                >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                </Button>

                <div className="flex items-center gap-1">
                    {(() => {
                        const pages = [];
                        if (totalPages <= 7) {
                            for (let i = 1; i <= totalPages; i++) pages.push(i);
                        } else {
                            if (currentPage <= 4) {
                                for (let i = 1; i <= 5; i++) pages.push(i);
                                pages.push('...');
                                pages.push(totalPages);
                            } else if (currentPage >= totalPages - 3) {
                                pages.push(1);
                                pages.push('...');
                                for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
                            } else {
                                pages.push(1);
                                pages.push('...');
                                pages.push(currentPage - 1);
                                pages.push(currentPage);
                                pages.push(currentPage + 1);
                                pages.push('...');
                                pages.push(totalPages);
                            }
                        }

                        return pages.map((page, index) => (
                            page === '...' ? (
                                <span key={`ellipsis-${index}`} className="px-1">...</span>
                            ) : (
                                <button
                                    key={page}
                                    className={`h-8 w-8 rounded-full ${currentPage === page ? 'bg-gradient-to-r from-[#0f4c81] to-[#9c27b0] text-white shadow-sm' : 'hover:bg-gray-100'}`}
                                    onClick={() => onPageChange(page as number)}
                                >
                                    {page}
                                </button>
                            )
                        ));
                    })()}
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 gap-1 pr-2.5 text-purple-600 hover:text-purple-700 font-medium"
                    disabled={currentPage >= totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                >
                    Next
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
        </div>
    )
}
