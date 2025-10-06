import React, { useState } from "react";
import { Box, Button, Typography, TextField, Select, MenuItem, FormControl, RadioGroup, FormControlLabel, Radio, Paper, CircularProgress, Popover } from "@mui/material";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import SearchIcon from "@mui/icons-material/Search";
import LocationAutocomplete from "../commons/LocationAutocomplete";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { 
  fetchLocationSuggestions, 
  searchFlights, 
  setAdults, 
  setChildren, 
  setDepartureDate, 
  setError, 
  setFlightClass, 
  setFrom, 
  setFromInput, 
  setFromSuggestions, 
  setInfants, 
  setLoading,
  setReturnDate, 
  setTo, 
  setToInput, 
  setToSuggestions } from "../../redux/slices/flightSearchSlice";
import { useNavigate } from "react-router-dom";
import type { FlightSearchApiParams } from "../../types/flightTypes";
import { createDebouncedFetcher } from "../../utils";
import DateRangePicker from "../commons/DateRangePicker";
import { ChildCare,Person } from "@mui/icons-material";
import PassengerControl from "./PassengerControl";
import { useTranslation } from "react-i18next";

/**
 * Reusable component for flight search form
 * @state uses global state from redux for form fields and some local states 
 * @returns 
 */
function FlightSearchBar() {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { params, flightClasses, loading, fromInput, fromSuggestions, fromLoading, toInput, toSuggestions, toLoading,
    maxAdults, minAdults, maxChildren, minChildren, maxInfants, minInfants } = useAppSelector((state) => state.flightSearch);
  
  const [tripType, setTripType] = useState("roundtrip");
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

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
            p: 3,
            borderRadius: 2,
            bgcolor: "background",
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
              <FormControlLabel value="roundtrip" control={<Radio size="small" />} label={t("fsForm.roundTrip")} />
              <FormControlLabel value="oneway" control={<Radio size="small" />} label={t("fsForm.oneWay")} />
              <FormControlLabel value="multicity" control={<Radio size="small" />} label={t("fsForm.multiCity")} />
            </RadioGroup>
          </Box>

          {/* Main Search Row */}
          <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-end", flexWrap: "wrap" }}>
            {/* From */}
            <Box sx={{ flex: "1", minWidth: "120px" }}>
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
              />
            </Box>

            {/* To */}
            <Box sx={{ flex: "1", minWidth: "120px" }}>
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
              />
            </Box>
            <Box sx={{ flex: "1", minWidth: "120px" }}>
              <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                {t("fsForm.departure")} - {t("fsForm.return")}
              </Typography>
                <DateRangePicker 
                  startDate={params.departureDate}
                  setStartDate={(e) => dispatch(setDepartureDate(e))}
                  endDate={params.returnDate}
                  setEndDate={(e) => dispatch(setReturnDate(e))}
                />
            </Box>

            {/* Passengers */}
            <Box sx={{ flex: "1", minWidth: "120px" }}>
              <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                {t("fsForm.passengers")}
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
                  <TextField
                    onClick={(e) => setAnchorEl(e.currentTarget)} 
                    value={t("fsForm.traveler", {count: params.adults + params.children + params.infants})}
                  />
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
                    increment={() => dispatch(setAdults(Math.min(maxAdults, params.adults + 1)))}
                    decrement={() => dispatch(setAdults(Math.max(minAdults, params.adults - 1)))}
                    min={minAdults}
                    max={maxAdults}
                    icon={Person}
                    ageRange="12+"
                />
                <PassengerControl
                    type="Child"
                    count={params.children}
                    increment={() => dispatch(setChildren(Math.min(maxChildren, params.children + 1)))}
                    decrement={() => dispatch(setChildren(Math.max(minChildren, params.children - 1)))}
                    min={minChildren}
                    max={maxChildren}
                    icon={ChildCare}
                    ageRange="2-11"
                />
    
                <PassengerControl
                    type="Infants"
                    count={params.infants}
                    increment={() => dispatch(setInfants(Math.min(maxInfants, params.infants + 1)))}
                    decrement={() => dispatch(setInfants(Math.max(minInfants, params.infants - 1)))}
                    min={minInfants}
                    max={maxInfants}
                    icon={ChildCare}
                    ageRange="0-2"
                />
                </Popover>
              </Box>
            </Box>

            {/* Travel Class */}
            <Box sx={{ flex: "1", minWidth: "120px" }}>
              <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                {t('fsForm.class')}
              </Typography>
              <FormControl fullWidth size="small">
                <Select
                  value={params.flightClass}
                  onChange={(e) => dispatch(setFlightClass(e.target.value))}
                  displayEmpty
                  startAdornment={<FlightTakeoffIcon sx={{ mr: 0.5, color: "action.active", fontSize: 18 }} />}
                  variant="standard"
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
            {loading ? t("Searching...") : t("Search Flights")}
          </Button>
        </Box>
      </Paper>
    </>
  )
}
export default FlightSearchBar;