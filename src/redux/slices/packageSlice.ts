import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BookingResponse, FlightSearchApiParams, TravelerDetails } from "../../types/flightTypes";
import type { HotelSearchApiParams } from "../../types/hotelTypes";
import type { TravelPackage } from "../../types/chatbotTypes";

const createTravelerTemplate = (): TravelerDetails => ({
  id: "",
  dateOfBirth: "",
  gender: "",
  firstName: "",
  lastName: "",
  email: "",
  phones: [],
  documents: [],
});

const ensureTravelerCount = (current: TravelerDetails[], count: number): TravelerDetails[] => {
  const target = Math.max(1, count);
  const next = current.slice(0, target);
  while (next.length < target) {
    next.push(createTravelerTemplate());
  }
  return next;
};

interface PackageState {
  selectedFlight: TravelPackage["selected_flight"];
  selectedHotel: TravelPackage["selected_hotel"];
  selectedActivities: TravelPackage["selected_activities"];
  flightSearchParams: FlightSearchApiParams | null;
  hotelSearchParams: HotelSearchApiParams | null;
  unifiedTravelers: TravelerDetails[];
  flightBooking: BookingResponse | null;
  hotelBooking: any | null;
}

const initialState: PackageState = {
  selectedFlight: null,
  selectedHotel: null,
  selectedActivities: [],
  flightSearchParams: null,
  hotelSearchParams: null,
  unifiedTravelers: [createTravelerTemplate()],
  flightBooking: null,
  hotelBooking: null,
};

const packageSlice = createSlice({
  name: "package",
  initialState,
  reducers: {
    setPackageData(state, action: PayloadAction<TravelPackage>) {
      const payload = action.payload;

      state.selectedFlight = payload.selected_flight;
      state.selectedHotel = payload.selected_hotel;
      state.selectedActivities = payload.selected_activities ?? [];
      state.flightSearchParams = payload.params?.flights ?? null;
      state.hotelSearchParams = payload.params?.hotels ?? null;

      const adults = Number(payload.params?.flights?.adults ?? 1);
      const children = Number(payload.params?.flights?.children ?? 0);
      const travelerCount = Math.max(1, adults + children);
      state.unifiedTravelers = ensureTravelerCount(state.unifiedTravelers, travelerCount);
    },
    setUnifiedTravelers(state, action: PayloadAction<TravelerDetails[]>) {
      state.unifiedTravelers = action.payload;
    },
    updateUnifiedTraveler(state, action: PayloadAction<{ index: number; traveler: Partial<TravelerDetails> }>) {
      const { index, traveler } = action.payload;
      if (!state.unifiedTravelers[index]) return;
      state.unifiedTravelers[index] = { ...state.unifiedTravelers[index], ...traveler };
    },
    setFlightBooking(state, action: PayloadAction<BookingResponse | any>) {
      state.flightBooking = action.payload;
    },
    setHotelBooking(state, action: PayloadAction<any>) {
      state.hotelBooking = action.payload;
    },
    resetPackage(state) {
      state.selectedFlight = null;
      state.selectedHotel = null;
      state.selectedActivities = [];
      state.flightSearchParams = null;
      state.hotelSearchParams = null;
      state.unifiedTravelers = [createTravelerTemplate()];
      state.flightBooking = null;
      state.hotelBooking = null;
    },
  },
});

export const {
  setPackageData,
  resetPackage,
  setUnifiedTravelers,
  updateUnifiedTraveler,
  setFlightBooking,
  setHotelBooking,
} = packageSlice.actions;
export default packageSlice.reducer;
