import type { Organization } from "@/types/organization"
import { Globe, Building2, Share2, ArrowUpDown } from "lucide-react"

interface OrganizationTableProps {
    data: Organization[]
}

export function OrganizationTable({ data }: OrganizationTableProps) {
    return (
        <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-gray-100">
            <div className="overflow-x-auto">
                <table className="w-full whitespace-nowrap text-left text-sm">
                    <thead className="bg-gray-50 text-gray-500">
                        <tr>
                            <th className="px-6 py-4 font-medium">Org. ID</th>
                            <th className="px-6 py-4 font-medium">
                                <div className="flex items-center gap-1 cursor-pointer hover:text-gray-700">
                                    Hospital ID/Org. Lab ID
                                    <ArrowUpDown className="h-3 w-3" />
                                </div>
                            </th>
                            <th className="px-6 py-4 font-medium">
                                <div className="flex items-center gap-1 cursor-pointer hover:text-gray-700">
                                    Hospital Lab ID
                                    <ArrowUpDown className="h-3 w-3" />
                                </div>
                            </th>
                            <th className="px-6 py-4 font-medium">
                                <div className="flex items-center gap-1 cursor-pointer hover:text-gray-700">
                                    Lab/Hospital Name
                                    <ArrowUpDown className="h-3 w-3" />
                                </div>
                            </th>
                            <th className="px-6 py-4 font-medium">
                                <div className="flex items-center gap-1">
                                    Entity
                                </div>
                            </th>
                            <th className="px-6 py-4 font-medium">
                                <div className="flex items-center gap-1">
                                    Enterprise
                                    <ArrowUpDown className="h-3 w-3" />
                                </div>
                            </th>
                            <th className="px-6 py-4 font-medium">
                                <div className="flex items-center gap-1">
                                    Status
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {data.map((org) => (
                            <tr key={org.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 text-gray-600">{org.orgId}</td>
                                <td className="px-6 py-4 text-gray-600 font-medium">{org.hospitalId || "-"}</td>
                                <td className="px-6 py-4 text-gray-600 font-medium">{org.hospitalLabId || "-"}</td>
                                <td className="px-6 py-4 text-gray-900">{org.name}</td>
                                <td className="px-6 py-4 text-gray-500">
                                    {org.entityType === 'Global' ? (
                                        <Globe className="h-4 w-4" />
                                    ) : (
                                        <Building2 className="h-4 w-4" />
                                    )}
                                </td>
                                <td className="px-6 py-4 text-gray-500">
                                    {org.isEnterprise && <Share2 className="h-4 w-4 rotate-90" />}
                                </td>
                                <td className="px-6 py-4">
                                    <div className={`h-3 w-3 rounded-full ${org.status === 'Active' ? 'bg-green-500' :
                                        org.status === 'Pending' ? 'bg-purple-500' : 'bg-gray-300'
                                        }`} title={org.status}></div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {data.length === 0 && (
                <div className="p-8 text-center text-gray-500">
                    No organizations found.
                </div>
            )}
        </div>
    )
}
