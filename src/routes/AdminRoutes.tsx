import { Route, Routes } from "react-router-dom";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminLayout from "../pages/admin/AdminLayout";
import AdminHome from "../pages/admin/AdminHome";
import AdminBookings from "../pages/admin/AdminBookings";
import PriceRuleAdmin from "../pages/admin/PriceRuleAdmin";
import ReservationDashboard from "../pages/admin/ReservationDashboard";

function AdminRoutes() {
    return (
        <>
            <Routes>
                <Route path="admin">
                    <Route path="login" element={<AdminLogin />} />
                    <Route element={
                        // <AdminProtectedRoute>
                        <AdminLayout />
                        // </AdminProtectedRoute>
                    } >
                        <Route index element={<AdminHome />} />
                        <Route path="bookings" element={<AdminBookings />} />
                        <Route path="price-rules" element={<PriceRuleAdmin />} />
                        <Route path="reservation-dashboard" element={<ReservationDashboard />} />
                    </Route>
                </Route>
            </Routes>
        </>
    )
}

export default AdminRoutes;