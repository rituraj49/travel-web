import axiosInstance from "./axios.config"

export const tboBookings = {
    fetchAll: (params: any) => {
        return axiosInstance.get("tbo/admin/bookings", { params });
    },
    updateBookingStatus: (params: { bookingId: string; status: string }) => {
        return axiosInstance.post("tbo/admin/bookings/update-status", params);
    },
    getFilteredReservations: (params: any) => {
        return axiosInstance.get("tbo/admin/filter", { params });
    },
    getPricingRules: () => {
        return axiosInstance.get("admin/pricing");
    },
    createPricingRule: (data: any) => {
        return axiosInstance.post("admin/pricing", data);
    },
    updatePricingRule: (id: string, data: any) => {
        return axiosInstance.put(`admin/pricing/${id}`, data);
    },
    deletePricingRule: (id: string) => {
        return axiosInstance.delete(`admin/pricing/${id}`);
    }
}