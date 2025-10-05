import { Box, Button, TextField, Select, MenuItem, FormControl, InputLabel, Fade, Paper, IconButton, Typography, Popover } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import { useState } from "react";
import { fetchLocationSuggestions, setAdults, setChildren, setDepartureDate, setError, setFlightClass, setFrom, setFromInput, setFromSuggestions, setInfants, setLoading, setReturnDate, setSearchResults, setTo, setToInput, setToSuggestions } from "../redux/slices/flightSearchSlice";
import { DatePicker } from "@mui/x-date-pickers";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import LocationAutocomplete from "./partials/LocationAutocomplete";
import { createDebouncedFetcher } from "../utils";
import { Person, ChildCare, ExpandMore } from "@mui/icons-material";
import PassengerControl from "./flights/PassengerControl";

function SearchEdit() {
    const dispatch = useAppDispatch();
    const { 
        searchResults, 
        params, 
        flightClasses,
        fromInput, 
        fromSuggestions, 
        fromLoading, 
        toInput, 
        toSuggestions, 
        toLoading,
        minAdults,
        maxAdults,
        minChildren,
        maxChildren,
        minInfants,
        maxInfants,
    } = useAppSelector((state) => state.flightSearch);

    // const [from, setFrom] = useState("");
    // const [to, setTo] = useState("");
    // const [departureDate, setDepartureDate] = useState<Date | null>(null);
    // const [returnDate, setReturnDate] = useState<Date | null>(null);
    const [travellers, setTravellers] = useState(1);
    const [travelClass, setTravelClass] = useState("Economy");
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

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
        sx={{ width: "100%", overflowX: 'auto', whiteSpace: "nowrap", p: 2, borderRadius: 2, boxShadow: 2, bgcolor: "white" }}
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
                value={params.departureDate}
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
                value={params.returnDate}
                onChange={(newValue) => {
                console.log("new val: ", newValue)
                dispatch(setReturnDate(newValue))
                }}
                disablePast
                minDate={params.departureDate || undefined}
                slotProps={{
                    textField: {
                        fullWidth: true,
                    },
                }}
            />
            </Box>
        </Box>
        
        
        <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
            <Button
                variant="outlined"
                onClick={(e) => setAnchorEl(e.currentTarget)}
                endIcon={<ExpandMore />}
                sx={{
                    height: 56,
                    borderRadius: "14px",
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    background: "#fafcff",
                    border: "1px solid #e0e0e0",
                    color: "#333",
                    fontWeight: 500,
                    textTransform: "none",
                }}
            >
            { `${params.adults + params.children + params.infants} Traveler${params.adults + params.children + params.infants > 1 ? "s" : ""}` }
            </Button>
            
            <Popover
              open={Boolean(anchorEl)}
              anchorEl={anchorEl}
              onClose={() => setAnchorEl(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              slotProps={{
                  paper: { sx: { p: 2, borderRadius: "14px", minWidth: 250, boxShadow: 6 } }
              }}
            >

            <PassengerControl
                type="Adult"
                count={params.adults}
                // setCount={((c: number) => dispatch(setAdults(c)))}
                increment={() => dispatch(setAdults(params.adults + 1))}
                decrement={() => dispatch(setAdults(Math.max(0, params.adults - 1)))}
                min={minAdults}
                max={maxAdults}
                icon={Person}
                ageRange="12+"
            />
            <PassengerControl
                type="Child"
                count={params.children}
                // setCount={((c: number) => dispatch(setChildren(c)))}
                increment={() => dispatch(setChildren(params.children + 1))}
                decrement={() => dispatch(setChildren(Math.max(0, params.children - 1)))}
                min={minChildren}
                max={maxChildren}
                icon={ChildCare}
                ageRange="2-11"
            />
            <PassengerControl
                type="Infants"
                count={params.infants}
                // setCount={((c: number) => dispatch(setInfants(c)))}
                increment={() => dispatch(setInfants(params.infants + 1))}
                decrement={() => dispatch(setInfants(Math.max(0, params.infants - 1)))}
                min={minInfants}
                max={maxInfants}
                icon={ChildCare}
                ageRange="0-2"
            />
            </Popover>
        </Box>

         <Box sx={{ flex: 1 }}>
            <FormControl fullWidth>
                <InputLabel>Travel Class</InputLabel>
                <Select
                value={params.flightClass}
                onChange={(e) => dispatch(setFlightClass(e.target.value))}
                label="Travel Class"
                >
                {flightClasses.map((flightClass: string) => (
                    <MenuItem key={flightClass} value={flightClass}>
                    {flightClass.replace('_', ' ')}
                    </MenuItem>
                ))}
                </Select>
            </FormControl>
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