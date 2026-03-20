import type { ActivitySearchParams, UserRegister } from "../../types/activityTypes"
import type { FlightOrderParams, FlightPricingParams, FlightSearchApiParams, MultiCityFlightSearchApiParams, PaymentInitiateRequest } from "../../types/flightTypes"
import axiosInstance from "./axios.config"

export const locations = {
    search: (params: { keyword: string }) => {
        return axiosInstance.get(`locations/search`, { params });
    }
}

export const flights = {
    search: (params: FlightSearchApiParams) => {
        return axiosInstance.get("flights/search", { params });
    },
    multicitySearch: (params: MultiCityFlightSearchApiParams) => {
        return axiosInstance.post("flights/search", params);
    },
    confirmPrice: (params: FlightPricingParams) => {
        return axiosInstance.get("flights/price", { params });
    },
    bookFlight: (params: FlightOrderParams) => {
        return axiosInstance.post("flights/flight-order", params);
    },
    fetchFlightOrder: (orderId: string) => {
        return axiosInstance.get(`flights/flight-order/${orderId}`)
    },
    createBooking: (bookingData: any) => {
        return axiosInstance.post("flights/flight-order", bookingData);
    },
    getBooking: (orderId: string) => {
        return axiosInstance.get(`flights/flight-order/${orderId}`);
    },
    bookingPayment: (params: PaymentInitiateRequest) => {
        return axiosInstance.post("payment/initiate", params);
    },
    paymentStatusPoll: (txnid: string | null) => {
        return axiosInstance.get(`payment/status?txnid=${txnid}`);
    },
    bookingAfterPayment: (txnid: string | null) => {
        return axiosInstance.get(`payment/bookings/${txnid}`);
    }
}

export const activities = {
    getActivities: (params: ActivitySearchParams) => {
        return axiosInstance.get("activities", { params });
    }
}

export const hotels = {
    search: (params: any) => {
        return axiosInstance.post("hotels/offers", params);
    },
    confirm: (params: string) => {
        return axiosInstance.get(`/hotels/offer-details?offerId=${params}`);
    },
    book: (bookingData: any) => {
        return axiosInstance.post("hotels/book", bookingData);
    }
}

export const user = {
    userExists: () => {
        return axiosInstance.get("user-profile/check-user-exists")
    },
    userRegister: (params: UserRegister) => {
        return axiosInstance.post("user-profile/register", params)
    },
    getProfile: () => {
        return axiosInstance.get("user-profile");
    },
    updateProfile: (params: any) => {
        return axiosInstance.put("user-profile", params);
    }
}