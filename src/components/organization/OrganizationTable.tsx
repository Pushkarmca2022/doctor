import { useState, useCallback, useEffect } from "react"
import type { Organization } from "@/types/organization"
import { ArrowUpDown, CheckCircle, XCircle, Trash2, Search, ChevronUp, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useOrganizationStore } from "@/store/organizationStore"
import { useNavigate } from "react-router-dom"
import { debounce } from "lodash"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

interface OrganizationTableProps {
    data: Organization[]
    onSearch?: (query: Record<string, string>) => void
    onSort?: (key: string) => void
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
    searchParams?: Record<string, string>
}

export function OrganizationTable({ data, onSearch, onSort, sortBy, sortOrder, searchParams: initialSearchParams }: OrganizationTableProps) {
    const deleteOrganization = useOrganizationStore((state) => state.deleteOrganization)
    const navigate = useNavigate()
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [orgToDelete, setOrgToDelete] = useState<string | null>(null)

    // Search State
    const [activeSearchCol, setActiveSearchCol] = useState<string | null>(null)
    const [searchQuery, setSearchQuery] = useState<Record<string, string>>(initialSearchParams || {})

    // Sync validation with parent prop if it changes (e.g. navigation)
    useEffect(() => {
        if (initialSearchParams) {
            setSearchQuery(initialSearchParams);
        }
    }, [initialSearchParams]);

    const handleDeleteClick = (id: string) => {
        setOrgToDelete(id)
        setDeleteDialogOpen(true)
    }

    const confirmDelete = async () => {
        if (orgToDelete) {
            await deleteOrganization(orgToDelete)
            setDeleteDialogOpen(false)
            setOrgToDelete(null)
        }
    }

    const toggleSearch = (col: string) => {
        if (activeSearchCol === col) {
            setActiveSearchCol(null)
        } else {
            setActiveSearchCol(col)
        }
    }

    // Debounce the search callback
    const debouncedOnSearch = useCallback(
        debounce((query: Record<string, string>) => {
            onSearch?.(query)
        }, 500),
        [onSearch]
    )

    const handleSearchChange = (col: string, value: string) => {
        const newQuery = { ...searchQuery, [col]: value }
        setSearchQuery(newQuery)
        debouncedOnSearch(newQuery)
    }

    // Removed FilteredData - now handled by server side via onSearch

    const renderHeader = (label: string, key: string, sortable = true, isSearch = true) => {
        const isActive = activeSearchCol === key;
        const isSorted = sortBy === key;

        return (
            <th className="px-6 py-4 font-medium align-top">
                {isActive ? (
                    <div className="flex items-center">
                        <Input
                            autoFocus
                            placeholder={`Search ${label}...`}
                            className="h-8 text-xs w-full min-w-[120px]"
                            value={searchQuery[key] || ""}
                            onChange={(e) => handleSearchChange(key, e.target.value)}
                            onBlur={() => {
                                // Keep open for better UX or close if needed
                            }}
                        />
                        <Button variant="ghost" size="sm" className="ml-1 h-6 w-6 p-0" onClick={() => { handleSearchChange(key, ""); setActiveSearchCol(null); }}>
                            <XCircle className="h-4 w-4 text-gray-400" />
                        </Button>
                    </div>
                ) : (
                    <div className="flex items-center gap-2  hover:text-gray-700 group">
                        {/* Search Icon Trigger */}
                        {isSearch && <Search
                            className={cn("h-4 w-4 text-gray-400 hover:text-blue-500 transition-colors cursor-pointer", searchQuery[key] && "text-blue-500")}
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleSearch(key);
                            }}
                        />}
                        <div
                            className={cn("flex items-center gap-2", sortable && "cursor-pointer select-none")}
                            onClick={() => sortable && onSort?.(key)}
                        >
                            <span>{label}</span>
                            {sortable && (
                                isSorted ? (
                                    sortOrder === 'asc' ? <ChevronUp className="h-3 w-3 text-blue-600" /> : <ChevronDown className="h-3 w-3 text-blue-600" />
                                ) : (
                                    <ArrowUpDown className="h-3 w-3 text-gray-300" />
                                )
                            )}
                        </div>
                    </div>
                )}
            </th>
        )
    }

    // Safety check if data is undefined/null
    if (!data) return null;
    return (
        <>
            <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-gray-100">
                <div className="overflow-x-auto min-h-[400px]">
                    <table className="w-full whitespace-nowrap text-left text-sm">
                        <thead className="bg-gray-50 text-gray-500">
                            <tr>
                                {renderHeader("Org. ID", "orgId", false, false)}
                                {renderHeader("Hospital ID/Org. Lab ID", "hospitalId")}
                                {renderHeader("Hospital Lab ID", "hospitalLabId")}
                                {renderHeader("Lab/Hospital Name", "name")}
                                {renderHeader("Entity", "entityType", false)}
                                {renderHeader("Enterprise", "is_enterprise")}
                                {/* {renderHeader("Status", "status", false)} */}
                                <th className="px-4 py-4 font-medium text-center">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {data.length > 0 ? (
                                data.map((org) => (
                                    <tr key={org.id} className="hover:bg-[#e5f2ff] transition-colors cursor-pointer" onClick={() => navigate(`/organization/edit/${org.id}`)}>
                                        <td className="py-4 px-4 text-gray-500 font-medium">{org.orgId}</td>
                                        <td className="py-4 px-4 text-gray-500">{org.hospital_code}</td>
                                        <td className="py-4 px-4 text-gray-500">{org.lab_code}</td>
                                        <td className="py-4 px-4 text-[#0f4c81] font-medium">{org.name}</td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-2">
                                                <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">
                                                    {(org.entityType || "Global")[0]}
                                                </div>
                                                <span className="text-gray-600">{org.entityType || "Global"}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 text-center">
                                            {org.is_enterprise ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <XCircle className="h-5 w-5 text-gray-300 mx-auto" />}
                                        </td>
                                        <td className="py-4 px-4 text-center">
                                            <div className={cn("h-3 w-3 rounded-full mx-auto",
                                                org.status === 'Active' ? "bg-green-500" :
                                                    org.status === 'Inactive' ? "bg-red-500" : "bg-gray-400"
                                            )}></div>
                                        </td>
                                        {/* <td className="py-4 px-4 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); handleDeleteClick(org.id!); }}>
                                                    <Trash2 className="h-4 w-4 text-red-500" />
                                                </Button>
                                            </div>
                                        </td> */}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={8} className="h-[400px] text-center text-gray-500 align-middle">
                                        No organizations found matching your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Organization</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete this organization? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                        <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}
