import { Routes, Route } from "react-router-dom"
import Login from "@/pages/Login"
import Dashboard from "@/pages/Dashboard"
import Protector from "@/routes/Protector"
import DashboardLayout from "@/layouts/DashboardLayout"
import OrganizationManagement from "@/pages/OrganizationManagement"
import AddOrganization from "@/pages/AddOrganization"
import UserDoctorManagement from "@/pages/UserDoctorManagement"
import PatientManagement from "@/pages/PatientManagement"
import DataManagement from "@/pages/DataManagement"
import LicenseManagement from "@/pages/LicenseManagement"
import IntegrationManagement from "@/pages/IntegrationManagement"
import EditOrganization from "@/pages/EditOrganization"
import AssignAdmin from "@/pages/AssignAdmin"

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}
            <Route element={<Protector />}>
                <Route path="/dashboard" element={<Dashboard />} />

                {/* Management Pages with Layout */}
                <Route element={<DashboardLayout />}>
                    <Route path="/organization" element={<OrganizationManagement />} />
                    <Route path="/organization/add" element={<AddOrganization />} />
                    <Route path="/organization/edit/:id" element={<EditOrganization />} />
                    <Route path="/users-doctors" element={<UserDoctorManagement />} />
                    <Route path="/patients" element={<PatientManagement />} />
                    <Route path="/data" element={<DataManagement />} />
                    <Route path="/licenses" element={<LicenseManagement />} />
                    <Route path="/integrations" element={<IntegrationManagement />} />
                    <Route path="/organization/assign-admin/:id" element={<AssignAdmin />} />
                </Route>
            </Route>
        </Routes>
    )
}
