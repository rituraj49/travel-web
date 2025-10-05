import { Box, Button, Typography, TextField, Select, MenuItem, FormControl, RadioGroup, FormControlLabel, Radio, Paper, CircularProgress } from "@mui/material";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import SearchIcon from "@mui/icons-material/Search";
import LocationAutocomplete from "../partials/LocationAutocomplete";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { useState } from "react";
import { 
  fetchLocationSuggestions, 
  searchFlights, 
  setAdults, 
  setDepartureDate, 
  setError, 
  setFlightClass, 
  setFrom, 
  setFromInput, 
  setFromLoading, 
  setFromSuggestions, 
  setLoading, 
  setReturnDate, 
  setSearchResults, 
  setTo, 
  setToInput, 
  setToLoading, 
  setToSuggestions } from "../../redux/slices/flightSearchSlice";
// import { createDebouncedFetcher } from "../utils";
import { DatePicker } from "@mui/x-date-pickers";
import { useNavigate } from "react-router-dom";
import type { FlightSearchApiParams } from "../../types/flightTypes";
import { createDebouncedFetcher } from "../../utils";

function FlightSearchBar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { params, flightClasses, loading, fromInput, fromSuggestions, fromLoading, toInput, toSuggestions, toLoading } = useAppSelector((state) => state.flightSearch);
  
  const [tripType, setTripType] = useState("roundtrip");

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
        // fetchSuggestions(newVal, setFromSuggestions, setFromLoading);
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
        // fetchSuggestions(newVal, setToSuggestions, setToLoading);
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

  // Handle search
  const handleSearch = async () => {
    if (!params.from || !params.to || !params.departureDate) {
      return;
    }

    // try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      // Build API URL with search parameters
      const searchParams: FlightSearchApiParams = {
        originLocationCode: params.from,
        destinationLocationCode: params.to,
        departureDate: params.departureDate.toISOString().split('T')[0],
        returnDate: params.returnDate ? params.returnDate.toISOString().split('T')[0] : '',
        adults: params.adults.toString(),
        children: params.children.toString(),
        infants: params.infants.toString(),
        travelClass: params.flightClass,
        maxPrice: '140000',
        currencyCode: 'INR',
        max: '5',
        nonStop: "false"
      };

    dispatch(searchFlights(searchParams)).unwrap()
    .then(() => {
      console.log('navigating to results');
      navigate("/results");
    })
    .catch((err: any) => console.error("something went wrong with flight search calll: ", err));
  };

  return (
      <Box
        sx={{
          minHeight: "58vh",
          backgroundImage: "url('/flightsearch-1.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          px: 2,
          py: 6,
          pt: 8,
          borderRadius: "0 0 24px 24px",
        }}
      >
      {/* Header Section */}
      <Box sx={{ 
        textAlign: "center", 
        mb: 2, 
        maxWidth: "1000px",
        mx: "auto",
        // px: 2
      }}>
        <Typography 
          variant="h1" 
          sx={{ 
            color: "white", 
            mb: 0,
            textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
            fontSize: { xs: "2.5rem", sm: "3rem", md: "3.5rem", lg: "3.5rem" },
            fontWeight: 200,
            fontFamily: 'Playfair Display, serif',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            display: 'block'
          }}
        >
          Find Your Perfect Flight
        </Typography>
        
        {/* <Typography 
          variant="subtitle" 
          sx={{ 
            color: "rgba(255, 255, 255, 0.9)",
            textShadow: "1px 1px 4px rgba(0,0,0,0.5)",
            fontSize: { xs: "1rem", sm: "1.125rem", md: "1.25rem" },
            fontWeight: 300,
            fontFamily: 'Poppins, sans-serif',
            lineHeight: 1.4,
            maxWidth: "500px",
            mx: "auto",
            display: 'block',
            mt: 2
          }}
        >
          Discover amazing destinations with our flight search. Compare prices and book your next adventure.
        </Typography> */}
      </Box>
      <Paper
        elevation={8}
        sx={{
          p: 3,
          borderRadius: 2,
          bgcolor: "white",
          maxWidth: "1200px",
          width: "100%",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        }}
      >
        {/* Trip Type Selection */}
        <Box sx={{ mb: 2 }}>
          <RadioGroup
            row
            value={tripType}
            onChange={(e) => setTripType(e.target.value)}
            sx={{ gap: 1 }}
          >
            <FormControlLabel value="roundtrip" control={<Radio size="small" />} label="Round Trip" />
            <FormControlLabel value="oneway" control={<Radio size="small" />} label="One Way" />
            <FormControlLabel value="multicity" control={<Radio size="small" />} label="Multi City" />
          </RadioGroup>
        </Box>

        {/* Main Search Row */}
        <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-end", flexWrap: "wrap" }}>
          {/* From */}
          <Box sx={{ flex: "1", minWidth: "120px" }}>
            <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
              From
            </Typography>
            <LocationAutocomplete 
              options={fromSuggestions}
              onChange={(_: React.SyntheticEvent, newVal: any) => handleLocationChange(newVal, "from")}
              onInputChange={handleFromInputChange}
              inputValue={fromInput}
              value={fromSuggestions.find((s: any) => s.iata === params.from) || null}
              loading={fromLoading}
              inputLabel=""
              placeholder="New York (NYC)"
              size="small"
            />
          </Box>

          {/* To */}
          <Box sx={{ flex: "1", minWidth: "120px" }}>
            <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
              To
            </Typography>
            <LocationAutocomplete 
              options={toSuggestions}
              onChange={(_: React.SyntheticEvent, newVal: any) => handleLocationChange(newVal, "to")}
              onInputChange={handleToInputChange}
              inputValue={toInput}
              value={toSuggestions.find((s: any) => s.iata === params.to) || null}
              loading={toLoading}
              inputLabel=""
              placeholder="Los Angeles (LA)"
              size="small"
            />
          </Box>

          {/* Departure */}
          <Box sx={{ flex: "1", minWidth: "120px" }}>
            <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
              Departure
            </Typography>
            <DatePicker
              value={params.departureDate}
              onChange={(newValue) => dispatch(setDepartureDate(newValue))}
              disablePast
              slotProps={{
                textField: {
                  fullWidth: true,
                  placeholder: "dd-mm-yyyy",
                  InputProps: {
                    startAdornment: <CalendarTodayIcon sx={{ mr: 0.5, color: "action.active", fontSize: 18 }} />,
                  },
                  size: "small",
                },
              }}
            />
          </Box>

          {/* Return (only show for round trip) */}
          {tripType === "roundtrip" && (
            <Box sx={{ flex: "1", minWidth: "120px" }}>
              <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                Return
              </Typography>
              <DatePicker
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
                    placeholder: "dd-mm-yyyy",
                    InputProps: {
                      startAdornment: <CalendarTodayIcon sx={{ mr: 0.5, color: "action.active", fontSize: 18 }} />,
                    },
                    size: "small",
                  },
                }}
              />
            </Box>
          )}

          {/* Passengers */}
          <Box sx={{ flex: "1", minWidth: "120px" }}>
            <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
              Passengers
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={`${params.adults} Adult${params.adults > 1 ? 's' : ''}`}
              slotProps={{
                input: {
                  readOnly: true,
                  startAdornment: <PersonIcon sx={{ mr: 0.5, color: "action.active", fontSize: 18 }} />,
                  endAdornment: <Typography sx={{ mr: 0.5, fontSize: 12 }}>▼</Typography>,  
                }
              }}
              // InputProps={{
              //   readOnly: true,
              //   startAdornment: <PersonIcon sx={{ mr: 0.5, color: "action.active", fontSize: 18 }} />,
              //   endAdornment: <Typography sx={{ mr: 0.5, fontSize: 12 }}>▼</Typography>,
              // }}
              sx={{ cursor: "pointer" }}
              onClick={() => {
                const newAdults = params.adults < 9 ? params.adults + 1 : 1;
                dispatch(setAdults(newAdults));
              }}
            />
          </Box>

          {/* Travel Class */}
          <Box sx={{ flex: "1", minWidth: "120px" }}>
            <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
              Class
            </Typography>
            <FormControl fullWidth size="small">
              <Select
                value={params.flightClass}
                onChange={(e) => dispatch(setFlightClass(e.target.value))}
                displayEmpty
                startAdornment={<FlightTakeoffIcon sx={{ mr: 0.5, color: "action.active", fontSize: 18 }} />}
              >
                {flightClasses.map((flightClass: string) => (
                  <MenuItem key={flightClass} value={flightClass}>
                    {flightClass.replace('_', ' ')}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Search Button */}
          <Button
            variant="contained"
            size="small"
            onClick={handleSearch}
            disabled={!params.from || !params.to || !params.departureDate || loading}
            loading={loading}
            loadingPosition="end"
            sx={{
              minWidth: "140px",
              height: "40px",
              borderRadius: 2,
              textTransform: "none",
              fontSize: "0.875rem",
              fontWeight: 600,
            }}
            startIcon={
              loading ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <SearchIcon sx={{ fontSize: 18 }} />
              )
            }
          >
            {loading ? 'Searching' : '{loading ? "Searching..." : "Search Flights'}"
          </Button>
        </Box>
      </Paper>
    </Box>
  )
}
export default FlightSearchBar;