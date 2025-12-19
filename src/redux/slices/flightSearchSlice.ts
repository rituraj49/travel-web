import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { flights, locations } from "../../config/api/endpoints";
import type { FlightSearchApiParams, TBOSearchResponse, TBOFlight, MulticitySearchApiParams } from "../../types/flightTypes";

interface FlightSearchParams {
    from: string;
    to: string;
    flightClass: string;
    departureDate: Date | null;
    returnDate: Date | null;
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
    onwardFlights: TBOFlight[];
    returnFlights: TBOFlight[];
    selectedOutboundFlight: TBOFlight | null;
    selectedReturnFlight: TBOFlight | null;
    currentStep: 'outbound' | 'return' | 'summary';
    traceId: string | null;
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
    minChildren: 0,
    maxAdults: 6,
    maxChildren: 6,
    minInfants: 0,
    maxInfants: 4,
    flightClasses: ["ALL", "ECONOMY", "PREMIUM_ECONOMY", "BUSINESS", "FIRST"],
    fromInput: "",
    fromSuggestions: [],
    fromLoading: false,
    toInput: "",
    toSuggestions: [],
    toLoading: false,
    onwardFlights: [],
    returnFlights: [],
    selectedOutboundFlight: null,
    selectedReturnFlight: null,
    currentStep: 'outbound',
    traceId: null,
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
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Failed to search flights");
    }
  }
);

