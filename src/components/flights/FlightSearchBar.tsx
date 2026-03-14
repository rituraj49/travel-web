import React, { useState } from "react";
import { Box, Button, Typography, Paper, CircularProgress, Stack, ButtonGroup } from "@mui/material";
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

function FlightSearchBar() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { params, loading, fromInput, fromSuggestions, fromLoading, toInput, toSuggestions, toLoading } =
    useAppSelector((state) => state.flightSearch);
  const { language, currency } = useAppSelector((state) => state.preferences)

  const [flightType, setFlightType] = useState("roundTrip");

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

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, md: 4.5 },
        borderRadius: '32px',
        bgcolor: "white",
        maxWidth: "1200px",
        width: "100%",
        boxShadow: 'var(--shadow-2xl)',
        border: '1px solid rgba(0,0,0,0.04)',
        position: "relative",
        zIndex: 2,
      }}
    >
      <Box sx={{ position: "relative" }}>
        <Stack spacing={4}>
          {/* Header with Type Selector */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { sm: 'center' },
              justifyContent: 'space-between',
              gap: 2
            }}
          >
            <ButtonGroup
              variant="text"
              sx={{
                bgcolor: '#f1f5f9',
                p: 0.5,
                borderRadius: '100px',
                border: 'none',
                '& .MuiButtonGroup-middleButton': { border: 'none' },
                '& .MuiButtonGroup-lastButton': { border: 'none' },
                '& .MuiButtonGroup-firstButton': { border: 'none' }
              }}
            >
              {[
                { id: 'roundTrip', label: 'Round Trip' },
                { id: 'oneWay', label: 'One Way' },
                { id: 'multiCity', label: 'Multi City' }
              ].map((type) => (
                <Button
                  key={type.id}
                  onClick={() => setFlightType(type.id)}
                  sx={{
                    borderRadius: '100px',
                    px: 3,
                    py: 1,
                    textTransform: 'none',
                    fontWeight: 700,
                    color: flightType === type.id ? 'white' : '#64748b',
                    bgcolor: flightType === type.id ? '#EF7722' : 'transparent',
                    '&:hover': {
                      bgcolor: flightType === type.id ? '#EF7722' : 'rgba(0,0,0,0.05)',
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  {type.label}
                </Button>
              ))}
            </ButtonGroup>

            <TravelerAndClassSelector />
          </Box>

          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1.2fr 0.8fr' },
            gap: 2,
            alignItems: 'center'
          }}>
            {/* Location Inputs Group */}
            <Box sx={{
              display: 'flex',
              gap: 2,
              gridColumn: { md: 'span 2' },
              bgcolor: '#f8fafc',
              p: 1,
              borderRadius: '100px',
              border: '1px solid #e2e8f0'
            }}>
              <Box sx={{ flex: 1 }}>
                <LocationAutocomplete
                  options={fromSuggestions}
                  onChange={(_: React.SyntheticEvent, newVal: any) => handleLocationChange(newVal, "from")}
                  onInputChange={handleFromInputChange}
                  inputValue={fromInput}
                  value={fromSuggestions.find((s: any) => s.iata === params.from) || null}
                  loading={fromLoading}
                  type="from"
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
                  type="to"
                />
              </Box>
            </Box>

            <Box sx={{
              gridColumn: { xs: 'span 1', md: 'auto' },
              bgcolor: '#f8fafc',
              p: 1,
              borderRadius: '100px',
              border: '1px solid #e2e8f0',
              height: '52px',
              display: 'flex',
              alignItems: 'center'
            }}>
              <DateRangePicker
                startDate={params.departureDate}
                setStartDate={(date) => dispatch(setDepartureDate(date))}
                endDate={params.returnDate}
                setEndDate={(date) => dispatch(setReturnDate(date))}
              />
            </Box>

            <Box>
              <Button
                variant="contained"
                fullWidth
                className="button-press"
                onClick={handleSearch}
                disabled={!params.from || !params.to || !params.departureDate || loading}
                sx={{
                  height: "60px",
                  borderRadius: '100px',
                  textTransform: "none",
                  fontSize: "1.1rem",
                  fontWeight: 800,
                  bgcolor: '#EF7722',
                  boxShadow: 'var(--shadow-primary)',
                  '&:hover': {
                    bgcolor: '#d6651a',
                    boxShadow: '0 12px 24px rgba(239, 119, 34, 0.4)',
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Search Flights'}
              </Button>
            </Box>
          </Box>
        </Stack>
      </Box>
    </Paper>
  );
}

export default FlightSearchBar;