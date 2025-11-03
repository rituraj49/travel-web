import { Box, Typography, Container, Stack, Chip, Paper } from "@mui/material";
import { useState, useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import FlightSortAndFilter from "../components/FlightSortAndFilter";
import FetchFlights from "../components/flights/FetchFlights";
import FlightSearchBar from "../components/flights/FlightSearchBar";
import { setOnwardFlights, setReturnFlights, setCurrentStep } from "../redux/slices/flightSearchSlice";
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import SummarizeIcon from '@mui/icons-material/Summarize';
import { useTranslation } from "react-i18next";
import type { TBOFlight } from "../types/flightTypes";

function Results() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { params, onwardFlights, returnFlights, currentStep, selectedOutboundFlight, selectedReturnFlight } = useAppSelector((state) => state.flightSearch);
  const isOneWay = !params.returnDate;
  const [filteredFlights, setFilteredFlights] = useState<any[]>([]);

  if(!onwardFlights || onwardFlights.length === 0) {
    const flights = localStorage.getItem("flights");
    if (flights) {
      const flightData = JSON.parse(flights);
      const flightsAvailable = flightData.flightsAvailable;
      
      // Check if response is domestic (has inboundFlights array) or international (all in outboundFlights)
      const hasInboundFlights = flightsAvailable?.inboundFlights && Array.isArray(flightsAvailable.inboundFlights);
      
      if (hasInboundFlights) {
        // Domestic flights: separate arrays for outbound and inbound
        dispatch(setOnwardFlights(flightsAvailable.outboundFlights || []));
        dispatch(setReturnFlights(flightsAvailable.inboundFlights || []));
      } else {
        // International flights: all flights in outboundFlights, differentiated by tripType
        const allFlights = flightsAvailable?.outboundFlights || [];
        
        // Split each flight into separate outbound and return flights based on tripType
        const outboundFlights: TBOFlight[] = [];
        const returnFlights: TBOFlight[] = [];
        
        allFlights.forEach((flight) => {
          // Split legs by tripType
          const outboundLegs = flight.flightLegs.filter(leg => leg.tripType === 'OUTBOUND');
          const returnLegs = flight.flightLegs.filter(leg => leg.tripType === 'RETURN');
          
          // Create separate flight object for outbound if it has OUTBOUND legs
          if (outboundLegs.length > 0) {
            outboundFlights.push({
              ...flight,
              flightLegs: outboundLegs
            });
          }
          
          // Create separate flight object for return if it has RETURN legs
          if (returnLegs.length > 0) {
            returnFlights.push({
              ...flight,
              flightLegs: returnLegs
            });
          }
        });
        
        dispatch(setOnwardFlights(outboundFlights));
        dispatch(setReturnFlights(returnFlights));
      }
    } else {
      dispatch(setOnwardFlights([]));
      dispatch(setReturnFlights([]));
    }
  }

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
    
    // Reset filtered flights when switching steps
    const currentFlights = newStep === 'return' ? returnFlights : onwardFlights;
    setFilteredFlights(currentFlights || []);
  };

  return (
    <>
      <Stack direction={"column"} alignContent={"center"}>
        <Box sx={{alignContent: "center", mt: 2, ml: 3}}>
          <FlightSearchBar />
        </Box>
        <Box sx={{ display: 'flex'}}>
          {/* Left Sidebar - Filters */}
          {((currentStep === 'outbound' && onwardFlights && onwardFlights.length > 0) || 
            (currentStep === 'return' && returnFlights && returnFlights.length > 0)) && (
            <Box
              sx={{
                width: 320,
                minWidth: 320,
                bgcolor: 'background.paper',
                borderRight: '1px solid',
                borderColor: 'divider',
                position: 'sticky',
                top: 0,
                mt: 2,
                borderRadius: '20px',
                ml: 2,
                alignSelf: 'flex-start'
              }}
            >
              <FlightSortAndFilter
                flights={currentStep === 'return' ? returnFlights : onwardFlights}
                onFilteredFlightsChange={handleFilteredFlightsChange}
              />
            </Box>
          )}

          {/* Main Content - Results */}
          <Box sx={{ flex: 1, overflow: 'hidden' }}>
            <Paper 
              elevation={0}
              sx={{
                mx: 3, 
                mt: 2, 
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                gap: 2
              }}
            >
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: 600, 
                  color: 'text.secondary',
                  mr: 1
                }}
              >
                Select Flight:
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Chip
                  icon={<FlightTakeoffIcon />}
                  label={t("results.outbound")}
                  onClick={() => handleStepChange("outbound")}
                  color={currentStep === 'outbound' ? 'primary' : 'default'}
                  variant={currentStep === 'outbound' ? 'filled' : 'outlined'}
                  sx={{
                    cursor: 'pointer',
                    fontWeight: currentStep === 'outbound' ? 600 : 400,
                    px: 1,
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: currentStep === 'outbound' ? 3 : 1
                    }
                  }}
                />
                {!isOneWay && (
                  <>
                    <NavigateNextIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                    <Chip
                      icon={<FlightLandIcon />}
                      label={t("results.return")}
                      onClick={() => handleStepChange("return")}
                      color={currentStep === 'return' ? 'primary' : 'default'}
                      variant={currentStep === 'return' ? 'filled' : 'outlined'}
                      disabled={!selectedOutboundFlight || !returnFlights || returnFlights.length === 0}
                      sx={{
                        cursor: (selectedOutboundFlight && returnFlights && returnFlights.length > 0) ? 'pointer' : 'not-allowed',
                        fontWeight: currentStep === 'return' ? 600 : 400,
                        px: 1,
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                          transform: (selectedOutboundFlight && returnFlights && returnFlights.length > 0) ? 'translateY(-2px)' : 'none',
                          boxShadow: currentStep === 'return' ? 3 : 1
                        }
                      }}
                    />
                  </>
                )}
                <NavigateNextIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                <Chip
                  icon={<SummarizeIcon />}
                  label={t("results.summary")}
                  onClick={() => handleStepChange("summary")}
                  color={currentStep === 'summary' ? 'primary' : 'default'}
                  variant={currentStep === 'summary' ? 'filled' : 'outlined'}
                  disabled={!selectedOutboundFlight || (!isOneWay && !selectedReturnFlight)}
                  sx={{
                    cursor: (selectedOutboundFlight && (isOneWay || selectedReturnFlight)) ? 'pointer' : 'not-allowed',
                    fontWeight: currentStep === 'summary' ? 600 : 400,
                    px: 1,
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: (selectedOutboundFlight && (isOneWay || selectedReturnFlight)) ? 'translateY(-2px)' : 'none',
                      boxShadow: currentStep === 'summary' ? 3 : 1
                    }
                  }}
                />
              </Box>
            </Paper>
            <Container maxWidth="lg" sx={{ py: 2 }}>
              { currentStep === "outbound" && <FetchFlights filteredData={filteredFlights} /> }
              { currentStep === "return" && <FetchFlights filteredData={filteredFlights} /> }
              { currentStep === "summary" && (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h5" sx={{ mb: 2 }}>
                    {t("results.flightSummary")}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {t("results.bothFlightsSelected")}
                  </Typography>
                </Box>
              )}
            </Container>
          </Box>
        </Box>
      </Stack>
    </>
  );
}

export default Results;


// readme, component commments, internationalization, interfaces, partials -> commons or utils