import type { ActivitySearchParams } from "../../types/activityTypes"
import type { FlightOrderRequest, FlightPricingParams, FlightSearchApiParams, MulticitySearchApiParams, TBOFareQuoteRequest, TboFetchFlightBookingRequest, TBOFlightBookRequest, TBOFareRulesRequest, PaymentInitiateRequest } from "../../types/flightTypes"
import axiosInstance from "./axios.config"

export const locations = {
    search: (params: { keyword: string }) => {
        return axiosInstance.get(`locations/search`, { params });
    }
}

export const flights = {
    search: (params: FlightSearchApiParams) => {
        return axiosInstance.get("tbo/flights/search", { params });
    },
    multicitySearch: (params: MulticitySearchApiParams) => {
        return axiosInstance.post("tbo/flights/search", params);
    },
    fareQuote: (params: TBOFareQuoteRequest) => {
        return axiosInstance.post("tbo/flights/fare-quote", params);
    },
    fareRules: (params: TBOFareRulesRequest) => {
        return axiosInstance.post("tbo/flights/fare-rules", params);
    },
    confirmPrice: (params: FlightPricingParams) => {
        return axiosInstance.get("flights/price", { params });
    },
    bookFlight: (params: FlightOrderRequest) => {
        return axiosInstance.post("flights/flight-order", params);
    },
    bookTboFlight: (params: TBOFlightBookRequest) => {
        return axiosInstance.post("tbo/flights/book", params);
    },
    bookingPayment: (params: PaymentInitiateRequest) => {
        return axiosInstance.post("payment/initiate", params);
    },
    paymentStatusPoll: (txnid: string | null) => {
        return axiosInstance.get(`payment/status?txnid=${txnid}`);
    },
    bookingAfterPayment: (txnid: string | null) => {
        return axiosInstance.get(`payment/bookings/${txnid}`);
    },
    fetchTboFlightBooking: (params: TboFetchFlightBookingRequest) => {
        return axiosInstance.post("tbo/flights/bookings/fetch", params);
    },
    fetchFlightOrder: (orderId: string) => {
        return axiosInstance.get(`flights/flight-order/${orderId}`)
    },
    createBooking: (bookingData: any) => {
        return axiosInstance.post("flights/flight-order", bookingData);
    },
    getBooking: (orderId: string) => {
        return axiosInstance.get(`flights/flight-order/${orderId}`);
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
    book: (bookingData: any) => {
        return axiosInstance.post("hotels/book", bookingData);
    }
}