import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface PreferencesState {
    language: string;
    currency: string;
}

const initialState: PreferencesState = {
    language: localStorage.getItem('language') || 'en',
    currency: localStorage.getItem('currency') || 'USD',
};

const preferencesSlice = createSlice({
    name: "preferences",
    initialState,
    reducers: {
        setLanguage(state, action: PayloadAction<string>) {
            state.language = action.payload;
            localStorage.setItem('language', action.payload);
        },
        setCurrency(state, action: PayloadAction<string>) {
            state.currency = action.payload;
            localStorage.setItem('currency', action.payload);
        },
    },
});

export const { setLanguage, setCurrency } = preferencesSlice.actions;
export default preferencesSlice.reducer;


