import { configureStore } from "@reduxjs/toolkit";
import flightSearchReducer from "../slices/flightSearchSlice";
import bookingReducer from "../slices/bookingSlice";
import preferencesReducer from "../slices/preferencesSlice";
import hotelSearchReducer from "../slices/hotelSearchSlice";

export const store = configureStore({
    reducer: {
        flightSearch: flightSearchReducer,
        booking: bookingReducer,
        preferences: preferencesReducer,
        hotelSearch: hotelSearchReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['flightSearch/setDepartureDate', 'flightSearch/setReturnDate'],
                ignoredPaths: ['flightSearch.params.departureDate', 'flightSearch.params.returnDate'],
            },
        }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;