export const searchMulticityFlights = createAsyncThunk(
    "flights/multicitySearch",
    async (params: MulticitySearchApiParams, { rejectWithValue}) => {
        try {
            const response = await flights.multicitySearch(params);
            return response.data;
        } catch (err: any) {
            return rejectWithValue(err.response?.data || "Failed to search multicity flights");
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
            state.params.departureDate = action.payload ? action.payload : null;
        },
        setReturnDate(state, action: PayloadAction<Date | null>) {
            state.params.returnDate = action.payload ? action.payload : null;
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
        setOnwardFlights(state, action: PayloadAction<any[]>) {
            state.onwardFlights = action.payload;
        },
        setReturnFlights(state, action: PayloadAction<TBOFlight[]>) {
            state.returnFlights = action.payload;
        },
        setSelectedOutboundFlight(state, action: PayloadAction<TBOFlight | null>) {
            state.selectedOutboundFlight = action.payload;
        },
        setSelectedReturnFlight(state, action: PayloadAction<TBOFlight | null>) {
            state.selectedReturnFlight = action.payload;
        },
        setCurrentStep(state, action: PayloadAction<'outbound' | 'return' | 'summary'>) {
            state.currentStep = action.payload;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload;
        },
        resetSearch(state) {
            console.log("Resetting flight search state");
            state.params = initialState.params;
            state.fromInput = "";
            state.fromSuggestions = [];
            state.fromLoading = false;
            state.toInput = "";
            state.toSuggestions = [];
            state.toLoading = false;
            state.onwardFlights = [];
            state.returnFlights = [];
            state.selectedOutboundFlight = null;
            state.selectedReturnFlight = null;
            state.currentStep = 'outbound';
            state.traceId = null;
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(searchFlights.pending, (state) => {
            state.loading = true;
            state.error = null;
            // Reset flight selection and step when starting a new search
            state.selectedOutboundFlight = null;
            state.selectedReturnFlight = null;
            state.currentStep = 'outbound';
        })
        .addCase(searchFlights.fulfilled, (state, action) => {
            const response: TBOSearchResponse = action.payload;
            localStorage.setItem("flights", JSON.stringify(response));
            state.loading = false;
            state.traceId = response.traceId;
            // Ensure currentStep is set to 'outbound' when search completes
            state.currentStep = 'outbound';
            
            // Check if response is domestic (has inboundFlights array) or international (all in outboundFlights)
            const flightsAvailable = response.flightsAvailable;
            
            // Type guard to check if it's domestic response
            if ('inboundFlights' in flightsAvailable && Array.isArray(flightsAvailable.inboundFlights)) {
                // Domestic flights: separate arrays for outbound and inbound
                state.onwardFlights = flightsAvailable.outboundFlights || [];
                state.returnFlights = flightsAvailable.inboundFlights || [];
            } else {
                // International flights: all flights in outboundFlights, differentiated by tripType
                const allFlights = flightsAvailable.outboundFlights;
                
                state.onwardFlights = allFlights;
                // Split each flight into separate outbound and return flights based on tripType
                // const outboundFlights: TBOFlight[] = [];
                // const returnFlights: TBOFlight[] = [];
                
                // allFlights.forEach((flight) => {
                //     // Split legs by tripType
                //     const outboundLegs = flight.flightLegs.filter(leg => leg.tripType === 'OUTBOUND');
                //     const returnLegs = flight.flightLegs.filter(leg => leg.tripType === 'RETURN');
                    
                //     // Create separate flight object for outbound if it has OUTBOUND legs
                //     if (outboundLegs.length > 0) {
                //         outboundFlights.push({
                //             ...flight,
                //             flightLegs: outboundLegs
                //         });
                //     }
                    
                //     // Create separate flight object for return if it has RETURN legs
                //     if (returnLegs.length > 0) {
                //         returnFlights.push({
                //             ...flight,
                //             flightLegs: returnLegs
                //         });
                //     }
                // });
                
                // state.onwardFlights = outboundFlights;
                // state.returnFlights = returnFlights;
            }
        })
        .addCase(searchFlights.rejected, (state, action) => {
            state.loading = false;
            state.error = (action.payload as string) || "failed to search flights";
        })
        .addCase(searchMulticityFlights.pending, (state) => {
            state.loading = true;
            state.error = null;
            // Reset flight selection and step when starting a new search
            state.selectedOutboundFlight = null;
            state.selectedReturnFlight = null;
            state.currentStep = 'outbound';
        })
        .addCase(searchMulticityFlights.fulfilled, (state, action) => {
            const response: TBOSearchResponse = action.payload;
            localStorage.setItem("flights", JSON.stringify(response));
            state.loading = false;
            state.traceId = response.traceId;
            // Ensure currentStep is set to 'outbound' when search completes
            state.currentStep = 'outbound';
            
            // Check if response is domestic (has inboundFlights array) or international (all in outboundFlights)
            const flightsAvailable = response.flightsAvailable;
            
            // // Type guard to check if it's domestic response
            // if ('inboundFlights' in flightsAvailable && Array.isArray(flightsAvailable.inboundFlights)) {
            //     // Domestic flights: separate arrays for outbound and inbound
            //     state.onwardFlights = flightsAvailable.outboundFlights || [];
            //     state.returnFlights = flightsAvailable.inboundFlights || [];
            // } else {
                // International flights: all flights in outboundFlights, differentiated by tripType
                const allFlights = flightsAvailable.outboundFlights;
                
                state.onwardFlights = allFlights;
                // Split each flight into separate outbound and return flights based on tripType
                // const outboundFlights: TBOFlight[] = [];
                // const returnFlights: TBOFlight[] = [];
                
                // allFlights.forEach((flight) => {
                //     // Split legs by tripType
                //     const outboundLegs = flight.flightLegs.filter(leg => leg.tripType === 'OUTBOUND');
                //     const returnLegs = flight.flightLegs.filter(leg => leg.tripType === 'RETURN');
                    
                //     // Create separate flight object for outbound if it has OUTBOUND legs
                //     if (outboundLegs.length > 0) {
                //         outboundFlights.push({
                //             ...flight,
                //             flightLegs: outboundLegs
                //         });
                //     }
                    
                //     // Create separate flight object for return if it has RETURN legs
                //     if (returnLegs.length > 0) {
                //         returnFlights.push({
                //             ...flight,
                //             flightLegs: returnLegs
                //         });
                //     }
                // });
                
                // state.onwardFlights = outboundFlights;
                // state.returnFlights = returnFlights;
            // }
        })
        .addCase(searchMulticityFlights.rejected, (state, action) => {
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
    setOnwardFlights,
    setReturnFlights,
    setSelectedOutboundFlight,
    setSelectedReturnFlight,
    setCurrentStep,
    setLoading,
    setError,
    resetSearch,
} = flightSearchSlice.actions;

export default flightSearchSlice.reducer;
