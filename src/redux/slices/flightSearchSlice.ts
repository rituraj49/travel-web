import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { flights, locations } from "../../config/api/endpoints";
import type { FlightSearchApiParams } from "../../types/flightTypes";

interface FlightSearchParams {
    from: string;
    to: string;
    flightClass: string;
    departureDate: string | null;
    returnDate: string | null;
    adults: number;
    children: number;
    infants: number;
    maxPrice: number;
}

interface FlightSearchState {
    params: FlightSearchParams;
    minAdults: number;
    maxAdults: number;
    minChildren: number;
    maxChildren: number;
    minInfants: number;
    maxInfants: number;
    flightClasses: string[];
    fromInput: string;
    fromSuggestions: any[];
    fromLoading: boolean;
    toInput: string;
    toSuggestions: any[];
    toLoading: boolean;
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
        maxPrice: 0
    },
    minAdults: 1,
    maxAdults: 6,
    minChildren: 0,
    maxChildren: 6,
    minInfants: 0,
    maxInfants: 4,
    flightClasses: ["ECONOMY", "PREMIUM_ECONOMY", "BUSINESS", "FIRST"],
    fromInput: "",
    fromSuggestions: [],
    fromLoading: false,
    toInput: "",
    toSuggestions: [],
    toLoading: false,
    searchResults: [],
    loading: false,
    error: null,
}

export const fetchLocationSuggestions = createAsyncThunk(
    "flights/locations",
    async(
        {keyword, type}: {keyword: string, type: "from" | "to"},
        { dispatch }
    ) => {
        const actionMap = {
            from: {
                setSuggestions: setFromSuggestions,
                setLoading: setFromLoading
            },
            to: {
                setSuggestions: setToSuggestions,
                setLoading: setToLoading
            }
        }

        const { setLoading, setSuggestions } = actionMap[type];

        if (!keyword || keyword.length < 2) {
            dispatch(setSuggestions([]));
            return;
        }

        try {
            dispatch(setLoading(true));
            const response = await locations.search({keyword});
            
            const suggestions = response.data.flatMap((entry: any) => {
                return entry.groupData && entry.groupData.length > 0 
                ? [entry, ...entry.groupData] 
                : [entry];
            });
            
            dispatch(setSuggestions(suggestions));
        } catch (error) {
            console.error("Error fetching suggestions:", error);
            dispatch(setSuggestions([]));
        } finally {
            dispatch(setLoading(false));
        }
    }
)

export const searchFlights = createAsyncThunk(
  "flights/search",
  async (params: FlightSearchApiParams, { rejectWithValue }) => {
    try {
      const response = await flights.search(params);
      localStorage.setItem("flights", JSON.stringify(response.data))
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Failed to search flights");
    }
  }
);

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
            state.params.departureDate = action.payload ? action.payload.toISOString() : null;
        },
        setReturnDate(state, action: PayloadAction<Date | null>) {
            state.params.returnDate = action.payload ? action.payload.toISOString() : null;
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
        setMaxPrice(state, action: PayloadAction<number>) {
            state.params.maxPrice = action.payload;
        },
        updateParams(state, action: PayloadAction<Partial<FlightSearchParams>>) {
            state.params = { ...state.params, ...action.payload };
        },
        setFromInput(state, action: PayloadAction<string>) {
            state.fromInput = action.payload;
        },
        setFromSuggestions(state, action: PayloadAction<any[]>) {
            state.fromSuggestions = action.payload;
        },
        setFromLoading(state, action: PayloadAction<boolean>) {
            state.fromLoading = action.payload;
        },
        setToInput(state, action: PayloadAction<string>) {
            state.toInput = action.payload;
        },
        setToSuggestions(state, action: PayloadAction<any[]>) {
            state.toSuggestions = action.payload;
        },
        setToLoading(state, action: PayloadAction<boolean>) {
            state.toLoading = action.payload;
        },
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
        builder
        .addCase(searchFlights.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(searchFlights.fulfilled, (state, action) => {
            state.loading = false;
            state.searchResults = action.payload;
        })
        .addCase(searchFlights.rejected, (state, action) => {
            state.loading = false;
            state.error = (action.payload as string) || "failed to search flights";
        })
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
    setMaxPrice,
    updateParams,
    setFromInput,
    setFromSuggestions,
    setFromLoading,
    setToInput,
    setToSuggestions,
    setToLoading,
    setSearchResults,
    setLoading,
    setError,
    resetSearch,
} = flightSearchSlice.actions;

export default flightSearchSlice.reducer;
