import React, { useState, useRef } from "react";
import { Box, Button, Typography, RadioGroup, FormControlLabel, Radio, Paper, CircularProgress, IconButton, TextField, useMediaQuery, useTheme, Popover } from "@mui/material";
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
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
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
  const inputFontSize = "0.75rem";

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

  return (
    <Box sx={{ width: '100%', maxWidth: '1200px', mx: 'auto' }}>

      {/* Top Bar: Trip Type & Travelers */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 2,
        px: 1
      }}>
        <TripTypeSelector tripType={tripType} onTripTypeChange={setTripType} />

        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          bgcolor: 'white',
          borderRadius: 2,
          px: 1,
          py: 0.5,
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <TravelerAndClassSelector fontSize="0.875rem" />
        </Box>
      </Box>

      {/* Main Search Bar */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 0.75, sm: 3, md: 4 },
          borderRadius: { xs: 1.5, sm: 3 },
          bgcolor: "white",
          maxWidth: "1400px",
          width: "100%",
          boxShadow: 'none',
          border: '1px solid',
          borderColor: 'grey.300',
        }}
      >
        {/* Trip Type Selection - Left aligned */}
        <Box sx={{
          mb: { xs: 0.75, sm: 3, md: 4 },
          display: "flex",
          justifyContent: "flex-start",
          flexWrap: 'wrap',
          gap: { xs: 0.25, sm: 2 }
        }}>
          <RadioGroup
            row
            value={tripType}
            onChange={(e) => {
              if (e.target.value === "oneway") dispatch(setReturnDate(null));
              setTripType(e.target.value)
            }}
            sx={{ gap: { xs: 0, sm: 2 }, flexWrap: 'wrap', margin: 0 }}
          >
            <FormControlLabel
              value="roundtrip"
              control={<Radio size="small" sx={{ padding: { xs: '3px', sm: '9px' } }} />}
              label={t("fsForm.roundTrip")}
              sx={{
                mr: { xs: 2 },
                fontSize: { xs: '0.6rem', sm: '0.875rem' },
                '& .MuiFormControlLabel-label': {
                  fontSize: { xs: '0.6rem', sm: '0.875rem' },
                  paddingLeft: { xs: '1px', sm: '4px' },
                  lineHeight: { xs: 1.2, sm: 1.5 }
                }
              }}
            />
            <FormControlLabel
              value="oneway"
              control={<Radio size="small" sx={{ padding: { xs: '3px', sm: '9px' } }} />}
              label={t("fsForm.oneWay")}
              sx={{
                mr: { xs: 2 },
                fontSize: { xs: '0.6rem', sm: '0.875rem' },
                '& .MuiFormControlLabel-label': {
                  fontSize: { xs: '0.6rem', sm: '0.875rem' },
                  paddingLeft: { xs: '1px', sm: '4px' },
                  lineHeight: { xs: 1.2, sm: 1.5 }
                }
              }}
            />
            <FormControlLabel
              value="multicity"
              control={<Radio size="small" sx={{ padding: { xs: '3px', sm: '9px' } }} />}
              label={t("fsForm.multiCity")}
              sx={{
                fontSize: { xs: '0.6rem', sm: '0.875rem' },
                '& .MuiFormControlLabel-label': {
                  fontSize: { xs: '0.6rem', sm: '0.875rem' },
                  paddingLeft: { xs: '1px', sm: '4px' },
                  lineHeight: { xs: 1.2, sm: 1.5 }
                }
              }}
            />
          </RadioGroup>
        </Box>

        {/* Multi-city UI */}
        {tripType === "multicity" && (
          <Box sx={{ mb: { xs: 1, sm: 0 } }}>
            {multiCitySegments.map((segment, index) => (
              <Box
                key={segment.id}
                sx={{
                  mb: { xs: 0.75, sm: 1 },
                  p: { xs: 0.75, sm: 0 },
                  // border: "1px solid", 
                  // borderColor: "grey.300", 
                  borderRadius: { xs: 1.25, sm: 2 },
                  bgcolor: 'white',
                  position: "relative"
                }}
              >
                <Box sx={{ display: "flex", gap: { xs: 0.75, sm: 2 }, mb: { xs: 0.75, sm: 2 } }}>
                  <Typography variant="caption" sx={{ fontWeight: 600, color: "secondary.main", fontSize: { xs: '0.6rem', sm: '0.75rem' } }}>
                    {t("fsForm.trip")} {index + 1}
                  </Typography>
                </Box>

                <Box sx={{
                  mb: 0.5, mt: -1, display: "flex",
                  gap: { xs: 0.75, sm: 2 },
                  flexWrap: "wrap",
                  alignItems: "flex-end"
                }}>
                  {/* From */}
                  <Box sx={{
                    flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)", md: "1 1 200px" },
                    minWidth: { xs: "100%", sm: "200px" }
                  }}>
                    <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                      {t('fsForm.origin')}
                    </Typography>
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
                      inputLabel=""
                      placeholder={t("fsForm.fromPlaceholder")}
                      size="small"
                      fontSize={inputFontSize}
                    />
                  </Box>

                  {/* To */}
                  <Box sx={{
                    flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)", md: "1 1 200px" },
                    minWidth: { xs: "100%", sm: "200px" }
                  }}>
                    <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                      {t("fsForm.destination")}
                    </Typography>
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
                      inputLabel=""
                      placeholder={t("fsForm.toPlaceholder")}
                      size="small"
                      fontSize={inputFontSize}
                    />
                  </Box>

                  {/* Date */}
                  <Box sx={{
                    flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)", md: "0 0 150px" },
                    minWidth: { xs: "100%", sm: "150px" },
                    position: 'relative'
                  }}>
                    <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                      {t("fsForm.departure")}
                    </Typography>
                    <Box
                      ref={(el: HTMLDivElement | null) => {
                        dateFieldRefs.current[index] = el;
                      }}
                      sx={{ width: '100%' }}
                    >
                      <TextField
                        value={segment.date ? segment.date.toLocaleDateString() : t("fsForm.selectDate")}
                        onClick={() => setSelectedDateIndex(index)}
                        size="small"
                        fullWidth
                        sx={{
                          width: "100%",
                          '& .MuiInputBase-root': {
                            height: { xs: '32px', sm: '40px' }
                          },
                          '& .MuiInputBase-input': {
                            fontSize: inputFontSize || { xs: '0.65rem', sm: '1rem' },
                            padding: { xs: '5px 8px', sm: '10px 14px' },
                            cursor: 'pointer'
                          }
                        }}
                      />
                    </Box>
                    <Popover
                      open={selectedDateIndex === index}
                      anchorEl={dateFieldRefs.current[index]}
                      onClose={() => setSelectedDateIndex(null)}
                      anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'left',
                      }}
                      transformOrigin={{
                        vertical: 'top',
                        horizontal: 'left',
                      }}
                      slotProps={{
                        paper: {
                          sx: {
                            mt: 0.5,
                            borderRadius: 2,
                            boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                            overflow: 'hidden',
                            maxWidth: { xs: 'calc(100vw - 32px)', sm: '320px' },
                            maxHeight: { xs: 'calc(100vh - 100px)', sm: '400px' },
                            '& .MuiPickersCalendarHeader-root': {
                              px: 2,
                              pt: 1.5
                            },
                            '& .MuiDayCalendar-root': {
                              px: 1,
                              pb: 1.5
                            }
                          }
                        }
                      }}
                      disablePortal={false}
                      style={{
                        zIndex: 1300
                      }}
                    >
                      <DateCalendar
                        value={segment.date}
                        onChange={(newDate: Date | null) => {
                          console.log("Date selected: ", newDate);
                          handleSegmentDateChange(newDate, segment.id);
                        }}
                        minDate={multiCitySegments.length > 1 && index > 0 ? segment.minDate ?? undefined : new Date()}
                        disablePast
                      />
                    </Popover>
                  </Box>
                  {multiCitySegments.length > 1 && (
                    <IconButton
                      size="small"
                      onClick={() => handleRemoveSegment(segment.id)}
                      sx={{ ml: "auto", color: "error.main" }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  )}
                </Box>
              </Box>
            ))}

            {/* Add Segment Button */}
            <Button
              variant="outlined"
              color="secondary"
              size="small"
              startIcon={<AddIcon sx={{ fontSize: { xs: 14, sm: 20 } }} />}
              onClick={handleAddSegment}
              sx={{
                mt: { xs: 0.25, sm: 1 },
                fontSize: { xs: '0.65rem', sm: '0.875rem' },
                py: { xs: 0.4, sm: 0.75 },
                px: { xs: 0.75, sm: 1.5 },
                height: { xs: '30px', sm: 'auto' },
                minHeight: { xs: '30px', sm: 'auto' }
              }}
            >
              {t("fsForm.addAnotherTrip")}
            </Button>
          </Box>
        )}

        {/* Main Search Row - Evenly spaced */}
        {tripType !== "multicity" && (
          <Box sx={{
            display: "flex",
            gap: { xs: 0.75, sm: 2, md: 3 },
            alignItems: "flex-end",
            flexWrap: "wrap",
          }}>
            {/* From */}
            <Box sx={{
              flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)", md: "1.70 1 0" },
              minWidth: { xs: "100%", sm: "200px" },
              maxWidth: { xs: "100%", sm: "none" }
            }}>
              <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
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

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minWidth: 40,
              }}
            >
              <IconButton
                onClick={handleSwap}
                sx={{
                  border: "1px solid",
                  borderColor: "secondary.main",
                  borderRadius: "50%",
                  width: 36,
                  height: 36,
                  background: "#fff",
                  color: "secondary.main",
                  "&:hover": {
                    background: "secondary.light",
                    opacity: 0.1,
                    borderColor: "secondary.dark"
                  },
                }}
              >
                <SwapHoriz sx={{ fontSize: 20 }} />
              </IconButton>
            </Box>

            {/* To */}
            <Box sx={{
              flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)", md: "1.70 1 0" },
              minWidth: { xs: "100%", sm: "200px" },
              maxWidth: { xs: "100%", sm: "none" }
            }}>
              <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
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
            <Box sx={{
              flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)", md: "0.30 1 0" },
              minWidth: { xs: "100%", sm: "150px" },
              maxWidth: { xs: "100%", sm: "none" }
            }}>
              <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                {tripType === "oneway" ? t("fsForm.departure") : `${t("fsForm.departure")} - ${t("fsForm.return")}`}
              </Typography>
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

            {/* Travelers and Cabin class */}
            <Box sx={{
              flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)", md: "0.75 1 0" },
              minWidth: { xs: "100%", sm: "180px" },
              maxWidth: { xs: "100%", sm: "none" }
            }}>
              <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                {t("fsForm.travelersAndClass")}
              </Typography>
              <TravelerAndClassSelector fontSize={inputFontSize} />
            </Box>

            {/* Search Button */}
            <Button
              variant="contained"
              size="small"
              onClick={handleSearch}
              disabled={!params.from || !params.to || !params.departureDate || buttonLoading}
              fullWidth={isSmallScreen}
              sx={{
                minWidth: { xs: "100%", sm: "120px" },
                width: { xs: "100%", sm: "auto" },
                height: { xs: "34px", sm: "40px" },
                borderRadius: { xs: 1.25, sm: 2 },
                textTransform: "none",
                fontSize: { xs: "0.7rem", sm: "0.875rem" },
                fontWeight: 600,
                flex: { xs: "1 1 100%", sm: "0 0 auto" },
                mt: { xs: 0.25, sm: 0 },
                px: { xs: 1.25, sm: 2 },
                py: { xs: 0.25, sm: 0.5 }
              }}
              startIcon={
                buttonLoading ? (
                  <CircularProgress size={isSmallScreen ? 12 : 16} color="inherit" />
                ) : (
                  <SearchIcon sx={{ fontSize: { xs: 14, sm: 18 } }} />
                )
              }
            >
              {buttonLoading ? t("Searching...") : t("Search Flights")}
            </Button>
          </Box>
        )}

        {/* Search Button and Travelers for Multicity */}
        {tripType === "multicity" && (
          <Box sx={{
            display: "flex",
            gap: { xs: 1, sm: 3 },
            alignItems: "flex-end",
            flexWrap: "wrap",
            justifyContent: { xs: "stretch", sm: "flex-end" },
            mt: { xs: 1, sm: 0 }
          }}>
            {/* Travelers and Cabin class */}
            <Box sx={{
              flex: { xs: "1 1 100%", sm: "0 0 250px" },
              minWidth: { xs: "100%", sm: "250px" }
            }}>
              <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                {t("fsForm.travelersAndClass")}
              </Typography>
              <TravelerAndClassSelector fontSize={inputFontSize} />
            </Box>

            {/* Search Button */}
            <Button
              variant="contained"
              size="small"
              onClick={handleSearch}
              disabled={buttonLoading || multiCitySegments.some(seg => !seg.from || !seg.to || !seg.date)}
              fullWidth={isSmallScreen}
              sx={{
                minWidth: { xs: "100%", sm: "120px" },
                width: { xs: "100%", sm: "auto" },
                height: { xs: "34px", sm: "40px" },
                borderRadius: { xs: 1.25, sm: 2 },
                textTransform: "none",
                fontSize: { xs: "0.7rem", sm: "0.875rem" },
                fontWeight: 600,
                flex: { xs: "1 1 100%", sm: "0 0 auto" },
                px: { xs: 1.25, sm: 2 },
                py: { xs: 0.25, sm: 0.5 }
              }}
              startIcon={
                buttonLoading ? (
                  <CircularProgress size={isSmallScreen ? 12 : 16} color="inherit" />
                ) : (
                  <SearchIcon sx={{ fontSize: { xs: 14, sm: 18 } }} />
                )
              }
            >
              {buttonLoading ? t("Searching...") : t("Search Flights")}
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
export default FlightSearchBar;