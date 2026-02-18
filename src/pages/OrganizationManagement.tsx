import { useRef, useMemo, useEffect } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { OrganizationTable } from "@/components/organization/OrganizationTable"
import { Pagination } from "@/components/common/Pagination"
import { useOrganizationStore } from "@/store/organizationStore"

export default function OrganizationManagement() {
    const navigate = useNavigate()
    const [searchParamsURL, setSearchParamsURL] = useSearchParams()

    // Store
    const { organizations, total, fetchOrganizations, limit } = useOrganizationStore()

    // 1. Read URL Params
    const pageParam = Number(searchParamsURL.get('page')) || 1;
    const limitParam = 5;
    const sortParam = searchParamsURL.get('sort') || undefined;
    const orderParam = (searchParamsURL.get('order') as 'asc' | 'desc') || undefined;

    // Derive current search object from URL params (excluding reserved keys)
    const currentSearchParams = useMemo(() => {
        const reservedKeys = ['page', 'limit', 'sort', 'order'];
        const params: Record<string, string> = {};
        searchParamsURL.forEach((value, key) => {
            if (!reservedKeys.includes(key) && value) {
                params[key] = value;
            }
        });
        return params;
    }, [searchParamsURL]); // Depend on searchParamsURL directly

    // Construct search string for API
    const searchString = useMemo(() => {
        return Object.keys(currentSearchParams).length > 0 ? JSON.stringify(currentSearchParams) : "";
    }, [currentSearchParams]);


    // 3. Sync URL -> Store/API
    useEffect(() => {
        fetchOrganizations(pageParam, limitParam, searchString, sortParam, orderParam)
    }, [fetchOrganizations, pageParam, limitParam, searchString, sortParam, orderParam]);


    // 4. Update URL Helper
    const updateURL = (newPage: number, newSearchParamsObj: Record<string, string>, newSort?: string, newOrder?: string) => {
        const params = new URLSearchParams();

        if (newPage > 1) params.set('page', String(newPage));
        if (newSort) params.set('sort', newSort);
        if (newOrder) params.set('order', newOrder);

        // Spread search params
        Object.entries(newSearchParamsObj).forEach(([key, value]) => {
            if (value && value.trim() !== "") {
                params.set(key, value);
            }
        });

        setSearchParamsURL(params);
    };

    // 5. Handlers (Update URL only)

    const handlePageChange = (newPage: number) => {
        updateURL(newPage, currentSearchParams, sortParam, orderParam);
    }

    const handleSearch = (newParams: Record<string, string>) => {
        // Reset to page 1 on search
        updateURL(1, newParams, sortParam, orderParam);
    }

    const handleSort = (key: string) => {
        let newOrder: 'asc' | 'desc' = 'asc';
        if (sortParam === key && orderParam === 'asc') {
            newOrder = 'desc';
        }

        updateURL(pageParam, currentSearchParams, key, newOrder);
    }

    const totalPages = Math.ceil(total / limitParam) || 1;
    const endIdx = (total > 0) ? Math.min(pageParam * limitParam, total) : 0;

    return (
        <div className="container mx-auto px-4 py-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-semibold text-gray-800">
                    Organization Management <span className="ml-2 text-sm font-normal text-gray-500">({endIdx} of {total})</span>
                </h1>

                <Button
                    onClick={() => navigate("/organization/add")}
                    className="bg-[#f3e8ff] text-[#9c27b0] hover:bg-[#e9d5fc] border border-[#e9d5fc] hover:border-[#dcbbf9] shadow-sm rounded-full px-6"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Organization
                </Button>
            </div>

            {/* Table */}
            <OrganizationTable
                data={organizations}
                onSearch={handleSearch}
                onSort={handleSort}
                sortBy={sortParam}
                sortOrder={orderParam}
                searchParams={currentSearchParams}
            />

            {/* Footer / Pagination */}
            <Pagination
                currentPage={pageParam}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />
        </div>
    )
}
