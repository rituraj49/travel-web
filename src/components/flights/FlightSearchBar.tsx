import React, { useState } from "react";
import { Box, Button, Typography, RadioGroup, FormControlLabel, Radio, Paper, CircularProgress, IconButton, TextField } from "@mui/material";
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
  searchMulticityFlights} from "../../redux/slices/flightSearchSlice";
import { useNavigate } from "react-router-dom";
import type { FlightSearchApiParams, MultiCityFlightApiSegment } from "../../types/flightTypes";
import { createDebouncedFetcher } from "../../utils";
import DateRangePicker from "../commons/DateRangePicker";
import TravelerAndClassSelector from "./TravelerAndClassSelector";
import { useTranslation } from "react-i18next";
import { DateCalendar } from "@mui/x-date-pickers";
import { locations } from "../../config/api/endpoints";
import { resetBooking } from "../../redux/slices/bookingSlice";
import { useKeycloak } from "@react-keycloak/web";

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
  const { keycloak } = useKeycloak();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { params, loading, fromInput, fromSuggestions, fromLoading, toInput, toSuggestions, toLoading } = 
    useAppSelector((state) => state.flightSearch);
  
  const [tripType, setTripType] = useState("roundtrip");
  const [multiCitySegments, setMultiCitySegments] = useState<MultiCitySegment[]>([
    { id: 1, from: "", fromInput: "", to: "", toInput: "", date: null, minDate: null, fromSuggestions: [], toSuggestions: [], fromLoading: false, toLoading: false }
  ]);
  const [selectedDateIndex, setSelectedDateIndex] = useState<number | null>(null);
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
    // reset previous booking data
    dispatch(resetBooking());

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

      dispatch(searchMulticityFlights(requestPayload)).unwrap()
      .then(() => {
        console.log('navigating to results');
        navigate("/results");
      })
      .catch((err: any) => console.error("something went wrong with multicity flight search calll: ", err));;
      // TODO: Implement multicity API call
      // alert("Multicity search functionality will be implemented soon!");
      return;
    }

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
          <Box sx={{ mb: 0, display: "flex", justifyContent: "flex-start" }}>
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

          {/* Multi-city UI */}
          {tripType === "multicity" && (
            <Box sx={{ mb: 0 }}>
              {multiCitySegments.map((segment, index) => (
                <Box 
                  key={segment.id} 
                  sx={{ 
                    mb: 1,
                    p: 0, 
                    border: "1px solid", 
                    borderColor: "divider", 
                    borderRadius: 2,
                    position: "relative"
                  }}
                >
                  <Box sx={{ display: "flex", gap: 2, mb: 0 }}>
                    <Typography variant="caption" sx={{ fontWeight: 600, color: "primary.main" }}>
                      {t("fsForm.trip")} {index + 1}
                    </Typography>
                    {/* {multiCitySegments.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveSegment(segment.id)}
                        sx={{ ml: "auto", color: "error.main" }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    )} */}
                  </Box>

                  <Box sx={{ mb: 0.5, mt: -1,  display: "flex", gap: 2, flexWrap: "wrap", alignItems: "flex-end" }}>
                    {/* From */}
                    <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                      <Typography variant="caption" sx={{ mb: 0, fontWeight: 500, display: "block" }}>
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
                    <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                      <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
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
                    <Box sx={{}}>
                      <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                        {t("fsForm.departure")}
                      </Typography>
                      <TextField
                        value={segment.date ? segment.date.toLocaleDateString() : t("fsForm.selectDate")}
                        onClick={() => setSelectedDateIndex(index)}
                        size="small"
                        sx={{
                          width: "100%",
                          '& .MuiInputBase-input': {
                            fontSize: inputFontSize,
                          }
                        }}
                      />
                      {selectedDateIndex === index && (
                        <Paper
                          elevation={3}
                          sx={{
                            position: "absolute",
                            zIndex: 1000,
                            mt: 0.5
                          }}
                        >
                          <DateCalendar
                            value={segment.date}
                            onChange={(newDate: Date | null) => handleSegmentDateChange(newDate, segment.id)}
                            minDate={multiCitySegments.length > 1 ? segment.minDate ?? undefined : new Date()}
                          />
                        </Paper>
                      )}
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
                size="small"
                startIcon={<AddIcon />}
                onClick={handleAddSegment}
                sx={{ mt: 1 }}
              >
                {t("fsForm.addAnotherTrip")}
              </Button>
            </Box>
          )}

          {/* Main Search Row - Evenly spaced */}
          {tripType !== "multicity" && (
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
              <Box sx={{ flex: "0.75 1 0", minWidth: "180px" }}>
                <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                  {t("fsForm.travelersAndClass")}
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
          )}

          {/* Search Button and Travelers for Multicity */}
          {tripType === "multicity" && (
            <Box sx={{ 
              display: "flex", 
              gap: 3, 
              alignItems: "flex-end", 
              flexWrap: "wrap",
              justifyContent: "flex-end"
            }}>
              {/* Travelers and Cabin class */}
              <Box sx={{ flex: "0 0 250px" }}>
                <Typography variant="caption" sx={{ mb: 0.5, fontWeight: 500, display: "block" }}>
                  {t("fsForm.travelersAndClass")}
                </Typography>
                <TravelerAndClassSelector fontSize={inputFontSize} />
              </Box>

              {/* Search Button */}
              <Button
                variant="contained"
                size="small"
                onClick={handleSearch}
                disabled={loading || multiCitySegments.some(seg => !seg.from || !seg.to || !seg.date)}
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
          )}
        </Paper>
    </>
  )
}
export default FlightSearchBar;