import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { hotels, locations } from "../../config/api/endpoints";
import type { HotelSearchApiParams, Hotel } from "../../types/hotelTypes";

interface HotelSearchState {
    params: HotelSearchApiParams;
    cityInput: string;
    citySuggestions: any[];
    cityLoading: boolean;
    // hotels: Hotel[];
    hotels: any[];
    loading: boolean;
    error: string | null;
}

const initialState: HotelSearchState = {
    params: {
        cityCode: "",
        radius: 5,
        radiusUnit: "KM",
        amenities: [],
        guests: 1,
        checkInDate: "",
        checkOutDate: "",
        residenceCountry: "",
        roomsQuantity: 1,
        priceRange: "",
        currency: "",
        bestRateOnly: true,
        lang: "en"
    },
    cityInput: "",
    citySuggestions: [],
    cityLoading: false,
    hotels: [],
    loading: false,
    error: null,
}

export const fetchHotelLocationSuggestions = createAsyncThunk(
    "hotels/locations",
    async (keyword: string, { dispatch }) => {
        if (!keyword || keyword.length < 2) {
            dispatch(setCitySuggestions([]));
            return;
        }

        try {
            dispatch(setCityLoading(true));
            const response = await locations.search({ keyword });

            const suggestions = response.data.flatMap((entry: any) => {
                return entry.groupData && entry.groupData.length > 0
                    ? [entry, ...entry.groupData]
                    : [entry];
            });

            dispatch(setCitySuggestions(suggestions));
        } catch (error) {
            console.error("Error fetching suggestions:", error);
            dispatch(setCitySuggestions([]));
        } finally {
            dispatch(setCityLoading(false));
        }
    }
)

export const searchHotels = createAsyncThunk(
    "hotels/search",
    async (params: HotelSearchApiParams, { rejectWithValue }) => {
        try {
            const response = await hotels.search(params);
            return response.data;
        } catch (err: any) {
            console.error("error in hotel search thunk: ", err);
            return rejectWithValue(err.response?.data || "Failed to search hotels");
        }
    }
);

const hotelSearchSlice = createSlice({
    name: "hotelSearch",
    initialState,
    reducers: {
        setCityCode(state, action: PayloadAction<string>) {
            state.params.cityCode = action.payload;
        },
        setRadius(state, action: PayloadAction<number>) {
            state.params.radius = action.payload;
        },
        setRadiusUnit(state, action: PayloadAction<'KM' | 'MILE'>) {
            state.params.radiusUnit = action.payload;
        },
        setAmenities(state, action: PayloadAction<string[]>) {
            state.params.amenities = action.payload;
        },
        setGuests(state, action: PayloadAction<number>) {
            state.params.guests = action.payload;
        },
        setCheckInDate(state, action: PayloadAction<string | null>) {
            state.params.checkInDate = action.payload;
        },
        setCheckOutDate(state, action: PayloadAction<string | null>) {
            state.params.checkOutDate = action.payload;
        },
        setResidenceCountry(state, action: PayloadAction<string>) {
            state.params.residenceCountry = action.payload;
        },
        setRoomsQuantity(state, action: PayloadAction<number>) {
            state.params.roomsQuantity = action.payload;
        },
        setPriceRange(state, action: PayloadAction<string>) {
            state.params.priceRange = action.payload;
        },
        setCurrency(state, action: PayloadAction<string>) {
            state.params.currency = action.payload;
        },
        setBestRateOnly(state, action: PayloadAction<boolean>) {
            state.params.bestRateOnly = action.payload;
        },
        setLang(state, action: PayloadAction<string>) {
            state.params.lang = action.payload;
        },
        setCityInput(state, action: PayloadAction<string>) {
            state.cityInput = action.payload;
        },
        setCitySuggestions(state, action: PayloadAction<any[]>) {
            state.citySuggestions = action.payload;
        },
        setCityLoading(state, action: PayloadAction<boolean>) {
            state.cityLoading = action.payload;
        },
        setHotels(state, action: PayloadAction<Hotel[]>) {
            state.hotels = action.payload;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload;
        },
        resetHotelSearch(state) {
            state.params = initialState.params;
            state.cityInput = "";
            state.citySuggestions = [];
            state.cityLoading = false;
            state.hotels = [];
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(searchHotels.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(searchHotels.fulfilled, (state, action) => {
                state.loading = false;
                state.hotels = action.payload;
            })
            .addCase(searchHotels.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) || "failed to search hotels";
            })
    }
});

export const {
    setCityCode,
    setRadius,
    setRadiusUnit,
    setAmenities,
    setGuests,
    setCheckInDate,
    setCheckOutDate,
    setResidenceCountry,
    setRoomsQuantity,
    setPriceRange,
    setCurrency,
    setBestRateOnly,
    setLang,
    setCityInput,
    setCitySuggestions,
    setCityLoading,
    setHotels,
    setLoading,
    setError,
    resetHotelSearch
} = hotelSearchSlice.actions;

export default hotelSearchSlice.reducer;
