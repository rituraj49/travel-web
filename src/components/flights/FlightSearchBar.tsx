import React, { useState } from "react";
import { Box, Button, Typography, Paper, CircularProgress, Stack, ButtonGroup } from "@mui/material";
import {
  FlightRounded,
  HotelRounded,
  DirectionsCarRounded,
  LuggageRounded,
  LocalActivityRounded,
  AssignmentRounded,
} from "@mui/icons-material";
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
  setToSuggestions
} from "../../redux/slices/flightSearchSlice";
import { useNavigate } from "react-router-dom";
import type { FlightSearchApiParams } from "../../types/flightTypes";
import { createDebouncedFetcher } from "../../utils";
import DateRangePicker from "../commons/DateRangePicker";
import TravelerAndClassSelector from "./TravelerAndClassSelector";
import { useTranslation } from "react-i18next";
import { theme } from "../../theme";

function FlightSearchBar() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { params, loading, fromInput, fromSuggestions, fromLoading, toInput, toSuggestions, toLoading } =
    useAppSelector((state) => state.flightSearch);
  const { language, currency } = useAppSelector((state) => state.preferences)

  const [flightType, setFlightType] = useState("roundTrip");
  const [rotated, setRotated] = useState(false);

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
    if (type === "from") {
      dispatch(setFrom(location.iata));
      dispatch(setFromInput(`${location.iata} - ${location.name}`));
    } else if (type === "to") {
      dispatch(setTo(location.iata));
      dispatch(setToInput(`${location.iata} - ${location.name}`));
    }
  };

  const handleSearch = async () => {
    if (!params.from || !params.to || !params.departureDate) {
      return;
    }

    dispatch(setLoading(true));
    dispatch(setError(null));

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
      currencyCode: currency,
      max: '5',
      nonStop: "false"
    };

    dispatch(searchFlights(searchParams)).unwrap()
      .then(() => {
        navigate("/results");
      })
      .catch((err: any) => {
        console.error("Flight search failed: ", err);
        dispatch(setLoading(false));
      });
  };

  const handleLocationSwap = () => {
    const currentFrom = params.from;
    const currentTo = params.to;

    const currentFromInput = fromInput;
    const currentToInput = toInput;

    dispatch(setFrom(currentTo));
    dispatch(setTo(currentFrom));

    dispatch(setFromInput(currentToInput));
    dispatch(setToInput(currentFromInput));

    setRotated(!rotated);
  }

  return (
    <Box sx={{ width: "100%", maxWidth: "1400px", mx: "auto", position: "relative", zIndex: 2 }}>
      {/* Main Form Card */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: { xs: "24px", md: "20px" },
          bgcolor: "#ffffff40",
          // backgroundColor: "rgba(12, 23, 39, 0.6)",
          // backdropFilter: "blur(50px)",
          // background: "linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.6) 100%)",
          // bgcolor: "#ffff",
          width: "100%",
          boxShadow: "0 24px 48px rgba(0,0,0,0.08)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Main Navigation Tabs */}
        <Box
          sx={{
            display: "flex",
            justifyContent: { xs: "flex-start", md: "center" },
            overflowX: "auto",
            "&::-webkit-scrollbar": { display: "none" },
            position: "relative",
            paddingBottom: "1px",
            "&:after": {
              content: '""',
              position: "absolute",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "80%",
              height: "1px",
              bgcolor: "#e2e8f0",
            },
          }}
        >
          {[
            { id: "flights", path: "/", label: "navbar.searchFlight", icon: <FlightRounded sx={{ fontSize: 26, transform: 'rotate(45deg)' }} /> },
            { id: "hotels", path: "/hotels", label: "navbar.hotelSearch", icon: <HotelRounded sx={{ fontSize: 26 }} /> },
            { id: "cars", path: "/cars", label: "navbar.carRental", icon: <DirectionsCarRounded sx={{ fontSize: 26 }} /> },
            { id: "packages", path: "/packages", label: "navbar.packages", icon: <LuggageRounded sx={{ fontSize: 26 }} /> },
            { id: "activities", path: "/activities", label: "navbar.activities", icon: <LocalActivityRounded sx={{ fontSize: 26 }} /> },
            { id: "bookings", path: "/check-booking", label: "navbar.fetchBooking", icon: <AssignmentRounded sx={{ fontSize: 26 }} /> },
          ].map((tab) => {
            const isActive = tab.id === "flights";
            return (
              <Box
                key={tab.id}
                onClick={() => navigate(tab.path)}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  px: { xs: 3, md: 4 },
                  pt: 1,
                  pb: 1,
                  cursor: "pointer",
                  color: isActive ? theme.palette.primary.main : "#dbd4d4",
                  position: "relative",
                  "&:after": {
                    content: '""',
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    bgcolor: isActive ? theme.palette.primary.main : "transparent",
                    transition: "background-color 0.2s ease",
                  },
                  "&:hover": {
                    transform: "revertt(translateY(-2px))",
                    color: isActive ? theme.palette.primary.dark : theme.palette.primary.main,
                    "&:hover": { borderColor: "#EF7722", color: "#EF7722" },
                    transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)"
                  },
                  transition: "color 0.2s ease",
                }}
              >
                <Box sx={{ mb: 0, display: 'flex' }}>{tab.icon}</Box>
                <Typography sx={{ fontWeight: isActive ? 700 : 500, fontSize: "1rem", whiteSpace: "nowrap" }}>
                  {t(tab.label)}
                </Typography>
              </Box>
            );
          })}
        </Box>

        <Stack spacing={1} sx={{ px: { xs: 2 }, py: { xs: 0, md: 1 } }}>
          {/* Trip Type Selector */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 3, }}>
            {[
              { id: "roundTrip", label: "Round Trip" },
              { id: "oneWay", label: "One Way" },
              { id: "multiCity", label: "Multi City" },
            ].map((type) => (
              <Typography
                key={type.id}
                onClick={() => setFlightType(type.id)}
                sx={{
                  cursor: "pointer",
                  fontWeight: flightType === type.id ? 800 : 500,
                  fontSize: "0.95rem",
                  color: flightType === type.id ? "#dbdbdb" : "#bacfec",
                  position: "relative",
                  transition: "all 0.2s ease",
                  "&:after": {
                    content: '""',
                    position: "absolute",
                    bottom: -8,
                    left: 0,
                    width: flightType === type.id ? "100%" : "0%",
                    height: "3px",
                    bgcolor: theme.palette.primary.main,
                    borderRadius: "4px",
                    transition: "width 0.3s ease",
                  },
                  "&:hover": { color: theme.palette.primary.main },
                }}
              >
                {type.label}
              </Typography>
            ))}
          </Box>

          {/* Search Inputs Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "1.6fr 1.6fr 1fr 1.2fr auto" },
              gap: { xs: 0.5, md: 1 },
              alignItems: "center",
              mt: 0
            }}
          >
            {/* Location Input Wrapper */}
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 1.5,
                gridColumn: { lg: "span 2" },
                position: "relative",
              }}
            >
              <Box
                sx={{
                  flex: 1,
                  bgcolor: "#f8fafc",
                  p: 0.5,
                  borderRadius: "16px",
                  border: "1px solid #e2e8f0",
                  transition: "all 0.2s ease",
                  "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
                }}
              >
                <LocationAutocomplete
                  options={fromSuggestions}
                  onChange={(_: React.SyntheticEvent, newVal: any) => handleLocationChange(newVal, "from")}
                  onInputChange={handleFromInputChange}
                  inputValue={fromInput}
                  value={fromSuggestions.find((s: any) => s.iata === params.from) || null}
                  loading={fromLoading}
                  type="from"
                  sx={{
                    // width: "100%"
                  }}
                />
              </Box>
              {/* Swap Button Mock */}
              <Box
                className="hide-mobile"
                onClick={handleLocationSwap}
                sx={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(-50%, -50%) rotate(90deg) rotate(${rotated ? 180 : 0}deg)`,
                  zIndex: 2,
                  bgcolor: "white",
                  borderRadius: "50%",
                  border: "1px solid #e2e8f0",
                  width: 36,
                  height: 36,
                  display: { xs: "none", sm: "flex" },
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                  "&:hover": { borderColor: "#EF7722", color: "#EF7722" },
                  transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)"
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L21 16M17 20L13 16" />
                </svg>
              </Box>

              <Box
                sx={{
                  flex: 1,
                  bgcolor: "#f8fafc",
                  p: 0.5,
                  borderRadius: "16px",
                  border: "1px solid #e2e8f0",
                  transition: "all 0.2s ease",
                  "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
                }}
              >
                <LocationAutocomplete
                  options={toSuggestions}
                  onChange={(_: React.SyntheticEvent, newVal: any) => handleLocationChange(newVal, "to")}
                  onInputChange={handleToInputChange}
                  inputValue={toInput}
                  value={toSuggestions.find((s: any) => s.iata === params.to) || null}
                  loading={toLoading}
                  type="to"
                />
              </Box>
            </Box>

            <Box
              sx={{
                bgcolor: "#f8fafc",
                p: { xs: 1.5, md: 0 },
                borderRadius: "16px",
                border: "1px solid #e2e8f0",
                height: { xs: "auto", md: "56px" },
                display: "flex",
                alignItems: "center",
                transition: "all 0.2s ease",
                "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
              }}
            >
              <DateRangePicker
                startDate={params.departureDate}
                setStartDate={(date) => dispatch(setDepartureDate(date))}
                endDate={params.returnDate}
                setEndDate={(date) => dispatch(setReturnDate(date))}
              />
            </Box>

            <Box
              sx={{
                bgcolor: "#f8fafc",
                borderRadius: "16px",
                border: "1px solid #e2e8f0",
                height: { xs: "56px", md: "56px" },
                display: "flex",
                alignItems: "center",
                transition: "all 0.2s ease",
                "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
              }}
            >
              <TravelerAndClassSelector />
            </Box>

            <Button
              variant="contained"
              onClick={handleSearch}
              disabled={!params.from || !params.to || !params.departureDate || loading}
              sx={{
                height: { xs: "56px", md: "56px" },
                px: 4,
                borderRadius: "16px",
                textTransform: "none",
                fontSize: "1.05rem",
                fontWeight: 800,
                bgcolor: "#EF7722",
                color: "#fff",
                boxShadow: "0 8px 24px rgba(239, 119, 34, 0.3)",
                whiteSpace: "nowrap",
                "&:hover": {
                  bgcolor: "#d6651a",
                  boxShadow: "0 12px 32px rgba(239, 119, 34, 0.4)",
                  transform: "translateY(-2px)",
                },
                "&:disabled": {
                  bgcolor: "#cbd5e1",
                  color: "#94a3b8",
                  boxShadow: "none",
                },
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Search'}
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}

export default FlightSearchBar;