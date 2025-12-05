import { Route, Routes } from "react-router-dom"
import AdminLayout from "../pages/admin/AdminLayout"
import AdminHome from "../pages/admin/AdminHome"
import AdminLogin from "../pages/admin/AdminLogin"
import AdminBookings from "../pages/admin/AdminBookings"
import AdminProtectedRoute from "./AdminProtectedRoute"
import PriceRuleAdmin from "../pages/admin/PriceRuleAdmin"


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
                </Route>
            </Route>
        </Routes>
    </>
  )
}

export default AdminRoutes;