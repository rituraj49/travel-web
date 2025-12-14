import React, { useState, useRef } from "react";
import { Box, Button, Typography, Paper, CircularProgress, IconButton, TextField, useMediaQuery, useTheme, Popover, Divider } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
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
  setCurrentStep,
  searchMulticityFlights
} from "../../redux/slices/flightSearchSlice";
import { useNavigate } from "react-router-dom";
import type { FlightSearchApiParams, MultiCityFlightApiSegment } from "../../types/flightTypes";
import { createDebouncedFetcher } from "../../utils";
import DateRangePicker from "../commons/DateRangePicker";
import TravelerAndClassSelector from "./TravelerAndClassSelector";
import { useTranslation } from "react-i18next";
import { DateCalendar } from "@mui/x-date-pickers";
import { locations } from "../../config/api/endpoints";
import { SwapHoriz } from "@mui/icons-material";
import TripTypeSelector from "./TripTypeSelector";

interface MultiCitySegment {
  id: number;
  from: string;
  fromInput: string;
  to: string;
  toInput: string;
  date: Date | null;
  minDate?: Date | null;
  fromSuggestions: any[];
  toSuggestions: any[];
  fromLoading?: boolean;
  toLoading?: boolean;
}

/**
 * Reusable component for flight search form
 * @state uses global state from redux for form fields and some local states 
 * @returns 
 */
