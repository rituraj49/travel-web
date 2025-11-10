import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BookingState, Passenger, Contact, FlightOrderRequest, TBOFareQuoteRequest, TBOFlightBookRequest, TboFetchFlightBookingRequest } from "../../types/flightTypes";
import { flights } from "../../config/api/endpoints";
import type { RootState } from "../store/store";

const initialState: BookingState = {
  selectedFlight: null,
  passengers: [
    {
      title: "Mr",
      firstName: "",
      lastName: "",
      dob: "",
      gender: "",
      travelerType: "ADULT",
      passport: "",
      nationality: "",
      expiryDate: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      country: "",
      countryCode: "",
    },
  ],
  contact: {
    email: "",
    phone: "",
    countryCode: "+1",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  },
  passengersCount: 1,
  flightBooking: null,
  fareQuote: null,
  loading: false,
  error: null,
};

export const fetchFareQuote = createAsyncThunk(
  "flights/fareQuote",
  async (params: TBOFareQuoteRequest, { rejectWithValue }) => {
    try {
      const response = await flights.fareQuote(params);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Failed to fetch fare quote");
    }
  }
);

export const bookFlight = createAsyncThunk(
  "flights/booking",
  async (params: TBOFlightBookRequest, { rejectWithValue }) => {
    try {
      const response = await flights.bookTboFlight(params);
      console.log("booking response: ", response);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Failed to book flight");
    }
  }
);

// export const fetchFlightBooking = createAsyncThunk(
//   "flights/fetch-booking",
//   async (params: TboFetchFlightBookingRequest, { rejectWithValue }) => {
//     try {
//       const response = await flights.fetchTboFlightBooking(params);
//       console.log("booking response: ", response);
//       return response.data;
//     } catch (err: any) {
//       return rejectWithValue(err.response?.data || "Failed to book flight");
//     }
//   }
// );

// export const initializeSelectedFlight = createAsyncThunk<
//   void,
//   any,
//   { state: RootState }
// >("booking/initializeBooking", async (flight, { dispatch, }))

const createPassenger = (travelerType: string) => {
  return {
          title: "Mr",
          firstName: "",
          lastName: "",
          dob: "",
          gender: "",
          travelerType,
          passport: "",
          nationality: "",
          expiryDate: "",
          addressLine1: "",
          addressLine2: "",
          city: "",
          country: "",
          countryCode: "",
      };
}
const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setSelectedFlight(state, action: PayloadAction<any>) {
      state.selectedFlight = action.payload;
      // const newPassengers = Array.from({ length: action.payload.totalTravelers }, (_, index) =>
      //   state.passengers[index] || {
      //     title: "Mr",
      //     firstName: "",
      //     lastName: "",
      //     dob: "",
      //     gender: "",
      //     travelerType: "",
      //     passport: "",
      //     nationality: "",
      //     expiryDate: "",
      //     addressLine1: "",
      //     addressLine2: "",
      //     city: "",
      //     country: "",
      //     countryCode: "",
      //   }
      // );
      // state.passengers = newPassengers;
      // state.passengersCount = action.payload.totalTravelers;
    },
    updatePassenger(state, action: PayloadAction<{ index: number; passenger: Partial<Passenger> }>) {
      const { index, passenger } = action.payload;
      if (state.passengers[index]) {
        state.passengers[index] = { ...state.passengers[index], ...passenger };
      }
    },
    addPassenger(state, action: PayloadAction<{travelerType: string}>) {
      const travelerType = action.payload.travelerType;
      const newPass = createPassenger(travelerType);
      state.passengers.push(newPass);
      state.passengersCount += 1;
    },
    removePassenger(state, action: PayloadAction<{travelerType: string}>) {
      const travelerType = action.payload.travelerType;
      const index = state.passengers.findIndex(p => p.travelerType === travelerType);

      if(index !== 1) {
        state.passengers.splice(index, 1);
      }
      // state.passengers.splice(action.payload, 1);
      state.passengersCount -= 1;

    },
    updateContact(state, action: PayloadAction<Partial<Contact>>) {
      state.contact = { ...state.contact, ...action.payload };
    },
    resetBooking(state) {
      state.selectedFlight = null;
      state.passengers = [
        {
          title: "Mr",
          firstName: "",
          lastName: "",
          dob: "",
          gender: "",
          travelerType: "",
          passport: "",
          nationality: "",
          expiryDate: "",
          addressLine1: "",
          addressLine2: "",
          city: "",
          country: "",
          countryCode: "",
        },
      ];
      state.contact = {
        email: "",
        phone: "",
        countryCode: "+1",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        postalCode: "",
        country: "",
      };
      state.passengersCount = 1;
      state.flightBooking = null;
      state.fareQuote = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFareQuote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFareQuote.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.fareQuote = action.payload;
        state.error = null;
      })
      .addCase(fetchFareQuote.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch fare quote";
      })
      .addCase(bookFlight.pending, (state) => {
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
        state.error = (action.payload as string) || "Failed to book flight";
      });
  },
});

export const {
  setSelectedFlight,
  updatePassenger,
  addPassenger,
  removePassenger,
  updateContact,
  resetBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;