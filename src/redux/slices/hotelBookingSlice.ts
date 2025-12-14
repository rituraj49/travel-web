import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { hotels } from "../../config/api/endpoints";
import type { HotelBookingRequest } from "../../types/hotelBookingTypes";

interface HotelBookingState {
    selectedHotel: any | null;
    bookingData: any;
    loading: boolean;
    error: string | null;
}

const initialState: HotelBookingState = {
    selectedHotel: null,
    bookingData: null,
    loading: false,
    error: null,
}


export const bookHotel = createAsyncThunk(
    "hotels/booking",
    async (params: HotelBookingRequest, { rejectWithValue }) => {
        try {
            const response = await hotels.book(params);
            return response.data;
        } catch (err: any) {
            return rejectWithValue(err.response?.data || "Failed to search hotels");
        }
    }
);

const hotelBookingSlice = createSlice({
    name: "hotelBooking",
    initialState,
    reducers: {
        setSelectedHotel(state, action: PayloadAction<any>) {
            state.selectedHotel = action.payload;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload;
        },
        resetHotelBooking(state) {
            state.bookingData = null;
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(bookHotel.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(bookHotel.fulfilled, (state, action) => {
                state.loading = false;
                state.bookingData = action.payload; // Assuming payload is Hotel[] or { data: Hotel[] }
            })
            .addCase(bookHotel.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) || "failed to search hotels";
            });
    }
});

export const {
    setSelectedHotel,
    setLoading,
    setError,
    resetHotelBooking
} = hotelBookingSlice.actions;

export default hotelBookingSlice.reducer;
