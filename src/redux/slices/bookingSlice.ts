import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BookingState, Passenger, Contact, TBOFareQuoteRequest, TBOFlightBookRequest, TboFetchFlightBookingRequest, TBOFareRulesRequest, PaymentInitiateRequest } from "../../types/flightTypes";
import { flights } from "../../config/api/endpoints";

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
  fareRules: null,
  loading: false,
  error: null,
  paymentData: {}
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

export const fetchFareRules = createAsyncThunk(
  "flights/fareRules",
  async (params: TBOFareRulesRequest, { rejectWithValue }) => {
    try {
      const response = await flights.fareRules(params);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Failed to fetch fare rules");
    }
  }
);

export const bookFlight = createAsyncThunk(
  "flights/booking",
  async (params: TBOFlightBookRequest, { rejectWithValue }) => {
    try {
      const response = await flights.bookTboFlight(params);
      // console.log("booking response: ", response);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Failed to book flight");
    }
  }
);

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
      console.log("set sel flight payload: ", action.payload)
      state.passengers = [];

      if (action.payload.adults > 0) {
        Array.from({ length: action.payload.adults }, (_, index) => {
          state.passengers.push(createPassenger("ADULT"));
        });
      }
      if (action.payload.children > 0) {
        Array.from({ length: action.payload.children }, (_, index) => {
          state.passengers.push(createPassenger("CHILD"));
        });
      }
      if (action.payload.infants > 0) {
        Array.from({ length: action.payload.infants }, (_, index) => {
          state.passengers.push(createPassenger("INFANT"));
        });
      }
      console.log('state passengers afrter setting: ', state.passengers)
      state.passengersCount = action.payload.totalTravelers;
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
    },
    updatePassenger(state, action: PayloadAction<{ index: number; passenger: Partial<Passenger> }>) {
      const { index, passenger } = action.payload;
      if (state.passengers[index]) {
        state.passengers[index] = { ...state.passengers[index], ...passenger };
      }
    },
    addPassenger(state, action: PayloadAction<{ travelerType: string }>) {
      // const travelerType = action.payload.travelerType;
      // const newPass = createPassenger(travelerType);
      // state.passengers.push(newPass);
      state.passengersCount += 1;
    },
    removePassenger(state, action: PayloadAction<{ travelerType: string }>) {
      // const travelerType = action.payload.travelerType;
      // const index = state.passengers.findIndex(p => p.travelerType === travelerType);

      // if(index !== 1) {
      //   state.passengers.splice(index, 1);
      // }
      // state.passengers.splice(action.payload, 1);
      state.passengersCount -= 1;

    },
    setFlightBooking(state, action: PayloadAction<any>) {
      console.log("setting flight booking data manually: ", action.payload)
      state.flightBooking = action.payload;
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
      state.fareRules = null;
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
      .addCase(fetchFareRules.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFareRules.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.fareRules = action.payload;
        state.error = null;
      })
      .addCase(fetchFareRules.rejected, (state, action) => {
        state.loading = false;
        // Do not override an existing error from fare quote/booking if fare rules fail
        if (!state.error) {
          state.error = (action.payload as string) || "Failed to fetch fare rules";
        }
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
  },
});

export const {
  setSelectedFlight,
  updatePassenger,
  addPassenger,
  removePassenger,
  setFlightBooking,
  updateContact,
  resetBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;