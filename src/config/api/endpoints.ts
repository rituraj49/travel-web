import type { activityParams } from "../../types/activityTypes"
import type { flightOrderParams, flightPricingParams, flightSearchParams } from "../../types/flightTypes"
import axiosInstance from "./axios.config"

export const locations = {
    search: (params: { keyword: string }) => {
        return axiosInstance.get(`locations/search`, { params });
    }
}

export const flights = {
    search: (params: flightSearchParams) => {
        return axiosInstance.get("flights/search", { params });
    },
    confirmPrice: (params: flightPricingParams) => {
        return axiosInstance.get("flights/price", { params });
    },
    bookFlight: (params: flightOrderParams) => {
        return axiosInstance.post("flights/flight-order", params);
    },
    fetchFlightOrder: (orderId: string) => {
        return axiosInstance.get(`flights/flight-order/${orderId}`)
    }
}

export const activities = {
    getActivities: (params: activityParams) => {
        return axiosInstance.get("activities", { params });
    }
}