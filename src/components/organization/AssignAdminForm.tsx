import { useState } from "react"
import { ChevronDown, ChevronUp, Eye, CheckCircle2 } from "lucide-react"

export function AssignAdminForm() {
    const [openSections, setOpenSections] = useState({
        contact: true,
        personal: true,
        account: true
    })

    const toggleSection = (section: keyof typeof openSections) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-semibold text-[#0f4c81]">User / Doctor Information</h1>
                <button className="bg-[#6366f1] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#5558dd] transition-colors">
                    Save
                </button>
            </div>

            {/* Contact Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleSection('contact')}
                >
                    <h2 className="text-lg font-medium text-gray-800">Contact Details</h2>
                    {openSections.contact ? <ChevronUp className="h-5 w-5 text-gray-400" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
                </div>

                {openSections.contact && (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                value="k.guhawa@gmail.com"
                                readOnly
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    className="w-20 rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm text-center outline-none focus:border-blue-500"
                                    value="+ 91"
                                    readOnly
                                />
                                <input
                                    type="text"
                                    className="flex-1 rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                    value="98765 43210"
                                    readOnly
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Personal Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleSection('personal')}
                >
                    <h2 className="text-lg font-medium text-gray-800">Personal Details</h2>
                    {openSections.personal ? <ChevronUp className="h-5 w-5 text-gray-400" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
                </div>

                {openSections.personal && (
                    <div className="mt-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">User ID</label>
                                <span className="text-sm font-semibold text-pink-500">4BC-00001</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                <input
                                    type="text"
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm outline-none"
                                    value="Kaetlin"
                                    readOnly
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                <input
                                    type="text"
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm outline-none"
                                    value="Guhawa"
                                    readOnly
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                                    <div className="text-sm text-gray-900 border-b border-gray-100 pb-1">India</div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                                    <div className="text-sm text-gray-900 border-b border-gray-100 pb-1">400 097</div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                                    <div className="text-sm text-gray-900 border-b border-gray-100 pb-1">Maharashtra</div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                    <div className="text-sm text-gray-900 border-b border-gray-100 pb-1">Mumbai</div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex items-center gap-6">
                                <label className="text-sm font-medium text-gray-700 min-w-[120px]">Is 4baseCare User</label>
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <div className="w-4 h-4 rounded-full border border-blue-500 flex items-center justify-center">
                                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                                        </div>
                                        <span className="text-sm text-gray-700">Yes</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <div className="w-4 h-4 rounded-full border border-gray-300"></div>
                                        <span className="text-sm text-gray-700">No</span>
                                    </label>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <label className="text-sm font-medium text-gray-700 min-w-[120px]">Is Doctor</label>
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <div className="w-4 h-4 rounded-full border border-blue-500 flex items-center justify-center">
                                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                                        </div>
                                        <span className="text-sm text-gray-700">Yes</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <div className="w-4 h-4 rounded-full border border-gray-300"></div>
                                        <span className="text-sm text-gray-700">No</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                    <span className="text-sm font-medium text-gray-700">Registration Number</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm text-gray-600">8293 8474 9101</span>
                                    <span className="text-xs font-medium text-blue-600 cursor-pointer hover:underline">Update</span>
                                    <CheckCircle2 className="h-5 w-5 text-purple-600" />
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                <span className="text-sm font-medium text-gray-700 min-w-[150px]">Doctor Specialization</span>
                                <span className="text-sm text-gray-600">DM Oncology</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Account & Login Settings */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleSection('account')}
                >
                    <h2 className="text-lg font-medium text-gray-800">Account & Login Settings</h2>
                    {openSections.account ? <ChevronUp className="h-5 w-5 text-gray-400" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
                </div>

                {openSections.account && (
                    <div className="mt-6 space-y-4">
                        <div className="flex justify-between items-center py-2 border-b border-gray-50">
                            <span className="text-sm text-gray-600 font-medium">Account Status</span>
                            <span className="text-sm text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full">Active</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                            <span className="text-sm text-gray-600 font-medium">Password</span>
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray-500">********</span>
                                <Eye className="h-4 w-4 text-blue-500 cursor-pointer" />
                                <button className="text-blue-500 hover:text-blue-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
