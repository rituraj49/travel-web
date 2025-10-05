import { configureStore } from "@reduxjs/toolkit";
import flightSearchReducer from "../slices/flightSearchSlice";

export const store = configureStore ({
    reducer: {
        flightSearch: flightSearchReducer,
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