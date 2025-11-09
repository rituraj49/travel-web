import React from "react";
import { Box, Button, IconButton } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import { fetchLocationSuggestions, setDepartureDate, setFrom, setFromInput, setFromSuggestions, setReturnDate, setTo, setToInput, setToSuggestions } from "../redux/slices/flightSearchSlice";
import { DatePicker } from "@mui/x-date-pickers";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import LocationAutocomplete from "./commons/LocationAutocomplete";
import { createDebouncedFetcher } from "../utils";
import TravelerAndClassSelector from "./flights/TravelerAndClassSelector";

function SearchEdit() {
    const dispatch = useAppDispatch();
    const { 
        params,
        fromInput, 
        fromSuggestions, 
        fromLoading, 
        toInput, 
        toSuggestions, 
        toLoading,
    } = useAppSelector((state) => state.flightSearch);

     const debouncedFromSearch = createDebouncedFetcher((keyword: string) => {
        dispatch(fetchLocationSuggestions({ keyword, type: "from" }));
      }, 100);
    
      const debouncedToSearch = createDebouncedFetcher((keyword: string) => {
        dispatch(fetchLocationSuggestions({ keyword, type: "to" }));
      }, 100);

    const handleFromInputChange = (_: React.SyntheticEvent, newVal: string, reason: string) => {
        if (reason === 'input') {
          dispatch(setFromInput(newVal));
          // Call API on every keystroke with fast debouncing
          if (newVal && newVal.length >= 2) {
            debouncedFromSearch(newVal);
          } else {
            dispatch(setFromSuggestions([]));
          }
        } else if (reason === 'clear') {
          dispatch(setFromInput(""));
          dispatch(setFromSuggestions([]));
        }
      };
      
      const handleToInputChange = (_: React.SyntheticEvent, newVal: string, reason: string) => {
        if (reason === 'input') {
          dispatch(setToInput(newVal));
          // Call API on every keystroke with fast debouncing
          if (newVal && newVal.length >= 2) {
            debouncedToSearch(newVal);
          } else {
            dispatch(setToSuggestions([]));
          }
        } else if (reason === 'clear') {
          dispatch(setToInput(""));
          dispatch(setToSuggestions([]));
        }
      };

       const handleLocationChange = (location: any, type: string) => {
          // Only allow selection of airports, not parent cities
          // if (location && location.subType === "AIRPORT") {
            if (type === "from") {
              dispatch(setFrom(location.iata));
              dispatch(setFromInput(`${location.iata} - ${location.name}`));
            } else if (type === "to") {
              dispatch(setTo(location.iata));
              dispatch(setToInput(`${location.iata} - ${location.name}`));
            }
          // }
        };

  return (
    // <Fade in={!loading} timeout={600}>
      <Box
        display="flex"
        alignItems="center"
        gap={2}
        sx={{ width: "100%", overflowX: 'auto', whiteSpace: "nowrap", p: 2, borderRadius: 2, boxShadow: 2, bgcolor: "background.default" }}
      >

        <Box sx={{ display: "flex", gap: 2, flexDirection: { md: "row" } }}>
            <Box sx={{ flex: 1, width: 200 }}>
                <LocationAutocomplete
                    options={fromSuggestions}
                    onChange={(_: React.SyntheticEvent, newVal: any) => handleLocationChange(newVal, "from")}
                    onInputChange={handleFromInputChange}
                    inputValue={fromInput}
                    value={fromSuggestions.find((s: any) => s.iata === params.from) || null}
                    loading={fromLoading}
                    inputLabel="From"
                />
            </Box>
            <IconButton onClick={() => {
                const temp = params.from;
                dispatch(setFrom(params.to));
                dispatch(setTo(temp));
            }}>
                <SwapHorizIcon />
            </IconButton>
            <Box sx={{ flex: 1, width: 200 }}>
                <LocationAutocomplete 
                    options={toSuggestions}
                    onChange={(_: React.SyntheticEvent, newVal: any) => handleLocationChange(newVal, "to")}
                    onInputChange={handleToInputChange}
                    inputValue={toInput}
                    value={toSuggestions.find((s: any) => s.iata === params.to) || null}
                    loading={toLoading}
                    inputLabel="To"
                />
            </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
            <Box sx={{ flex: 1 }}>
            <DatePicker
                label="Departure Date"
                value={params.departureDate ? new Date(params.departureDate) : null}
                onChange={(newValue) => dispatch(setDepartureDate(newValue))}
                disablePast
                slotProps={{
                    textField: {
                        fullWidth: true,
                        required: true,
                    },
                }}
            />
            </Box>
            <Box sx={{ flex: 1 }}>
            <DatePicker
                label="Return Date"
                value={params.returnDate ? new Date(params.returnDate) : null}
                onChange={(newValue) => {
                console.log("new val: ", newValue)
                dispatch(setReturnDate(newValue))
                }}
                disablePast
                minDate={params.departureDate ? new Date(params.departureDate) : undefined}
                slotProps={{
                    textField: {
                        fullWidth: true,
                    },
                }}
            />
            </Box>
        </Box>
        
        
        <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
            <TravelerAndClassSelector />
        </Box>

        {/* Search */}
        <Button variant="contained" size="large">
          Search
        </Button>
      </Box>
    // </Fade>
  )
}
export default SearchEdit;