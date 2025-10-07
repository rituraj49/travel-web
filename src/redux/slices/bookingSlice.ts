import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BookingState, Passenger, Contact } from "../../types/flightTypes";

const initialState: BookingState = {
    selectedFlight: null,
    passengers: [
        { title: "Mr.", firstName: "", lastName: "", dob: "", gender: "", passport: "" }
    ],
    contact: { email: "", phone: "", countryCode: "+1" },
    passengersCount: 1,
};

const bookingSlice = createSlice({
    name: "booking",
    initialState,
    reducers: {
        setSelectedFlight(state, action: PayloadAction<any>) {
            state.selectedFlight = action.payload;
        },
        setPassengersCount(state, action: PayloadAction<number>) {
            state.passengersCount = action.payload;
            // Initialize passengers array based on count
            const newPassengers = Array.from({ length: action.payload }, (_, index) => 
                state.passengers[index] || { title: "Mr.", firstName: "", lastName: "", dob: "", gender: "", passport: "" }
            );
            state.passengers = newPassengers;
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
        resetBooking(state) {
            state.selectedFlight = null;
            state.passengers = [{ title: "Mr.", firstName: "", lastName: "", dob: "", gender: "", passport: "" }];
            state.contact = { email: "", phone: "", countryCode: "+1" };
            state.passengersCount = 1;
        },
    },
});

export const {
    setSelectedFlight,
    setPassengersCount,
    updatePassenger,
    addPassenger,
    removePassenger,
    updateContact,
    resetBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;
