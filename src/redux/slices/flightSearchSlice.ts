import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface FlightSearchParams {
    from: string;
    to: string;
    flightClass: string;
    departureDate: Date | null;
    returnDate: Date | null;
    adults: number;
    children: number;
    infants: number;
}

interface FlightSearchState {
    params: FlightSearchParams;
    flightClasses: string[];
    searchResults: any[];
    loading: boolean;
    error: string | null;
}

const initialState: FlightSearchState = {
    params: {
        from: "",
        to: "",
        flightClass: "ECONOMY",
        departureDate: null,
        returnDate: null,
        adults: 1,
        children: 0,
        infants: 0,
    },
    flightClasses: ["ECONOMY", "PREMIUM_ECONOMY", "BUSINESS", "FIRST"],
    searchResults: [],
    loading: false,
    error: null,
}

const flightSearchSlice = createSlice({
    name: "flightSearch",
    initialState,
    reducers: {
        setFrom(state, action: PayloadAction<string>) {
            state.params.from = action.payload;
        },
        setTo(state, action: PayloadAction<string>) {
            state.params.to = action.payload;
        },
        setFlightClass(state, action: PayloadAction<string>) {
            state.params.flightClass = action.payload;
        },
        setDepartureDate(state, action: PayloadAction<Date | null>) {
            state.params.departureDate = action.payload;
        },
        setReturnDate(state, action: PayloadAction<Date | null>) {
            state.params.returnDate = action.payload;
        },
        setAdults(state, action: PayloadAction<number>) {
            state.params.adults = action.payload;
        },
        setChildren(state, action: PayloadAction<number>) {
            state.params.children = action.payload;
        },
        setInfants(state, action: PayloadAction<number>) {
            state.params.infants = action.payload;
        },
        updateParams(state, action: PayloadAction<Partial<FlightSearchParams>>) {
            state.params = { ...state.params, ...action.payload };
        },
        // setFromInput(state, action: PayloadAction<string>) {
        //     state.fromInput = action.payload;
        // },
        // setFromSuggestions(state, action: PayloadAction<string[]>) {
        //     state.fromSuggestions = action.payload;
        // },
        // setFromLoading(state, action: PayloadAction<boolean>) {
        //     state.fromLoading = action.payload;
        // },
        // setToInput(state, action: PayloadAction<string>) {
        //     state.toInput = action.payload;
        // },
        // setToSuggestions(state, action: PayloadAction<string[]>) {
        //     state.toSuggestions = action.payload;
        // },
        // setToLoading(state, action: PayloadAction<boolean>) {
        //     state.toLoading = action.payload;
        // },
        setSearchResults(state, action: PayloadAction<any[]>) {
            state.searchResults = action.payload;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload;
        },
        resetSearch(state) {
            state.params = initialState.params;
            state.searchResults = [];
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {

    }
});

export const {
  setFrom,
  setTo,
  setFlightClass,
  setDepartureDate,
  setReturnDate,
  setAdults,
  setChildren,
  setInfants,
  updateParams,
  setSearchResults,
  setLoading,
  setError,
  resetSearch,
} = flightSearchSlice.actions;

export default flightSearchSlice.reducer;
