import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronDown, Plus } from "lucide-react"

export function OrganizationForm() {
    return (

        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-[#0f4c81]">Organization Information</h1>
                <Button
                    className="bg-gradient-to-r from-[#0f4c81] to-[#9c27b0] text-white rounded-full px-8 hover:opacity-90 transition-opacity"
                    type="submit"
                    form="organization-form"
                >
                    Save
                </Button>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-[#0f4c81]">Organization Details</h2>
                    <Button variant="ghost" size="sm">
                        <ChevronDown className="h-5 w-5 text-gray-400" />
                    </Button>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    {/* Organization Name */}
                    <div className="col-span-2">
                        <Label className="text-gray-600 text-xs mb-1 block">Organization Name</Label>
                        <Input placeholder="Type organization name here..." className="bg-gray-50 border-gray-200" />
                    </div>

                    {/* Address Line */}
                    <div className="col-span-2">
                        <Label className="text-blue-600 text-xs mb-1 block font-medium">Address Line</Label>
                        <Input placeholder="Type address here..." className="bg-gray-50 border-blue-500 border-2" />
                    </div>

                    {/* Country & Postal Code */}
                    <div>
                        <Label className="text-gray-600 text-xs mb-1 block">Country</Label>
                        <div className="relative">
                            <select className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>Select Country</option>
                                <option>India</option>
                                <option>USA</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div>
                        <Label className="text-gray-600 text-xs mb-1 block">Postal Code</Label>
                        <Input placeholder="Type Postal Code..." className="bg-gray-50 border-gray-200" />
                    </div>

                    {/* State & City */}
                    <div>
                        <Label className="text-gray-600 text-xs mb-1 block">State</Label>
                        <div className="relative">
                            <select className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>Select State</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div>
                        <Label className="text-gray-600 text-xs mb-1 block">City</Label>
                        <div className="relative">
                            <select className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>Select City</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Email Address */}
                    <div className="col-span-2">
                        <Label className="text-gray-600 text-xs mb-1 block">Email Address</Label>
                        <Input placeholder="Type email id here..." className="bg-gray-50 border-gray-200" />
                    </div>

                    {/* Contact Number */}
                    <div className="col-span-2 grid grid-cols-4 gap-4">
                        <div className="col-span-1">
                            <Label className="text-gray-600 text-xs mb-1 block">Contact Number</Label>
                            <div className="relative">
                                <select className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option>+91</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
                            </div>
                        </div>
                        <div className="col-span-3">
                            <Label className="text-transparent text-xs mb-1 block select-none">.</Label>
                            <Input placeholder="Type contact number here..." className="bg-gray-50 border-gray-200" />
                        </div>
                    </div>

                    {/* Is Enterprise Organization? */}
                    <div className="col-span-2">
                        <Label className="text-gray-600 text-xs mb-2 block">Is Enterprise Organization?</Label>
                        <div className="flex items-center gap-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <div className="h-4 w-4 rounded-full border border-gray-300"></div>
                                <span className="text-sm text-gray-600">Yes</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <div className="h-4 w-4 rounded-full border border-gray-300"></div>
                                <span className="text-sm text-gray-600">No</span>
                            </label>
                        </div>
                    </div>

                    {/* Account Status */}
                    <div className="col-span-2">
                        <Label className="text-gray-600 text-xs mb-1 block">Account Status</Label>
                        <div className="relative w-1/3">
                            <select className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-sm text-green-600 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>Active</option>
                                <option>Inactive</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Licensing Configuration */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">LICENSING CONFIGURATION</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 items-center">
                            <Label className="text-sm text-gray-600">No. of Org. Hospital and Org. Lab Licenses</Label>
                            <Input placeholder="Type number..." className="bg-gray-50 border-gray-200" />
                        </div>
                        <div className="grid grid-cols-2 gap-4 items-center">
                            <Label className="text-sm text-gray-600">No. of Hosp. Lab Licenses</Label>
                            <Input placeholder="Type number..." className="bg-gray-50 border-gray-200" />
                        </div>

                        <div className="grid grid-cols-2 gap-4 items-start">
                            <Label className="text-sm text-gray-600 mt-2">App Access</Label>
                            <div className="flex flex-wrap gap-4">
                                {['OBL', 'OBC', 'OBG', 'OTI', 'GCDA', 'OBD'].map((app) => (
                                    <label key={app} className="flex items-center gap-2 cursor-pointer">
                                        <div className="h-4 w-4 rounded border border-gray-300"></div>
                                        <span className="text-sm text-gray-600">{app}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Organization ID Sequence */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">ORGANIZATION ID SEQUENCE</h3>
                    <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg">
                        <Label className="text-sm text-gray-600 min-w-[120px]">Organization Prefix</Label>
                        <div className="flex items-center gap-2 flex-1">
                            <span className="text-sm text-gray-400 italic">Add Text</span>
                            <Plus className="h-4 w-4 text-blue-500" />
                            <span className="text-sm text-gray-400 italic">Add Number</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label className="text-sm text-gray-600">Org. ID</Label>
                            <span className="text-sm text-gray-400">#####</span>
                        </div>
                    </div>
                </div>

                {/* Account & Login Settings */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <div className="flex items-center justify-between cursor-pointer">
                        <h2 className="text-lg font-normal text-gray-700">Account & Login Settings</h2>
                        <ChevronDown className="h-5 w-5 text-gray-400" />
                    </div>
                </div>
            </div>
        </  div>
    )
}
