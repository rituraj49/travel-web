import { Box, Card, CardContent, Typography, Chip, Button, Divider, Avatar, useMediaQuery, useTheme, Stack, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { setSelectedFlight, fetchFareQuote } from "../../redux/slices/bookingSlice";
import { setSelectedOutboundFlight, setSelectedReturnFlight, setCurrentStep, resetSearch } from "../../redux/slices/flightSearchSlice";
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AirplanemodeActiveIcon from '@mui/icons-material/AirplanemodeActive';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { getAirlineLogo, extractCarrierCode } from "../../utils/airlineLogos";
import { formatDateTime, formatDateWithWeekday, formatDurationString, formatTime24 } from "../../utils/dateFormatter";
import { useTranslation } from "react-i18next";
import type { TBOFlight } from "../../types/flightTypes";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ConnectingAirportsIcon from '@mui/icons-material/ConnectingAirports';
import { legsPerTrip } from "../../utils/bookingUtils";

// Helper function to calculate boarding time (typically 30-45 minutes before departure)
const calculateBoardingTime = (departureDateTime: string): string => {
  try {
    const departure = new Date(departureDateTime);
    if (isNaN(departure.getTime())) return '';
    // Subtract 40 minutes for boarding time (standard boarding window)
    const boardingTime = new Date(departure.getTime() - 40 * 60 * 1000);
    const hours = boardingTime.getHours().toString().padStart(2, '0');
    const minutes = boardingTime.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  } catch {
    return '';
  }
};

// Helper function to format arrival time with error handling
const formatArrivalTime = (arrivalDateTime: string | undefined): string => {
  if (!arrivalDateTime) return '';
  try {
    const arrival = new Date(arrivalDateTime);
    if (isNaN(arrival.getTime())) return '';
    const hours = arrival.getHours().toString().padStart(2, '0');
    const minutes = arrival.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  } catch {
    return '';
  }
};

interface FlightCardProps {
  flight: TBOFlight;
  flightType?: 'outbound' | 'return';
}

function FlightCardNew({ flight, flightType = 'outbound' }: FlightCardProps) {
  const { t } = useTranslation();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { params, selectedOutboundFlight, selectedReturnFlight, traceId, returnFlights } = useAppSelector((state) => state.flightSearch);

  // const outboundFlights = flight.flightLegs.map((leg: any, index: number) => )
  const handleSelectFlight = () => {
    if (flightType === 'outbound') {
      // Select outbound flight and move to return step
      dispatch(setSelectedOutboundFlight(flight));

      // Check if this is a round trip (has return date)
      if (params.returnDate && returnFlights.length > 0) {
        dispatch(setCurrentStep('return'));
      } else {
        // One-way trip, go directly to booking
        dispatch(setCurrentStep('summary'));

        // Transform TBO flight data to match expected booking structure
        const transformedFlight = {
          trips: [{
            legs: flight.flightLegs,
            totalFlightDuration: flight.flightLegs[0]?.duration || '0h 0m',
            stops: flight.flightLegs.length - 1,
            from: flight.flightLegs[0]?.departureAirport || '',
            to: flight.flightLegs[flight.flightLegs.length - 1]?.arrivalAirport || ''
          }],
          totalPrice: flight.publishedFare,
          currencyCode: flight.currency,
          seatsAvailable: flight.flightLegs[0]?.seatsAvailable || 0,
          totalTravelers: params.adults + params.children + params.infants,
          outbound: flight,
          return: null
        };

        dispatch(setSelectedFlight(transformedFlight));

        // Call fare-quote API if traceId and both flights are available
        // if (traceId && flight) {
        //   dispatch(fetchFareQuote({
        //     traceId,
        //     resultIndexOutbound: flight.resultIndex,
        //   })).unwrap().catch((error) => {
        //     console.error("Failed to fetch fare quote:", error);
        //   });
        // }
        navigate("/booking");
        // dispatch(resetSearch());
      }
    } else if (flightType === 'return') {
      // Select return flight and proceed to booking
      dispatch(setSelectedReturnFlight(flight));
      dispatch(setCurrentStep('summary'));

      // Transform TBO flight data to match expected booking structure
      const transformedFlight = {
        trips: [{
          legs: flight.flightLegs,
          totalFlightDuration: flight.flightLegs[0]?.duration || '0h 0m',
          stops: flight.flightLegs.length - 1,
          from: flight.flightLegs[0]?.departureAirport || '',
          to: flight.flightLegs[flight.flightLegs.length - 1]?.arrivalAirport || ''
        }],
        totalPrice: flight.publishedFare,
        currencyCode: flight.currency,
        seatsAvailable: flight.flightLegs[0]?.seatsAvailable || 0,
        totalTravelers: params.adults + params.children + params.infants,
        outbound: selectedOutboundFlight,
        return: flight
      };

      // Set both flights for booking
      dispatch(setSelectedFlight(transformedFlight));
      navigate("/booking");
    }
  };

  const tripsMap = legsPerTrip(flight);

  // Get first leg for seats available (used in price section)
  const firstFlightLeg = flight.flightLegs[0];

  return (
    // <Card sx={{ maxWidth: 800, margin: "auto", mt: 3, boxShadow: 3 }}>
    //   <CardContent>
    //       {/* Top Info */}
    //       <Box display="flex" justifyContent="space-between" alignItems="center">
    //       <Typography variant="h6" color="primary">
    //           {"trip.from"} → {"trip.to"}
    //       </Typography>
    //       <Typography variant="subtitle1" color="text.secondary">
    //           {/* {flight.oneWay ? "One-way" : "Round-trip"} */}
    //           One-way
    //       </Typography>
    //       </Box>

    //       <Box display="flex" justifyContent="space-between" alignItems="center">
    //           <Stack direction="row" spacing={2} mt={0.5} mb={1.5}>
    //               <Chip label={`${"trip.stops"} stop$s`} />
    //               <Chip label={`Duration: ${"trip.totalFlightDuration"}`} />
    //               <Chip label={`Layovers: ${"trip.totalLayoverDuration"}`} />
    //           </Stack>
    //           <Chip 
    //               component={"button"}
    //               // onClick={()=>handleBookNow(flight)} 
    //               label={`Book now`} 
    //               color="primary" sx={{mb: 1.5}} 
    //           />
    //           {/* <Button variant="contained" color="primary" sx={{borderRadius: 10}}>Book Now</Button> */}
    //       </Box>

    //       <Divider />

    //       {/* Flight Legs */}
    //       <Accordion sx={{ mt: 2, boxShadow: 'none', '&:before': { display: 'none' } }}>
    //           <AccordionSummary 
    //               expandIcon={<ExpandMoreIcon />}
    //               sx={{ px: 0, py: 1, borderBottom: '1px solid #ccc'}}
    //           >
    //               <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 'bold'}}>
    //                   Flight Details
    //               </Typography>
    //           </AccordionSummary>
    //           <AccordionDetails>
    //               {/* {trip.legs.map((leg) => ( */}
    //               { tripsMap && Object.keys(tripsMap).map((tripNo: string, tripIndex: number) => {
    //         const flightLegsPerTrip = tripsMap[tripNo];
    //         const firstLeg = flightLegsPerTrip[0];
    //         const lastLeg = flightLegsPerTrip[flightLegsPerTrip.length - 1];

    //         const primaryCarrierCode = extractCarrierCode(firstLeg.carrierCode || firstLeg.carrierName || '');
    //         const primaryCarrierLogo = getAirlineLogo(primaryCarrierCode);

    //         // Calculate total duration from first leg
    //         const totalDuration = flightLegsPerTrip.reduce((acc: number, leg: any) => {
    //           // const hours = leg.duration.split(' ')[0].replace('h','');
    //           const [hrs, mins] = leg.duration.split("h").map((part: string) => parseInt(part.replace('m', '')));
    //           return acc + (hrs * 60) + mins;
    //         }, 0);
    //         const stops = flightLegsPerTrip.length - 1;
    //         return (
    //           <>
    //           {
    //             flightLegsPerTrip.map((leg: any) => (
    //                   <Box key={leg.legNo} mb={2}>
    //                   <Typography variant="subtitle2" gutterBottom>
    //                       {leg.operatingCarrierCode} {leg.flightNumber}
    //                   </Typography>
    //                   <Stack direction="row" spacing={3} alignItems="center">
    //                       <FlightTakeoffIcon color="action" />
    //                       <Box>
    //                       <Typography>{leg.departureAirport} (Terminal {leg.departureTerminal})</Typography>
    //                       <Typography variant="body2" color="text.secondary">
    //                           {new Date(leg.departureDateTime).toLocaleString()}
    //                       </Typography>
    //                       </Box>

    //                   <Stack direction="column" spacing={0} alignItems="center">
    //                       <ConnectingAirportsIcon color="disabled" />
    //                       <Typography variant="caption">{leg.duration}</Typography>
    //                   </Stack>
    //                       <FlightLandIcon color="action" />
    //                       <Box>
    //                       <Typography>{leg.arrivalAirport} (Terminal {leg.arrivalTerminal})</Typography>
    //                       <Typography variant="body2" color="text.secondary">
    //                           {new Date(leg.arrivalDateTime).toLocaleString()}
    //                       </Typography>
    //                       </Box>
    //                   </Stack>

    //                   {leg.layoverAfter && (
    //                       <Typography color="text.secondary">
    //                       {leg.layoverAfter} layover in {leg.arrivalAirport}
    //                       </Typography>
    //                   )}
    //                   <Divider variant="middle" sx={{ mt: 2 }} />
    //                   </Box>
    //             ))
    //           }
    //           </>
    //               )})}
    //           </AccordionDetails>
    //       </Accordion>

    //       {/* Pricing */}
    //       <Box mt={2} display="flex" justifyContent="space-between">
    //           <Typography variant="body2" color="text.secondary">
    //               Seats Available: 9
    //           </Typography>
    //           <Box textAlign="right">
    //               <Typography variant="subtitle2" sx={{ fontWeight: 'bold'}}>
    //                   Price: $ 325
    //               </Typography>
    //               {/* <Typography variant="body2" color="text.secondary">
    //               Base: {flight.basePrice} {flight.currencyCode}
    //               </Typography> */}
    //           </Box>
    //       </Box>
    //   </CardContent>
    //   </Card>
    <Card
      sx={{
        mb: { xs: 0.5, sm: 0.65 },
        boxShadow: 'none',
        borderRadius: { xs: 1.25, sm: 1.5 },
        border: '1px solid',
        borderColor: "grey.300",
        bgcolor: 'white',
        transition: "all 0.2s ease-in-out",
        "&:hover": {
          borderColor: "grey.400",
          boxShadow: 'none'
        }
      }}
    >
      <CardContent sx={{ p: { xs: 0.55, sm: 0.85 }, '&:last-child': { pb: { xs: 0.55, sm: 0.85 } } }}>
        {
          tripsMap && Object.keys(tripsMap).map((tripNo: string, tripIndex: number) => {
            const flightLegsPerTrip = tripsMap[tripNo];
            const firstLeg = flightLegsPerTrip[0];
            const lastLeg = flightLegsPerTrip[flightLegsPerTrip.length - 1];

            const primaryCarrierCode = extractCarrierCode(firstLeg.carrierCode || firstLeg.carrierName || '');
            const primaryCarrierLogo = getAirlineLogo(primaryCarrierCode);

            // Calculate total duration from first leg
            const totalDuration = flightLegsPerTrip.reduce((acc: number, leg: any) => {
              // const hours = leg.duration.split(' ')[0].replace('h','');
              const [hrs, mins] = leg.duration.split("h").map((part: string) => parseInt(part.replace('m', '')));
              // const [layHrs, layMins] = leg?.layoverDuration.split("h").map((part: string) => parseInt(part.replace('m', '')));
              return acc + (hrs * 60) + mins;
            }, 0);
            const stops = flightLegsPerTrip.length - 1;
            const boardingTime = calculateBoardingTime(firstLeg.departureDateTime);
            return (
              <Box key={tripIndex} sx={{ mb: tripIndex < Object.keys(tripsMap).length - 1 ? { xs: 0.5, sm: 1 } : 0 }}>
                {/* Airline Logo Header - Compact */}
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  mb: { xs: 0.3, sm: 0.5 }, 
                  gap: { xs: 0.5, sm: 0.75 },
                  justifyContent: { xs: 'space-between', sm: 'flex-start' }
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 0.75 }, flex: 1 }}>
                    <Avatar
                      src={primaryCarrierLogo}
                      alt={firstLeg.carrierName}
                      sx={{
                        width: { xs: 18, sm: 24 },
                        height: { xs: 18, sm: 24 },
                        bgcolor: 'background.default',
                        border: 1,
                        borderColor: 'divider',
                        '& img': {
                          objectFit: 'contain',
                          padding: '2px'
                        }
                      }}
                      slotProps={{
                        img: {
                          onError: (e: any) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.style.display = 'flex';
                            e.target.parentElement.style.alignItems = 'center';
                            e.target.parentElement.style.justifyContent = 'center';
                          }
                        }
                      }}
                    >
                      <AirplanemodeActiveIcon sx={{ fontSize: { xs: 10, sm: 14 }, color: 'info.main' }} />
                    </Avatar>
                    <Typography variant="body2" sx={{ 
                      fontWeight: 600, 
                      color: 'text.primary', 
                      fontSize: { xs: '0.7rem', sm: '0.8rem' },
                      display: { xs: 'none', sm: 'block' }
                    }}>
                      {firstLeg.carrierName}
                    </Typography>
                  </Box>
                  {/* Mobile: Show stops in header */}
                  <Box sx={{ display: { xs: 'flex', sm: 'none' }, alignItems: 'center', gap: 0.5 }}>
                    <Chip
                      label={stops === 0 ? t('flightCard.nonStop') : `${stops} ${stops === 1 ? t('flightCard.stop') : t('flightCard.stops')}`}
                      size="small"
                      color={stops === 0 ? 'success' : 'warning'}
                      variant={stops === 0 ? 'filled' : 'outlined'}
                      sx={{ fontSize: '0.55rem', height: '14px', px: 0.5 }}
                    />
                  </Box>
                </Box>

                {/* Header: Flight Route - Compact horizontal layout */}
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: { xs: 'flex-start', sm: 'flex-start' }, 
                  justifyContent: 'space-between', 
                  mb: { xs: 0.3, sm: 0.5 },
                  flexDirection: { xs: 'row', sm: 'row' },
                  gap: { xs: 0.75, sm: 0 },
                  flexWrap: { xs: 'nowrap', sm: 'nowrap' }
                }}>
                  {/* Departure - Compact with boarding time */}
                  <Box sx={{ 
                    flex: { xs: '0 1 auto', sm: 1 },
                    minWidth: { xs: '70px', sm: 'auto' },
                    display: 'flex',
                    flexDirection: 'column'
                  }}>
                    <Typography variant="h6" sx={{ 
                      fontWeight: 600, 
                      fontSize: { xs: '0.75rem', sm: '0.9rem' }, 
                      mb: { xs: 0.05, sm: 0.08 },
                      lineHeight: { xs: 1.1, sm: 1.25 }
                    }}>
                      {isSmallScreen ? firstLeg.departureAirport : (firstLeg.departureCityName ? `${firstLeg.departureCityName} (${firstLeg.departureAirport})` : firstLeg.departureAirport)}
                    </Typography>
                    <Box sx={{ mb: { xs: 0.1, sm: 0.15 }, display: 'flex', alignItems: 'center', gap: 0.3 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.55rem', sm: '0.65rem' } }}>
                        Departure:
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.55rem', sm: '0.65rem' } }}>
                        {formatTime24(firstLeg.departureDateTime)}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                      <AccessTimeIcon sx={{ fontSize: { xs: '0.6rem', sm: '0.7rem' }, color: 'text.secondary', opacity: 0.7 }} />
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.55rem', sm: '0.65rem' } }}>
                        Boarding: {boardingTime}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Mobile: Compact duration arrow */}
                  <Box sx={{ 
                    display: { xs: 'flex', sm: 'none' }, 
                    alignItems: 'center', 
                    flex: { xs: '0 0 auto', sm: 'none' },
                    px: { xs: 0.4, sm: 0 }
                  }}>
                    <FlightTakeoffIcon sx={{ color: 'info.main', fontSize: '9px', mr: 0.2 }} />
                    <Typography variant="caption" sx={{ 
                      color: 'text.secondary', 
                      fontSize: '0.6rem', 
                      fontWeight: 500,
                      whiteSpace: 'nowrap'
                    }}>
                      {formatDurationString(totalDuration)}
                    </Typography>
                    <FlightLandIcon sx={{ color: 'info.main', fontSize: '9px', ml: 0.2 }} />
                  </Box>

                  {/* Flight Path - Desktop only */}
                  <Box sx={{ 
                    display: { xs: 'none', sm: 'flex' }, 
                    alignItems: 'center', 
                    flex: 2, 
                    px: 0.75 
                  }}>
                    <Box sx={{ flex: 1, height: '1px', bgcolor: 'divider' }} />
                    <Box sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.4,
                      px: 0.6,
                      py: 0.15,
                      bgcolor: 'grey.50',
                      borderRadius: 1.25,
                      mx: 0.4
                    }}>
                      <FlightTakeoffIcon sx={{ color: 'info.main', fontSize: '12px' }} />
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 500 }}>
                        {formatDurationString(totalDuration)}
                      </Typography>
                      <FlightLandIcon sx={{ color: 'info.main', fontSize: '12px' }} />
                    </Box>
                    <Box sx={{ flex: 1, height: '1px', bgcolor: 'divider' }} />
                  </Box>

                  {/* Arrival - Compact with prominent time */}
                  <Box sx={{ 
                    flex: { xs: '0 1 auto', sm: 1 },
                    textAlign: { xs: 'right', sm: 'center' },
                    minWidth: { xs: '70px', sm: 'auto' },
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: { xs: 'flex-end', sm: 'center' }
                  }}>
                    <Typography variant="h6" sx={{ 
                      fontWeight: 600, 
                      fontSize: { xs: '0.75rem', sm: '0.9rem' }, 
                      mb: { xs: 0.05, sm: 0.08 },
                      lineHeight: { xs: 1.1, sm: 1.25 }
                    }}>
                      {isSmallScreen ? lastLeg.arrivalAirport : (lastLeg.arrivalCityName ? `${lastLeg.arrivalCityName} (${lastLeg.arrivalAirport})` : lastLeg.arrivalAirport)}
                    </Typography>
                    <Box sx={{ mb: { xs: 0.1, sm: 0.15 }, display: 'flex', alignItems: 'center', gap: 0.3, justifyContent: { xs: 'flex-end', sm: 'center' } }}>
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.55rem', sm: '0.65rem' } }}>
                        Arrival:
                      </Typography>
                      <Typography 
                        variant="caption" 
                        color="text.secondary" 
                        sx={{ 
                          fontSize: { xs: '0.55rem', sm: '0.65rem' }
                        }}
                      >
                        {formatArrivalTime(lastLeg.arrivalDateTime) || formatTime24(lastLeg.arrivalDateTime)}
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.55rem', sm: '0.65rem' } }}>
                      {firstLeg.seatsAvailable} {t('sortFilter.seatsAvailable').toLowerCase()}
                    </Typography>
                  </Box>
                </Box>

                {/* Layover Information - Compact, centered, only show if exists */}
                {flightLegsPerTrip.some((leg: any, index: number) => leg.layoverDuration && index < flightLegsPerTrip.length - 1) && (
                  <Box sx={{ mb: { xs: 0.25, sm: 0.5 }, mt: { xs: 0.1, sm: 0.3 }, display: 'flex', justifyContent: 'center' }}>
                    {
                      flightLegsPerTrip.map((leg: any, index: number) => {
                        if (!leg.layoverDuration || index >= flightLegsPerTrip.length - 1) return null;
                        return (
                          <Box
                            key={index}
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: { xs: 0.2, sm: 0.5 },
                              py: { xs: 0.1, sm: 0.3 },
                              px: { xs: 0.5, sm: 0.75 },
                              mb: { xs: 0.1, sm: 0.3 },
                              bgcolor: 'white',
                              borderRadius: { xs: 0.5, sm: 0.75 },
                              border: '1px solid',
                              borderColor: 'grey.300',
                              width: 'fit-content',
                              mx: 'auto'
                            }}
                          >
                            <Typography variant="body2" sx={{ 
                              color: 'text.secondary', 
                              fontSize: { xs: '0.6rem', sm: '0.7rem' },
                              lineHeight: { xs: 1.2, sm: 1.4 },
                              whiteSpace: 'nowrap'
                            }}>
                              {isSmallScreen ? (
                                <>⏱ {leg.layoverDuration} @ {leg.arrivalAirport}</>
                              ) : (
                                <><strong>{t('checkBooking.layover')}:</strong> {leg.layoverDuration} {t('checkBooking.at')} {leg.arrivalCityName ? `${leg.arrivalCityName} (${leg.arrivalAirport})` : leg.arrivalAirport}</>
                              )}
                            </Typography>
                          </Box>
                        );
                      })
                    }
                  </Box>
                )}

                {/* Footer: Flight Info - Hidden on mobile as it's in header */}
                <Box sx={{ 
                  display: { xs: 'none', sm: 'flex' }, 
                  justifyContent: 'flex-start', 
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 0.5,
                  mb: 0.5,
                  mt: -0.5
                }}>
                  <Chip
                    label={stops === 0 ? t('flightCard.nonStop') : `${stops} ${stops === 1 ? t('flightCard.stop') : t('flightCard.stops')}`}
                    size="small"
                    color={stops === 0 ? 'success' : 'warning'}
                    variant={stops === 0 ? 'filled' : 'outlined'}
                    sx={{ fontSize: '0.65rem', height: '18px' }}
                  />
                </Box>

                {/* Mobile: Divider only if not last trip */}
                {tripIndex < Object.keys(tripsMap).length - 1 && (
                  <Divider sx={{ display: { xs: 'block', sm: 'none' }, my: { xs: 0.5, sm: 0 }, borderColor: 'grey.300' }} />
                )}
              </Box>
            )
          })
        }

        {/* Price & Select Button - Compact horizontal */}
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          mt: { xs: 0.35, sm: 1 },
          pt: { xs: 0.25, sm: 0 },
          borderTop: { xs: '1px solid', sm: 'none' },
          borderColor: { xs: 'grey.300', sm: 'transparent' },
          flexDirection: { xs: 'row', sm: 'row' },
          gap: { xs: 0.5, sm: 0.65 }
        }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <Typography variant="h6" sx={{ 
              color: 'info.main', 
              fontWeight: 700, 
              fontSize: { xs: '0.8rem', sm: '0.95rem' },
              lineHeight: { xs: 1.2, sm: 1.35 }
            }}>
              {flight.currency} {flight.publishedFare}
            </Typography>
            {/* Mobile: Show seats available below price */}
            <Typography 
              variant="caption" 
              color="text.secondary" 
              sx={{ 
                fontSize: { xs: '0.6rem', sm: '0' },
                display: { xs: 'block', sm: 'none' },
                mt: 0.2
              }}
            >
              {firstFlightLeg?.seatsAvailable || 0} {t('sortFilter.seatsAvailable').toLowerCase()}
            </Typography>
          </Box>
          <Button
            variant="outlined"
            color="info"
            onClick={handleSelectFlight}
            endIcon={<ArrowForwardIcon sx={{ display: { xs: 'none', sm: 'block' }, fontSize: '0.9rem' }} />}
            size="small"
            sx={{
              borderRadius: { xs: 1, sm: 1.25 },
              textTransform: 'none',
              fontWeight: 600,
              px: { xs: 0.9, sm: 1.1 },
              py: { xs: 0.25, sm: 0.4 },
              boxShadow: 'none',
              fontSize: { xs: '0.65rem', sm: '0.7rem' },
              minHeight: { xs: '28px', sm: 'auto' },
              minWidth: { xs: '70px', sm: 'auto' },
              borderWidth: 2,
              '&:hover': {
                boxShadow: { xs: 1, sm: 2 },
                borderWidth: 2
              }
            }}
          >
            {t('flightCard.select') || 'Select'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default FlightCardNew;