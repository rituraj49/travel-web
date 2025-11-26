import { Box, Typography, Container, Stack, Chip, Paper, CircularProgress, Drawer, IconButton, useMediaQuery, useTheme } from "@mui/material";
import { useState, useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import FlightSortAndFilter from "../components/FlightSortAndFilter";
import FetchFlights from "../components/flights/FetchFlights";
import FlightSearchBar from "../components/flights/FlightSearchBar";
import {
  setOnwardFlights, setReturnFlights, setCurrentStep, setFrom, setTo, setDepartureDate,
  setReturnDate,
  setAdults,
  setChildren,
  setInfants,
  searchFlights
} from "../redux/slices/flightSearchSlice";
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import SummarizeIcon from '@mui/icons-material/Summarize';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from "react-i18next";
import type { TBOFlight, FlightSearchApiParams } from "../types/flightTypes";
import Lottie from "lottie-react";
import animationData from "../assets/animation.json";

function Results() {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useAppDispatch();
  const { params, onwardFlights, returnFlights, currentStep, selectedOutboundFlight, selectedReturnFlight, loading } = useAppSelector((state) => state.flightSearch);
  const isOneWay = !params.returnDate;
  const [filteredFlights, setFilteredFlights] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  
  // Check if we should show loading animation (loading and no data yet)
  const showLoadingAnimation = loading || (isLoading && (!onwardFlights || onwardFlights.length === 0));

  useEffect(() => {
    const initializeFlights = async () => {
      const chatbotSearch = localStorage.getItem("chatbotFlightSearch");

      // PRIORITY: If we have chatbot search params, use them
      if (chatbotSearch) {
        setIsLoading(true);
        const searchParams = JSON.parse(chatbotSearch);

        console.log('Processing chatbot search:', searchParams);

        const formatDateForRedux = (dateString: string): Date => {
          // Handle both yyyy-MM-dd and yyyy-MM-ddTHH:mm:ss formats
          let date: Date;

          if (dateString.includes('T')) {
            date = new Date(dateString);
          } else {
            // If it's just yyyy-MM-dd, add time component
            date = new Date(dateString + 'T00:00:00');
          }

          if (isNaN(date.getTime())) {
            console.error('Invalid date:', dateString);
            return new Date(); // Fallback to current date
          }
          return date;
        };

        // Update Redux store with chatbot params
        dispatch(setFrom(searchParams.origin));
        dispatch(setTo(searchParams.destination));
        dispatch(setDepartureDate(formatDateForRedux(searchParams.departureDate)));

        if (searchParams.returnDate) {
          dispatch(setReturnDate(formatDateForRedux(searchParams.returnDate)));
        }

        dispatch(setAdults(searchParams.adults));
        dispatch(setChildren(searchParams.children));
        dispatch(setInfants(searchParams.infants));

        // Clear any existing flights
        // dispatch(setOnwardFlights([]));
        // dispatch(setReturnFlights([]));

        // Build API parameters
        const apiParams: FlightSearchApiParams = {
          originLocationCode: searchParams.origin,
          destinationLocationCode: searchParams.destination,
          departureDate: searchParams.departureDate.includes('T')
            ? searchParams.departureDate.split('T')[0]
            : searchParams.departureDate,
          adults: searchParams.adults.toString(),
          children: searchParams.children.toString(),
          infants: searchParams.infants.toString(),
          travelClass: "ECONOMY",
          maxPrice: '140000',
          currencyCode: 'INR',
          max: '5',
          nonStop: "false"
        };

        if (searchParams.returnDate && searchParams.returnDate.trim() !== '') {
          apiParams.returnDate = searchParams.returnDate.includes('T')
            ? searchParams.returnDate.split('T')[0]
            : searchParams.returnDate;
        }

        console.log('Sending API params:', apiParams);

        try {
          await dispatch(searchFlights(apiParams)).unwrap();
          // Clean up the chatbot search flag immediately after successful search
          localStorage.removeItem('chatbotFlightSearch');
        } catch (error) {
          console.error("Failed to search flights:", error);
          // Even on error, clean up to prevent infinite loops
          localStorage.removeItem('chatbotFlightSearch');
        } finally {
          setIsLoading(false);
        }
      }
      // SECONDARY: Check for existing flights in localStorage (regular flow)
      // else if (!onwardFlights || onwardFlights.length === 0) {
      //   const flights = localStorage.getItem("flights");

      //   if (flights) {
      //     const flightData = JSON.parse(flights);
      //     const flightsAvailable = flightData.flightsAvailable;

      //     // Process flight data (your existing logic)
      //     const hasInboundFlights = flightsAvailable?.inboundFlights && Array.isArray(flightsAvailable.inboundFlights);

      //     if (hasInboundFlights) {
      //       dispatch(setOnwardFlights(flightsAvailable.outboundFlights || []));
      //       dispatch(setReturnFlights(flightsAvailable.inboundFlights || []));
      //     } else {
      //       const allFlights = flightsAvailable?.outboundFlights || [];
      //       const outboundFlights: TBOFlight[] = [];
      //       const returnFlights: TBOFlight[] = [];

      //       allFlights.forEach((flight: TBOFlight) => {
      //         const outboundLegs = flight.flightLegs.filter(leg => leg.tripType === 'OUTBOUND');
      //         const returnLegs = flight.flightLegs.filter(leg => leg.tripType === 'RETURN');

      //         if (outboundLegs.length > 0) {
      //           outboundFlights.push({
      //             ...flight,
      //             flightLegs: outboundLegs
      //           });
      //         }

      //         if (returnLegs.length > 0) {
      //           returnFlights.push({
      //             ...flight,
      //             flightLegs: returnLegs
      //           });
      //         }
      //       });

      //       dispatch(setOnwardFlights(outboundFlights));
      //       dispatch(setReturnFlights(returnFlights));
      //     }
      //   } else {
      //     // No flights and no search params, set empty arrays
      //     dispatch(setOnwardFlights([]));
      //     dispatch(setReturnFlights([]));
      //   }
      // }
    };

    initializeFlights();
  }, [dispatch]);

  useEffect(() => {
    const currentFlights = currentStep === 'return' ? returnFlights : onwardFlights;
    setFilteredFlights(currentFlights || []);
  }, [onwardFlights, returnFlights, currentStep]);

  const handleFilteredFlightsChange = useCallback((filtered: any[]) => {
    setFilteredFlights(filtered);
  }, []);

  const handleStepChange = (newStep: 'outbound' | 'return' | 'summary') => {
    // Prevent return step for one-way trips
    if (newStep === 'return' && (isOneWay || !returnFlights || returnFlights.length === 0)) {
      return;
    }
    dispatch(setCurrentStep(newStep));

    const currentFlights = newStep === 'return' ? returnFlights : onwardFlights;
    setFilteredFlights(currentFlights || []);
  };

  return (
    <>
      <Stack direction={"column"} alignContent={"center"} sx={{ bgcolor: 'white', minHeight: '100vh' }}>
        <Box sx={{ 
          alignContent: "center", 
          mt: { xs: 0.75, sm: 2 }, 
          mx: { xs: 0.75, sm: 2, md: 3 },
          mb: { xs: 0.75, sm: 0 }
        }}>
          <FlightSearchBar />
        </Box>
        
        {/* Show loading animation when loading and no data */}
        {showLoadingAnimation ? (
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '60vh',
            gap: 3,
            px: { xs: 2, sm: 0 }
          }}>
            <Box sx={{ width: { xs: 300, sm: 400 }, height: { xs: 300, sm: 400 } }}>
              <Lottie animationData={animationData} loop={true} />
            </Box>
            <Typography variant="h6" sx={{ 
              fontSize: { xs: '1rem', sm: '1.25rem' },
              textAlign: 'center',
              color: 'text.secondary',
              fontWeight: 500
            }}>
              {t("Searching for flights...") || "Searching for flights..."}
            </Typography>
            <Typography variant="body2" sx={{ 
              fontSize: { xs: '0.875rem', sm: '1rem' },
              textAlign: 'center',
              color: 'text.secondary',
              maxWidth: '500px'
            }}>
              {t("Please wait while we find the best flights for you") || "Please wait while we find the best flights for you"}
            </Typography>
          </Box>
        ) : (
          <>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
          {/* Filter Button for Mobile */}
          {isMobile && ((currentStep === 'outbound' && onwardFlights && onwardFlights.length > 0) ||
            (currentStep === 'return' && returnFlights && returnFlights.length > 0)) && (
            <Box sx={{ px: { xs: 1.5, sm: 2 }, mt: { xs: 0.5, sm: 1 }, mb: { xs: 0.5, sm: 1 } }}>
              <IconButton
                onClick={() => setFilterDrawerOpen(true)}
                sx={{
                  bgcolor: 'secondary.main',
                  color: 'white',
                  '&:hover': { bgcolor: 'secondary.dark' },
                  borderRadius: 2,
                  px: { xs: 1.5, sm: 2 },
                  py: { xs: 0.75, sm: 1 }
                }}
              >
                <FilterListIcon sx={{ mr: { xs: 0.5, sm: 1 }, fontSize: { xs: '18px', sm: '20px' } }} />
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                  {t('sortFilter.title')}
                </Typography>
              </IconButton>
            </Box>
          )}

          {/* Left Sidebar - Filters (Desktop) */}
          {!isMobile && ((currentStep === 'outbound' && onwardFlights && onwardFlights.length > 0) ||
            (currentStep === 'return' && returnFlights && returnFlights.length > 0)) && (
              <Box
                sx={{
                  width: { md: 320, lg: 360 },
                  minWidth: { md: 320, lg: 360 },
                  bgcolor: 'white',
                  border: '1px solid',
                  borderColor: 'grey.300',
                  position: 'sticky',
                  top: 0,
                  mt: 2,
                  borderRadius: { md: '20px 0 0 20px', lg: '20px' },
                  ml: { md: 2 },
                  alignSelf: 'flex-start',
                  maxHeight: 'calc(100vh - 120px)',
                  overflowY: 'auto',
                  // display: { sm: 'none', md: 'block'}
                }}
              >
                <FlightSortAndFilter
                  flights={currentStep === 'return' ? returnFlights : onwardFlights}
                  onFilteredFlightsChange={handleFilteredFlightsChange}
                />
              </Box>
            )}

          {/* Filter Drawer (Mobile) */}
          <Drawer
            anchor="left"
            open={filterDrawerOpen}
            onClose={() => setFilterDrawerOpen(false)}
            PaperProps={{
              sx: {
                width: { xs: '85vw', sm: 320 },
                maxWidth: 400,
                bgcolor: 'white'
              }
            }}
          >
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid', borderColor: 'grey.300', bgcolor: 'white' }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {t('sortFilter.title')}
              </Typography>
              <IconButton onClick={() => setFilterDrawerOpen(false)} size="small">
                <CloseIcon />
              </IconButton>
            </Box>
            <Box sx={{ overflowY: 'auto', flex: 1 }}>
              <FlightSortAndFilter
                flights={currentStep === 'return' ? returnFlights : onwardFlights}
                onFilteredFlightsChange={handleFilteredFlightsChange}
              />
            </Box>
          </Drawer>

          {/* Main Content - Results */}
          <Box sx={{ flex: 1, overflow: 'hidden', width: '100%' }}>
            <Paper
              elevation={0}
              sx={{
                mx: { xs: 0.75, sm: 2, md: 3 },
                mt: { xs: 0.5, sm: 2 },
                p: { xs: 1, sm: 2 },
                bgcolor: 'white',
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'grey.300',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' },
                gap: { xs: 1, sm: 2 },
                flexWrap: 'wrap',
                boxShadow: 'none'
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color: 'text.secondary',
                  display: { xs: 'none', sm: 'block' }
                }}
              >
                Select Flight:
              </Typography>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: { xs: 0.5, sm: 1 },
                flexWrap: 'wrap',
                width: '100%'
              }}>
                <Chip
                  icon={<FlightTakeoffIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />}
                  label={t("results.outbound")}
                  onClick={() => handleStepChange("outbound")}
                  color={currentStep === 'outbound' ? 'primary' : 'secondary'}
                  variant={currentStep === 'outbound' ? 'filled' : 'outlined'}
                  size={isMobile ? "small" : "medium"}
                  sx={{
                    cursor: 'pointer',
                    fontWeight: currentStep === 'outbound' ? 600 : 400,
                    px: { xs: 0.5, sm: 1 },
                    fontSize: { xs: '0.75rem', sm: '0.875rem' },
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: currentStep === 'outbound' ? 3 : 1
                    }
                  }}
                />
                {returnFlights.length > 0 && (
                  <>
                    <NavigateNextIcon sx={{ 
                      color: 'text.secondary', 
                      fontSize: { xs: 16, sm: 20 },
                      display: { xs: 'none', sm: 'block' }
                    }} />
                    <Chip
                      icon={<FlightLandIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />}
                      label={t("results.return")}
                      onClick={() => handleStepChange("return")}
                      color={currentStep === 'return' ? 'primary' : 'secondary'}
                      variant={currentStep === 'return' ? 'filled' : 'outlined'}
                      disabled={!selectedOutboundFlight || !returnFlights || returnFlights.length === 0}
                      size={isMobile ? "small" : "medium"}
                      sx={{
                        cursor: (selectedOutboundFlight && returnFlights && returnFlights.length > 0) ? 'pointer' : 'not-allowed',
                        fontWeight: currentStep === 'return' ? 600 : 400,
                        px: { xs: 0.5, sm: 1 },
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                          transform: (selectedOutboundFlight && returnFlights && returnFlights.length > 0) ? 'translateY(-2px)' : 'none',
                          boxShadow: currentStep === 'return' ? 3 : 1
                        }
                      }}
                    />
                  </>
                )}
                <NavigateNextIcon sx={{ 
                  color: 'text.secondary', 
                  fontSize: { xs: 16, sm: 20 },
                  display: { xs: 'none', sm: 'block' }
                }} />
                <Chip
                  icon={<SummarizeIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />}
                  label={t("results.summary")}
                  onClick={() => handleStepChange("summary")}
                  color={currentStep === 'summary' ? 'primary' : 'secondary'}
                  variant={currentStep === 'summary' ? 'filled' : 'outlined'}
                  disabled={!selectedOutboundFlight || (!isOneWay && !selectedReturnFlight)}
                  size={isMobile ? "small" : "medium"}
                  sx={{
                    cursor: (selectedOutboundFlight && (isOneWay || selectedReturnFlight)) ? 'pointer' : 'not-allowed',
                    fontWeight: currentStep === 'summary' ? 600 : 400,
                    px: { xs: 0.5, sm: 1 },
                    fontSize: { xs: '0.75rem', sm: '0.875rem' },
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: (selectedOutboundFlight && (isOneWay || selectedReturnFlight)) ? 'translateY(-2px)' : 'none',
                      boxShadow: currentStep === 'summary' ? 3 : 1
                    }
                  }}
                />
              </Box>
            </Paper>
            <Container 
              maxWidth="lg" 
              sx={{ 
                py: { xs: 0.75, sm: 2 },
                px: { xs: 0.75, sm: 2, md: 3 }
              }}
            >
              {currentStep === "outbound" && <FetchFlights filteredData={filteredFlights} />}
              {currentStep === "return" && <FetchFlights filteredData={filteredFlights} />}
              {/* {currentStep === "summary" && (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h5" sx={{ mb: 2, fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
                    {t("results.flightSummary")}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}>
                    {t("results.bothFlightsSelected")}
                  </Typography>
                </Box>
              )} */}
            </Container>
          </Box>
        </Box>
        </>
        )}
      </Stack>
    </>
  );
}

export default Results;


// readme, component commments, internationalization, interfaces, partials -> commons or utils