function FlightSearchBar() {
  const { t } = useTranslation();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { params, loading, fromInput, fromSuggestions, fromLoading, toInput, toSuggestions, toLoading } =
    useAppSelector((state) => state.flightSearch);

  const [tripType, setTripType] = useState("roundtrip");
  const [multiCitySegments, setMultiCitySegments] = useState<MultiCitySegment[]>([
    { id: 1, from: "", fromInput: "", to: "", toInput: "", date: null, minDate: null, fromSuggestions: [], toSuggestions: [], fromLoading: false, toLoading: false }
  ]);
  const [selectedDateIndex, setSelectedDateIndex] = useState<number | null>(null);
  const [buttonLoading, setButtonLoading] = useState(false);
  const dateFieldRefs = useRef<{ [key: number]: HTMLElement | null }>({});
  const inputFontSize = "0.95rem"; // Slightly larger for better readability

  // Fast debounced API calls (100ms) to prevent too many requests
  const debouncedFromSearch = createDebouncedFetcher((keyword: string) => {
    dispatch(fetchLocationSuggestions({ keyword, type: "from" }));
  }, 100);

  const debouncedToSearch = createDebouncedFetcher((keyword: string) => {
    dispatch(fetchLocationSuggestions({ keyword, type: "to" }));
  }, 100);

  // Debounced segment search
  const debouncedSegmentSearch = createDebouncedFetcher((params: { keyword: string; segmentId: number; type: "from" | "to" }) => {
    setMultiCitySegments(prevSegments => prevSegments.map(seg => {
      if (seg.id === params.segmentId) {
        return {
          ...seg,
          [`${params.type}Loading`]: true
        };
      }
      return seg;
    }));

    locations.search({ keyword: params.keyword })
      .then(response => {
        const suggestions = response.data.flatMap((entry: any) => {
          return entry.groupData && entry.groupData.length > 0
            ? [entry, ...entry.groupData]
            : [entry];
        });

        setMultiCitySegments(prevSegments => prevSegments.map(seg => {
          if (seg.id === params.segmentId) {
            return {
              ...seg,
              [`${params.type}Suggestions`]: suggestions,
              [`${params.type}Loading`]: false
            };
          }
          return seg;
        }));
      })
      .catch(error => {
        console.error("Error fetching suggestions:", error);
        setMultiCitySegments(prevSegments => prevSegments.map(seg => {
          if (seg.id === params.segmentId) {
            return {
              ...seg,
              [`${params.type}Loading`]: false
            };
          }
          return seg;
        }));
      });
  }, 100);

  // Handle input changes - called on every keystroke
  const handleFromInputChange = (_: React.SyntheticEvent, newVal: string, reason: string) => {
    console.log("from input change reason: ", newVal, reason);
    if (reason === 'input') {
      dispatch(setFromInput(newVal));
      // Call API on every keystroke with fast debouncing
      if (newVal && newVal.length > 2) {
        debouncedFromSearch(newVal);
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
      if (newVal && newVal.length > 2) {
        debouncedToSearch(newVal);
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

  // Multi-city handlers
  const handleAddSegment = () => {
    const newId = Math.max(...multiCitySegments.map(s => s.id), 0) + 1;
    const lastSegment = multiCitySegments[multiCitySegments.length - 1];
    setMultiCitySegments([...multiCitySegments, {
      id: newId,
      from: lastSegment.to,
      fromInput: lastSegment.toInput,
      to: "",
      toInput: "",
      date: null,
      minDate: lastSegment.date,
      fromSuggestions: [],
      toSuggestions: [],
      fromLoading: false,
      toLoading: false
    }]);
  };

  const handleRemoveSegment = (id: number) => {
    if (multiCitySegments.length > 1) {
      setMultiCitySegments(multiCitySegments.filter(s => s.id !== id));
    }
  };

  const handleSegmentLocationChange = (location: any, type: "from" | "to", segmentId: number) => {
    setMultiCitySegments(multiCitySegments.map(seg => {
      if (seg.id === segmentId) {
        return {
          ...seg,
          [type]: location.iata,
          [`${type}Input`]: `${location.iata} - ${location.name}`
        };
      }
      return seg;
    }));
  };

  const handleSegmentInputChange = (_: React.SyntheticEvent, newVal: string, reason: string, type: "from" | "to", segmentId: number) => {
    // Only process input changes, not clears or selections
    if (reason === 'input') {
      setMultiCitySegments(prevSegments => prevSegments.map(seg => {
        if (seg.id === segmentId) {
          return {
            ...seg,
            [`${type}Input`]: newVal
          };
        }
        return seg;
      }));

      // Fetch suggestions if input has at least 2 characters
      if (newVal && newVal.length >= 2) {
        debouncedSegmentSearch({ keyword: newVal, segmentId, type });
      } else {
        // Clear suggestions if input is too short
        setMultiCitySegments(prevSegments => prevSegments.map(seg => {
          if (seg.id === segmentId) {
            return {
              ...seg,
              [`${type}Suggestions`]: []
            };
          }
          return seg;
        }));
      }
    } else if (reason === 'clear') {
      // Handle clear
      setMultiCitySegments(prevSegments => prevSegments.map(seg => {
        if (seg.id === segmentId) {
          return {
            ...seg,
            [`${type}Input`]: "",
            [`${type}Suggestions`]: []
          };
        }
        return seg;
      }));
    }
  };

  const handleSwap = () => {
    if (!(params.from || params.to)) return;

    dispatch(setFrom(params.to))
    dispatch(setFromInput(toInput))

    dispatch(setTo(params.from))
    dispatch(setToInput(fromInput))

  }

  const handleSegmentDateChange = (date: Date | null, segmentId: number) => {
    setMultiCitySegments(multiCitySegments.map(seg => {
      if (seg.id === segmentId) {
        return { ...seg, date };
      }
      return seg;
    }));
    setSelectedDateIndex(null);
  };

  // Handle search
  const handleSearch = async () => {
    if (tripType === "multicity") {
      // Validate multicity segments
      const isValid = multiCitySegments.every(seg => seg.from && seg.to && seg.date);
      if (!isValid) {
        alert("Please fill all fields for all segments");
        return;
      }
      const segments: MultiCityFlightApiSegment[] = multiCitySegments.map((seg: MultiCitySegment) => {
        return {
          originLocationCode: seg.from,
          destinationLocationCode: seg.to,
          departureDate: seg.date ? seg.date.toISOString().split('T')[0] : "",
          cabin: params.flightClass
        }
      });

      const requestPayload = {
        tripDetails: segments,
        adults: params.adults.toString(),
        children: params.children.toString(),
        infants: params.infants.toString(),
        oneStop: false,
        directFlight: false,
      }

      // Navigate immediately and start search in background
      setButtonLoading(true);
      navigate("/results");
      dispatch(searchMulticityFlights(requestPayload)).unwrap()
        .then(() => {
          console.log('multicity flight search completed');
        })
        .catch((err: any) => {
          console.error("something went wrong with multicity flight search calll: ", err);
        })
        .finally(() => {
          setButtonLoading(false);
        });
      return;
    }

    if (!params.from || !params.to || !params.departureDate) {
      return;
    }

    // Navigate immediately and start search in background
    setButtonLoading(true);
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
      departureDate: params.departureDate.toISOString().split('T')[0],
      ...(params.returnDate && { returnDate: params.returnDate.toISOString().split('T')[0] }),
      adults: params.adults.toString(),
      children: params.children.toString(),
      infants: params.infants.toString(),
      travelClass: params.flightClass,
      maxPrice: '140000',
      currencyCode: 'INR',
      max: '5',
      nonStop: "false"
    };

    // Navigate immediately
    navigate("/results");

    // Start search in background
    dispatch(searchFlights(searchParams)).unwrap()
      .then(() => {
        console.log('flight search completed');
      })
      .catch((err: any) => {
        console.error("something went wrong with flight search calll: ", err);
      })
      .finally(() => {
        setButtonLoading(false);
      });
  };

  // Common styles for input wrappers
  const inputWrapperStyle = {
    position: 'relative' as const,
    p: 1.5,
    borderRadius: 2,
    transition: 'all 0.2s',
    '&:hover': {
      bgcolor: 'rgba(0,0,0,0.03)',
    },
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'center',
    cursor: 'pointer'
  };

  const inputLabelStyle = {
    fontSize: '0.75rem',
    fontWeight: 600,
    color: 'text.secondary',
    mb: 0.5,
    ml: 0.5
  };

  // Style to remove borders from inner TextFields
  const noBorderStyle = {
    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
    '& .MuiOutlinedInput-root': { p: 0 },
    '& .MuiInputBase-input': { p: '0 !important', fontWeight: 500 }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: '1200px', mx: 'auto' }}>

      {/* Top Bar: Trip Type & Travelers */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        // mb: 2,
        px: 1,
        py: 2
      }}>
        <Box sx={{
          // mb: { xs: 1.5, sm: 3, md: 3.5 },
          // py: 1,
          alignItems: "center",
          display: "flex",
          justifyContent: "flex-start",
        }}>

          <TripTypeSelector tripType={tripType} onTripTypeChange={setTripType} />
        </Box>

        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          bgcolor: 'white',
          borderRadius: 2,
          px: 1,
          // py: 0.5,
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <TravelerAndClassSelector fontSize="0.875rem" />
        </Box>
      </Box>

      {/* Main Search Bar */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 1, md: 1 },
          borderRadius: { xs: 3, md: 4 },
          bgcolor: "white",
          boxShadow: "0 16px 48px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)",
          border: "1px solid rgba(0,0,0,0.05)",
          position: 'relative',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'stretch', md: 'center' },
          gap: { xs: 1, md: 0 }
        }}
      >
        {tripType === "multicity" ? (
          // Multicity Layout
          <Box sx={{ width: '100%', p: 2 }}>
            {multiCitySegments.map((segment, index) => (
              <Box
                key={segment.id}
                sx={{
                  mb: 2,
                  p: 2,
                  borderRadius: 3,
                  bgcolor: 'grey.50',
                  position: "relative",
                  border: '1px solid',
                  borderColor: 'divider'
                }}
              >
                <Typography variant="subtitle2" sx={{ mb: 2, color: "primary.main" }}>
                  {t("fsForm.trip")} {index + 1}
                </Typography>

                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                  <Box sx={{ flex: 1, minWidth: '200px' }}>
                    <LocationAutocomplete
                      options={segment.fromSuggestions}
                      onChange={(_: React.SyntheticEvent, newVal: any) =>
                        handleSegmentLocationChange(newVal, "from", segment.id)
                      }
                      onInputChange={(_: React.SyntheticEvent, newVal: string, reason: string) =>
                        handleSegmentInputChange(_, newVal, reason, "from", segment.id)
                      }
                      inputValue={segment.fromInput}
                      value={segment.fromSuggestions.find((s: any) => s.iata === segment.from) || null}
                      loading={segment.fromLoading || false}
                      inputLabel={t("fsForm.origin")}
                      placeholder={t("fsForm.fromPlaceholder")}
                      size="medium"
                    />
                  </Box>
                  <Box sx={{ flex: 1, minWidth: '200px' }}>
                    <LocationAutocomplete
                      options={segment.toSuggestions}
                      onChange={(_: React.SyntheticEvent, newVal: any) =>
                        handleSegmentLocationChange(newVal, "to", segment.id)
                      }
                      onInputChange={(_: React.SyntheticEvent, newVal: string, reason: string) =>
                        handleSegmentInputChange(_, newVal, reason, "to", segment.id)
                      }
                      inputValue={segment.toInput}
                      value={segment.toSuggestions.find((s: any) => s.iata === segment.to) || null}
                      loading={segment.toLoading || false}
                      inputLabel={t("fsForm.destination")}
                      placeholder={t("fsForm.toPlaceholder")}
                      size="medium"
                    />
                  </Box>
                  <Box sx={{ width: '200px' }}>
                    <Box
                      ref={(el: HTMLDivElement | null) => {
                        dateFieldRefs.current[index] = el;
                      }}
                    >
                      <TextField
                        label={t("fsForm.departure")}
                        value={segment.date ? segment.date.toLocaleDateString() : ""}
                        onClick={() => setSelectedDateIndex(index)}
                        size="medium"
                        fullWidth
                        placeholder={t("fsForm.selectDate")}
                        InputLabelProps={{ shrink: true }}
                      />
                    </Box>
                    <Popover
                      open={selectedDateIndex === index}
                      anchorEl={dateFieldRefs.current[index]}
                      onClose={() => setSelectedDateIndex(null)}
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                    >
                      <DateCalendar
                        value={segment.date}
                        onChange={(newDate: Date | null) => handleSegmentDateChange(newDate, segment.id)}
                        minDate={multiCitySegments.length > 1 && index > 0 ? segment.minDate ?? undefined : new Date()}
                        disablePast
                      />
                    </Popover>
                  </Box>
                  {multiCitySegments.length > 1 && (
                    <IconButton onClick={() => handleRemoveSegment(segment.id)} color="error">
                      <DeleteIcon />
                    </IconButton>
                  )}
                </Box>
              </Box>
            ))}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
              <Button
                startIcon={<AddIcon />}
                onClick={handleAddSegment}
                variant="outlined"
              >
                {t("fsForm.addAnotherTrip")}
              </Button>
              <Button
                variant="contained"
                size="large"
                onClick={handleSearch}
                disabled={buttonLoading}
                sx={{ px: 4, borderRadius: 2 }}
              >
                {buttonLoading ? <CircularProgress size={24} color="inherit" /> : t("Search Flights")}
              </Button>
            </Box>
          </Box>
        ) : (
          // One Way / Round Trip Layout
          <>
            {/* From */}
            <Box sx={{ ...inputWrapperStyle, flex: 1.2, zIndex: 10 }}>
              <Typography sx={inputLabelStyle}>{t('fsForm.origin')}</Typography>
              <Box sx={noBorderStyle}>
                <LocationAutocomplete
                  options={fromSuggestions}
                  onChange={(_: React.SyntheticEvent, newVal: any) => handleLocationChange(newVal, "from")}
                  onInputChange={handleFromInputChange}
                  inputValue={fromInput}
                  value={fromSuggestions.find((s: any) => s.iata === params.from) || null}
                  loading={fromLoading}
                  inputLabel=""
                  placeholder="Where from?"
                  size="small"
                  fontSize={inputFontSize}
                />
              </Box>
            </Box>

            {/* Mobile Swap */}
            {isSmallScreen && (
              <Box sx={{ display: 'flex', justifyContent: 'center', my: -1.5, zIndex: 20, position: 'relative' }}>
                <IconButton
                  onClick={handleSwap}
                  size="small"
                  sx={{
                    bgcolor: 'white',
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                    '&:hover': { bgcolor: 'grey.50' }
                  }}
                >
                  <SwapHoriz fontSize="small" />
                </IconButton>
              </Box>
            )}

            {/* Divider / Swap */}
            {!isSmallScreen && (
              <Box sx={{ position: 'relative', width: '1px', height: '40px', bgcolor: 'divider', mx: 0.5 }}>
                <IconButton
                  onClick={handleSwap}
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    bgcolor: 'white',
                    border: '1px solid',
                    borderColor: 'divider',
                    width: 28,
                    height: 28,
                    zIndex: 20,
                    '&:hover': { bgcolor: 'grey.50' }
                  }}
                >
                  <SwapHoriz fontSize="small" />
                </IconButton>
              </Box>
            )}

            {/* To */}
            <Box sx={{ ...inputWrapperStyle, flex: 1.2, zIndex: 10 }}>
              <Typography sx={inputLabelStyle}>{t("fsForm.destination")}</Typography>
              <Box sx={noBorderStyle}>
                <LocationAutocomplete
                  options={toSuggestions}
                  onChange={(_: React.SyntheticEvent, newVal: any) => handleLocationChange(newVal, "to")}
                  onInputChange={handleToInputChange}
                  inputValue={toInput}
                  value={toSuggestions.find((s: any) => s.iata === params.to) || null}
                  loading={toLoading}
                  inputLabel=""
                  placeholder="Where to?"
                  size="small"
                  fontSize={inputFontSize}
                />
              </Box>
            </Box>

            {!isSmallScreen && <Divider orientation="vertical" flexItem sx={{ my: 1.5 }} />}

            {/* Dates */}
            <Box sx={{ ...inputWrapperStyle, flex: 1 }}>
              <Typography sx={inputLabelStyle}>
                {tripType === "oneway" ? t("fsForm.departure") : "Dates"}
              </Typography>
              <Box sx={noBorderStyle}>
                <DateRangePicker
                  startDate={params.departureDate}
                  setStartDate={(e) => dispatch(setDepartureDate(e))}
                  endDate={params.returnDate}
                  setEndDate={(e) => {
                    if (e) setTripType("roundtrip");
                    return dispatch(setReturnDate(e));
                  }}
                  fontSize={inputFontSize}
                  oneWay={tripType === "oneway"}
                />
              </Box>
            </Box>

            {/* Search Button */}
            <Box sx={{ p: 1 }}>
              <Button
                variant="contained"
                onClick={handleSearch}
                disabled={!params.from || !params.to || !params.departureDate || buttonLoading}
                sx={{
                  minWidth: { xs: '100%', md: '60px' },
                  width: { xs: '100%', md: '60px' },
                  height: { xs: '48px', md: '60px' },
                  borderRadius: { xs: 2, md: '50%' }, // Circle on desktop
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                  boxShadow: '0 8px 16px rgba(33, 150, 243, 0.3)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: '0 12px 20px rgba(33, 150, 243, 0.4)',
                  }
                }}
              >
                {buttonLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  <SearchIcon sx={{ fontSize: 28 }} />
                )}
              </Button>
            </Box>
          </>
        )}
      </Paper>
    </Box >
  );
}

export default FlightSearchBar;