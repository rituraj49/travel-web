import { Box, Button, Typography, TextField, Select, MenuItem, FormControl, InputLabel } from "@mui/material";
import LocationAutocomplete from "./LocationAutocomplete";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import axiosInstance from "../config/api/axios.config";
import { useState } from "react";
import { fetchLocationSuggestions, searchFlights, setAdults, setChildren, setDepartureDate, setError, setFlightClass, setFrom, setFromInput, setFromLoading, setFromSuggestions, setInfants, setLoading, setReturnDate, setSearchResults, setTo, setToInput, setToLoading, setToSuggestions } from "../redux/slices/flightSearchSlice";
import { createDebouncedFetcher } from "../utils";
import { DatePicker } from "@mui/x-date-pickers";
import { useNavigate } from "react-router-dom";
import type { FlightSearchApiParams } from "../types/flightTypes";

function FlightSearchBar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { params, flightClasses, loading, fromInput, fromSuggestions, fromLoading, toInput, toSuggestions, toLoading } = useAppSelector((state) => state.flightSearch);
  
  // const [fromInput, setFromInput] = useState("");
  // const [fromSuggestions, setFromSuggestions] = useState([]);
  // const [fromLoading, setFromLoading] = useState(false);

  // const [toInput, setToInput] = useState("");
  // const [toSuggestions, setToSuggestions] = useState([]);
  // const [toLoading, setToLoading] = useState(false);

  // // Simple API call function
  // const fetchSuggestions = async (keyword: string, setSuggestions: any, type: string) => {
  //   if (!keyword || keyword.length < 2) {
  //     setSuggestions([]);
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     const response = await axiosInstance.get(`/locations/search?keyword=${keyword}`);
      
  //     // Flatten the response to include both main entries and group data
  //     const suggestions = response.data.flatMap((entry: any) => {
  //       return entry.groupData && entry.groupData.length > 0 
  //         ? [entry, ...entry.groupData] 
  //         : [entry];
  //     });
      
  //     setSuggestions(suggestions);
  //   } catch (error) {
  //     console.error("Error fetching suggestions:", error);
  //     setSuggestions([]);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // Fast debounced API calls (100ms) to prevent too many requests
  const debouncedFromSearch = createDebouncedFetcher((keyword: string) => {
    dispatch(fetchLocationSuggestions({ keyword, type: "from" }));
  }, 100);

  const debouncedToSearch = createDebouncedFetcher((keyword: string) => {
    dispatch(fetchLocationSuggestions({ keyword, type: "to" }));
  }, 100);

  // Handle input changes - called on every keystroke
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
  
  // Handle location selection - only allow airports, not parent cities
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

  // Handle search
  const handleSearch = async () => {
    if (!params.from || !params.to) {
      return;
    }

    // try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      // Build API URL with search parameters
      const searchParams: FlightSearchApiParams = {
        originLocationCode: params.from,
        destinationLocationCode: params.to,
        departureDate: params.departureDate ? params.departureDate.toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        returnDate: params.returnDate ? params.returnDate.toISOString().split('T')[0] : '',
        maxPrice: '140000',
        adults: params.adults.toString(),
        children: params.children.toString(),
        infants: params.infants.toString(),
        travelClass: params.flightClass,
        nonStop: 'false',
        currencyCode: 'INR',
        max: '5'
      };

    dispatch(searchFlights(searchParams)).unwrap()
    .then(() => {
      console.log('navigating to results');
      navigate("/results");
    })
    .catch((err) => console.error("something went wrong with flight search calll: ", err));
  };

  return (
    <Box
      sx={{
        backgroundImage: "url('/flightsearch-1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "400px",
        px: { xs: 2, md: 4 },
        py: { xs: 4, md: 6 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Title */}
      <Typography 
        variant="h3" 
        sx={{ 
          color: "white", 
          mb: 4, 
          textAlign: "center",
          textShadow: "2px 2px 4px rgba(0,0,0,0.5)"
        }}
      >
        Find Your Perfect Flight
      </Typography>

      {/* Search Form */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
          bgcolor: "rgba(255, 255, 255, 0.95)",
          borderRadius: 3,
          p: 4,
          boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
          backdropFilter: "blur(10px)",
          maxWidth: "900px",
          width: "100%",
        }}
      >
        {/* Row 1: From and To Locations */}
        <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
          <Box sx={{ flex: 1 }}>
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
          <Box sx={{ flex: 1 }}>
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

        {/* Row 2: Dates */}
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

        {/* Row 3: Passengers and Travel Class */}
        <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
          <Box sx={{ flex: 1 }}>
            <TextField
              label="Adults"
              type="number"
              value={params.adults}
              onChange={(e) => dispatch(setAdults(parseInt(e.target.value) || 1))}
              fullWidth
              inputProps={{ min: 1, max: 9 }}
              required
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <TextField
              label="Children"
              type="number"
              value={params.children}
              onChange={(e) => dispatch(setChildren(parseInt(e.target.value) || 0))}
              fullWidth
              inputProps={{ min: 0, max: 9 }}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <TextField
              label="Infants"
              type="number"
              value={params.infants}
              onChange={(e) => dispatch(setInfants(parseInt(e.target.value) || 0))}
              fullWidth
              inputProps={{ min: 0, max: 9 }}
            />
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
        </Box>

        {/* Search Button */}
        <Box sx={{ textAlign: "center", mt: 2 }}>
          <Button
            variant="contained"
            size="large"
            onClick={handleSearch}
            disabled={!params.from || !params.to || !params.departureDate}
            loading={loading}
            loadingPosition="end"
            sx={{
              minWidth: "200px",
              height: "56px",
              fontSize: "1rem",
              fontWeight: 600,
            }}
          >
            {loading ? 'Searching' : 'Search Flights'}
          </Button>
        </Box>
      </Box>
    </Box>
  )
}
export default FlightSearchBar;