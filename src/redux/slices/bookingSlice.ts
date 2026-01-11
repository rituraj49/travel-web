import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BookingState, Passenger, Contact, FlightOrderParams, PaymentInitiateRequest } from "../../types/flightTypes";
import { flights } from "../../config/api/endpoints";

const initialState: BookingState = {
    selectedFlight: null,
    passengers: [
        { title: "Mr.", firstName: "", lastName: "", dob: "", gender: "", passport: "", nationality: "", expiryDate: "" }
    ],
    contact: { email: "", phone: "", countryCode: "1" },
    passengersCount: 1,
    flightBooking: null,
    loading: false,
    error: null,
    paymentData: null
};

export const initiatePayment = createAsyncThunk(
    "flights/payment",
    async (params: PaymentInitiateRequest, { rejectWithValue }) => {
        try {
            const response = await flights.bookingPayment(params);
            console.log("payment response: ", response);
            return response.data;
        } catch (err: any) {
            console.error(err)
            return rejectWithValue(err.response?.data || "Payment request failed");
        }
    }
);

export const bookFlight = createAsyncThunk(
    "flights/booking",
    async (params: FlightOrderParams, { rejectWithValue }) => {
        try {
            const response = await flights.bookFlight(params);
            //   console.log("booking response: ", response);
            return response.data;
        } catch (err: any) {
            return rejectWithValue(err.response?.data || "Failed to search flights");
        }
    }
);

const bookingSlice = createSlice({
    name: "booking",
    initialState,
    reducers: {
        setSelectedFlight(state, action: PayloadAction<any>) {
            state.selectedFlight = action.payload;
            const newPassengers = Array.from({ length: action.payload.totalTravelers }, (_, index) =>
                state.passengers[index] || { title: "Mr.", firstName: "", lastName: "", dob: "", gender: "", passport: "" }
            );
            state.passengers = newPassengers;
            state.passengersCount = action.payload.totalTravelers;
        },
        setPassengersCount(state, action: PayloadAction<number>) {
            state.passengersCount = action.payload;
            // Initialize passengers array based on count
            // const newPassengers = Array.from({ length: action.payload }, (_, index) => 
            //     state.passengers[index] || { title: "Mr.", firstName: "", lastName: "", dob: "", gender: "", passport: "" }
            // );
            // state.passengers = action.payload;
        },
        updatePassenger(state, action: PayloadAction<{ index: number; passenger: Partial<Passenger> }>) {
            const { index, passenger } = action.payload;
            if (state.passengers[index]) {
                state.passengers[index] = { ...state.passengers[index], ...passenger };
            }
        },
        addPassenger(state) {
            state.passengers.push({ title: "Mr.", firstName: "", lastName: "", dob: "", gender: "", passport: "" });
        },
        removePassenger(state, action: PayloadAction<number>) {
            state.passengers.splice(action.payload, 1);
        },
        updateContact(state, action: PayloadAction<Partial<Contact>>) {
            state.contact = { ...state.contact, ...action.payload };
        },
        setFlightBooking(state, action: PayloadAction<any>) {
            state.flightBooking = action.payload;
        },
        resetBooking(state) {
            state.selectedFlight = null;
            state.passengers = [{ title: "Mr.", firstName: "", lastName: "", dob: "", gender: "", passport: "" }];
            state.contact = { email: "", phone: "", countryCode: "1" };
            state.passengersCount = 1;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(bookFlight.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(bookFlight.fulfilled, (state, action: PayloadAction<any>) => {
                state.loading = false;
                state.flightBooking = action.payload;
                state.error = null;
            })
            .addCase(bookFlight.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string || "Failed to book flight";
            })
            .addCase(initiatePayment.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(initiatePayment.fulfilled, (state, action: PayloadAction<any>) => {
                state.loading = false;
                state.paymentData = action.payload;
                state.error = null;
            })
            .addCase(initiatePayment.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) || "Failed to initiate payment";
            });
    }
});

export const {
    setSelectedFlight,
    // setPassengersCount,
    updatePassenger,
    addPassenger,
    removePassenger,
    updateContact,
    setFlightBooking,
    resetBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;
