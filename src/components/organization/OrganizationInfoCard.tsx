import { Plus } from "lucide-react"

export function OrganizationInfoCard() {
    const currentDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' })

    return (
        <div className="space-y-6">
            {/* Logo / Name Card */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex flex-col items-center text-center">
                    <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 border-2 border-dashed border-gray-200">
                        <Plus className="h-8 w-8 text-purple-500" />
                    </div>

                    <h2 className="text-xl font-bold text-[#0f4c81]">Organization Name</h2>
                    <p className="text-sm font-medium text-gray-500">Organization ID</p>

                    <div className="mt-2 w-full space-y-1">
                        <div className="h-4 w-full rounded bg-gray-100"></div>
                        <div className="h-4 w-2/3 mx-auto rounded bg-gray-100"></div>
                    </div>
                </div>
            </div>

            {/* Application Data */}
            <div className="rounded-2xl bg-white p-6 shadow-sm space-y-4 text-sm text-gray-600">
                <div className="flex justify-between">
                    <span>Creation Date</span>
                    <span className="font-medium">{currentDate}</span>
                </div>
                <div className="flex justify-between">
                    <span>Total Doctors</span>
                    <span className="font-medium">—</span>
                </div>
                <div className="flex justify-between">
                    <span>Last Updated At</span>
                    <span className="font-medium">{currentDate}, 16:05:29 IST</span>
                </div>
                <div className="flex justify-between">
                    <span>Last Updated By</span>
                    <span className="font-medium">UID / Ramesh Rao</span>
                </div>
            </div>
        </div>
    )
}
