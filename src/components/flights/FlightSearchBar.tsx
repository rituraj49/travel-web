import React, { useState } from "react";
import { Box, Button, Typography, RadioGroup, FormControlLabel, Radio, Paper, CircularProgress } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationAutocomplete from "../commons/LocationAutocomplete";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { 
  fetchLocationSuggestions, 
  searchFlights, 
  setDepartureDate, 
  setError, 
  setFrom, 
  setFromInput, 
  setFromSuggestions, 
  setLoading,
  setReturnDate, 
  setTo, 
  setToInput, 
  setToSuggestions,
  setSelectedOutboundFlight,
  setSelectedReturnFlight,
  setCurrentStep } from "../../redux/slices/flightSearchSlice";
import { useNavigate } from "react-router-dom";
import type { FlightSearchApiParams } from "../../types/flightTypes";
import { createDebouncedFetcher } from "../../utils";
import DateRangePicker from "../commons/DateRangePicker";
import TravelerAndClassSelector from "./TravelerAndClassSelector";
import { useTranslation } from "react-i18next";

/**
 * Reusable component for flight search form
 * @state uses global state from redux for form fields and some local states 
 * @returns 
 */
function FlightSearchBar() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { params, loading, fromInput, fromSuggestions, fromLoading, toInput, toSuggestions, toLoading } = 
    useAppSelector((state) => state.flightSearch);
  
  const [tripType, setTripType] = useState("roundtrip");
  const inputFontSize = "0.75rem";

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
  
  // Handle input changes - called on every keystroke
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
  
  // changes the location selection
  const handleLocationChange = (location: any, type: string) => {
    // Only allow selection of airports, not parent cities
      if (type === "from") {
        dispatch(setFrom(location.iata));
        dispatch(setFromInput(`${location.iata} - ${location.name}`));
      } else if (type === "to") {
        dispatch(setTo(location.iata));
        dispatch(setToInput(`${location.iata} - ${location.name}`));
      }
  };

  // Handle search
  const handleSearch = async () => {
    if (!params.from || !params.to || !params.departureDate) {
      return;
    }

      dispatch(setLoading(true));
      dispatch(setError(null));
      // Reset flight selection and step when starting a new search
      dispatch(setSelectedOutboundFlight(null));
      dispatch(setSelectedReturnFlight(null));
      dispatch(setCurrentStep('outbound'));

      // Build API search parameters
      const searchParams: FlightSearchApiParams = {
        originLocationCode: params.from,
        destinationLocationCode: params.to,
        departureDate: params.departureDate ? params.departureDate.toISOString().split('T')[0] : '',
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
      <>
        <Paper
          elevation={8}
          sx={{
            p: 4,
            borderRadius: 3,
            bgcolor: "background",
            maxWidth: "1400px",
            width: "100%",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          }}
        >
          {/* Trip Type Selection - Left aligned */}
          <Box sx={{ mb: 4, display: "flex", justifyContent: "flex-start" }}>
            <RadioGroup
              row
              value={tripType}
              onChange={(e) => {
                if(e.target.value === "oneway") dispatch(setReturnDate(null));
                setTripType(e.target.value)
              }
            }
              sx={{ gap: 2 }}
            >
              <FormControlLabel 
                value="roundtrip" 
                control={<Radio size="small" />} 
                label={t("fsForm.roundTrip")} 
                sx={{ mr: 2 }}
              />
              <FormControlLabel 
                value="oneway" 
                control={<Radio size="small" />} 
                label={t("fsForm.oneWay")} 
                sx={{ mr: 2 }}
              />
              <FormControlLabel 
                value="multicity" 
                control={<Radio size="small" />} 
                label={t("fsForm.multiCity")} 
              />
            </RadioGroup>
          </Box>

          {/* Main Search Row - Evenly spaced */}
          <Box sx={{ 
            display: "flex", 
            gap: 3, 
            alignItems: "flex-end", 
            flexWrap: "wrap",
          }}>
            {/* From */}
            <Box sx={{ flex: "1.70 1 0", minWidth: "200px" }}>
              <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                {t('fsForm.origin')}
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
                fontSize={inputFontSize}
              />
            </Box>

            {/* To */}
            <Box sx={{ flex: "1.70 1 0", minWidth: "200px" }}>
              <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                {t("fsForm.destination")}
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
                fontSize={inputFontSize}
              />
            </Box>

            {/* Departure/Return Date */}
            <Box sx={{ flex: "0.30 1 0", minWidth: "150px" }}>
              <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                {t("fsForm.departure")} - {t("fsForm.return")}
              </Typography>
              <DateRangePicker 
                startDate={params.departureDate}
                setStartDate={(e) => dispatch(setDepartureDate(e))}
                endDate={params.returnDate}
                setEndDate={(e) => {
                  setTripType("roundtrip");
                  return dispatch(setReturnDate(e));
                }}
                fontSize={inputFontSize}
              />
            </Box>

            {/* Travelers and Cabin class */}
            <Box sx={{ flex: "0.75 1 0", minWidth: "180px" }}>
              <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                Travelers, Cabin class
              </Typography>
              <TravelerAndClassSelector fontSize={inputFontSize} />
            </Box>

            {/* Search Button */}
            <Button
              variant="contained"
              size="small"
              onClick={handleSearch}
              disabled={!params.from || !params.to || !params.departureDate || loading}
              sx={{
                minWidth: "120px",
                height: "40px",
                borderRadius: 2,
                textTransform: "none",
                fontSize: "0.875rem",
                fontWeight: 600,
                flex: "0 0 auto",
              }}
              startIcon={
                loading ? (
                  <CircularProgress size={16} color="inherit" />
                ) : (
                  <SearchIcon sx={{ fontSize: 18 }} />
                )
              }
            >
              {loading ? t("Searching...") : t("Search Flights")}
            </Button>
          </Box>
        </Paper>
    </>
  )
}
export default FlightSearchBar;