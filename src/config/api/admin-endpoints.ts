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
    }
}