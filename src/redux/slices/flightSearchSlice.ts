import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface FlightSearchParams {
    from: string;
    to: string;
    flightClass: string;
    departureDate: string | null;
    returnDate: string | null;
    adults: number;
    children: number;
    infants: number;
}

interface FlightSearchState {
    params: FlightSearchParams;
    flightClasses: string[];
    // fromInput: string;
    // fromSuggestions: string[];
    // fromLoading: boolean;
    // toInput: string;
    // toSuggestions: string[];
    // toLoading: boolean;
}

const initialState: FlightSearchState = {
    params: {
        from: "",
        to: "",
        flightClass: "",
        departureDate: null,
        returnDate: null,
        adults: 1,
        children: 0,
        infants: 0,
    },
    flightClasses: ["Economy", "Premium_Economy", "Business", "First"],
    // fromInput: "",
    // fromSuggestions: [],
    // fromLoading: false,
    // toInput: "",
    // toSuggestions: [],
    // toLoading: false,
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
        setDepartureDate(state, action: PayloadAction<string | null>) {
            state.params.departureDate = action.payload;
        },
        setReturnDate(state, action: PayloadAction<string | null>) {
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
        resetSearch(state) {
            state.params = initialState.params;
            // state.fromInput = "";
            // state.fromSuggestions = [];
            // state.fromLoading = false;
            // state.toInput = "";
            // state.toSuggestions = [];
            // state.toLoading = false;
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
//   setFromInput,
//   setFromSuggestions,
//   setFromLoading,
//   setToInput,
//   setToSuggestions,
//   setToLoading,
  resetSearch,
} = flightSearchSlice.actions;

export default flightSearchSlice.reducer;
