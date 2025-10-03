import { Box, Button, Typography } from "@mui/material";
import LocationAutocomplete from "./LocationAutocomplete";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import axiosInstance from "../config/axios.config";
import { useState } from "react";
import { setFrom, setTo } from "../redux/slices/flightSearchSlice";
import { debouncedFetcher } from "../utils";

function FlightSearchBar() {
  const dispatch = useAppDispatch();
  const { params } = useAppSelector((state) => state.flightSearch);
  
  const [fromInput, setFromInput] = useState("");
  const [fromSuggestions, setFromSuggestions] = useState([]);
  const [fromLoading, setFromLoading] = useState(false);

  const [toInput, setToInput] = useState("");
  const [toSuggestions, setToSuggestions] = useState([]);
  const [toLoading, setToLoading] = useState(false);

  // Simple API call function
  const fetchSuggestions = async (keyword: string, setSuggestions: any, setLoading: any) => {
    if (!keyword || keyword.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      setLoading(true);
      const response = await axiosInstance.get(`/locations/search?keyword=${keyword}`);
      
      // Flatten the response to include both main entries and group data
      const suggestions = response.data.flatMap((entry: any) => {
        return entry.groupData && entry.groupData.length > 0 
          ? [entry, ...entry.groupData] 
          : [entry];
      });
      
      setSuggestions(suggestions);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  // Fast debounced API calls (100ms) to prevent too many requests
  const debouncedFromSearch = debouncedFetcher((keyword: string) => {
    fetchSuggestions(keyword, setFromSuggestions, setFromLoading);
  }, 100);

  const debouncedToSearch = debouncedFetcher((keyword: string) => {
    fetchSuggestions(keyword, setToSuggestions, setToLoading);
  }, 100);

  // Handle input changes - called on every keystroke
  const handleFromInputChange = (_: React.SyntheticEvent, newVal: string, reason: string) => {
    if (reason === 'input') {
      setFromInput(newVal);
      // Call API on every keystroke with fast debouncing
      if (newVal && newVal.length >= 2) {
        debouncedFromSearch(newVal);
      } else {
        setFromSuggestions([]);
      }
    } else if (reason === 'clear') {
      setFromInput("");
      setFromSuggestions([]);
    }
  };
  
  const handleToInputChange = (_: React.SyntheticEvent, newVal: string, reason: string) => {
    if (reason === 'input') {
      setToInput(newVal);
      // Call API on every keystroke with fast debouncing
      if (newVal && newVal.length >= 2) {
        debouncedToSearch(newVal);
      } else {
        setToSuggestions([]);
      }
    } else if (reason === 'clear') {
      setToInput("");
      setToSuggestions([]);
    }
  };
  
  // Handle location selection - only allow airports, not parent cities
  const handleLocationChange = (location: any, type: string) => {
    // Only allow selection of airports, not parent cities
    if (location && location.subType === "AIRPORT") {
      if (type === "from") {
        dispatch(setFrom(location.iata));
        setFromInput(`${location.iata} - ${location.name}`);
      } else if (type === "to") {
        dispatch(setTo(location.iata));
        setToInput(`${location.iata} - ${location.name}`);
      }
    }
  };

  // Handle search
  const handleSearch = () => {
    if (params.from && params.to) {
      console.log("Searching flights from", params.from, "to", params.to);
      // TODO: Implement flight search logic
    }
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
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          alignItems: "center",
          bgcolor: "rgba(255, 255, 255, 0.95)",
          borderRadius: 3,
          p: 3,
          boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
          backdropFilter: "blur(10px)",
          maxWidth: "800px",
          width: "100%",
        }}
      >
        {/* From Location */}
        <Box sx={{ flex: 1, minWidth: "200px" }}>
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

        {/* To Location */}
        <Box sx={{ flex: 1, minWidth: "200px" }}>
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

        {/* Search Button */}
        <Button
          variant="contained"
          size="large"
          onClick={handleSearch}
          disabled={!params.from || !params.to}
          sx={{
            minWidth: "120px",
            height: "56px",
            fontSize: "1rem",
            fontWeight: 600,
          }}
        >
          Search Flights
        </Button>
      </Box>
    </Box>
  )
}
export default FlightSearchBar;