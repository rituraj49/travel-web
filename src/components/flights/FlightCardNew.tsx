import { Box, Card, CardContent, Typography, Chip, Button, Divider, Avatar, Stack, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { setSelectedFlight, fetchFareQuote } from "../../redux/slices/bookingSlice";
import { setSelectedOutboundFlight, setSelectedReturnFlight, setCurrentStep, resetSearch } from "../../redux/slices/flightSearchSlice";
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AirplanemodeActiveIcon from '@mui/icons-material/AirplanemodeActive';
import { getAirlineLogo, extractCarrierCode } from "../../utils/airlineLogos";
import { formatDateTime, formatDateWithWeekday, formatDurationString, formatTime24 } from "../../utils/dateFormatter";
import { useTranslation } from "react-i18next";
import type { TBOFlight } from "../../types/flightTypes";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ConnectingAirportsIcon from '@mui/icons-material/ConnectingAirports';
import { legsPerTrip } from "../../utils/bookingUtils";

interface FlightCardProps {
  flight: TBOFlight;
  flightType?: 'outbound' | 'return';
}

function FlightCardNew({ flight, flightType = 'outbound' }: FlightCardProps) {
  const { t } = useTranslation();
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
        mb: 1,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        borderRadius: 2,
        border: "1px solid #f0f0f0",
        transition: "all 0.2s ease-in-out",
        "&:hover": {
          boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
          transform: "translateY(-2px)"
        }
      }}
    >
      <CardContent sx={{ p: 1.5 }}>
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
            return (
              <Box key={tripIndex} sx={{ mb: tripIndex < Object.keys(tripsMap).length - 1 ? 2 : 0 }}>
                {/* Airline Logo Header */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                  <Avatar
                    src={primaryCarrierLogo}
                    alt={firstLeg.carrierName}
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: 'white',
                      border: '1px solid #e0e0e0',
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
                    <AirplanemodeActiveIcon sx={{ fontSize: 18, color: '#1976d2' }} />
                  </Avatar>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.85rem' }}>
                    {firstLeg.carrierName}
                  </Typography>
                </Box>

                {/* Header: Flight Route */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  {/* Departure */}
                  <Box sx={{ textAlign: 'center', flex: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem', mb: 0.15 }}>
                      {firstLeg.departureCityName ? `${firstLeg.departureCityName} (${firstLeg.departureAirport})` : firstLeg.departureAirport}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                      {formatDateWithWeekday(firstLeg.departureDateTime)}
                    </Typography>
                  </Box>

                  {/* Flight Path */}
                  <Box sx={{ display: 'flex', alignItems: 'center', flex: 2, px: 1 }}>
                    <Box sx={{ flex: 1, height: '1px', bgcolor: '#e0e0e0' }} />
                    <Box sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      px: 0.75,
                      py: 0.2,
                      bgcolor: '#f8f9fa',
                      borderRadius: 1.5,
                      mx: 0.5
                    }}>
                      <FlightTakeoffIcon sx={{ color: '#1976d2', fontSize: '14px' }} />
                      <Typography variant="caption" sx={{ color: '#666', fontSize: '0.7rem', fontWeight: 500 }}>
                        {formatDurationString(totalDuration)}
                      </Typography>
                      <FlightLandIcon sx={{ color: '#1976d2', fontSize: '14px' }} />
                    </Box>
                    <Box sx={{ flex: 1, height: '1px', bgcolor: '#e0e0e0' }} />
                  </Box>

                  {/* Arrival */}
                  <Box sx={{ textAlign: 'center', flex: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem', mb: 0.15 }}>
                      {lastLeg.arrivalCityName ? `${lastLeg.arrivalCityName} (${lastLeg.arrivalAirport})` : lastLeg.arrivalAirport}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                      {formatDateTime(lastLeg.arrivalDateTime)}
                    </Typography>
                  </Box>
                </Box>

                {/* Layover Information */}
                <Box sx={{ mb: 1, mt: 1 }}>
                  {/* {flightLegs.map((leg: any, index: number) => { */}
                  {
                    flightLegsPerTrip.map((leg: any, index: number) => {
                      return (
                        <Box key={index}>
                          {
                            leg.layoverDuration && index < flightLegsPerTrip.length - 1 && (
                              <Box
                                key={index}
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: 1,
                                  py: 0.75,
                                  px: 1,
                                  mb: 0.5,
                                  bgcolor: '#f8f9fa',
                                  borderRadius: 1,
                                  border: '1px solid #e0e0e0'
                                }}
                              >
                                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                                  <strong>{t('checkBooking.layover')}:</strong> {leg.layoverDuration} {t('checkBooking.at')} {leg.arrivalCityName ? `${leg.arrivalCityName} (${leg.arrivalAirport})` : leg.arrivalAirport}
                                </Typography>
                              </Box>
                            )
                          }
                        </Box>
                      )
                    })
                  }
                </Box>

                <Divider sx={{ mb: 1 }} />

                {/* Footer: Flight Info & Price */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {/* Flight Info */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>

                    <Chip
                      label={stops === 0 ? t('flightCard.nonStop') : `${stops} ${stops === 1 ? t('flightCard.stop') : t('flightCard.stops')}`}
                      size="small"
                      color={stops === 0 ? 'success' : 'warning'}
                      variant={stops === 0 ? 'filled' : 'outlined'}
                      sx={{ fontSize: '0.7rem', height: '20px' }}
                    />

                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                      {firstLeg.seatsAvailable} {t('sortFilter.seatsAvailable').toLowerCase()}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )
          })
        }

        {/* Price & Select Button */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between', mt: 2 }}>
          <Typography variant="h6" sx={{ color: '#1976d2', fontWeight: 700, fontSize: '1.1rem' }}>
            {flight.currency} {flight.publishedFare}
          </Typography>
          <Button
            variant="contained"
            onClick={handleSelectFlight}
            endIcon={<ArrowForwardIcon />}
            size="small"
            sx={{
              borderRadius: 1.5,
              textTransform: 'none',
              fontWeight: 600,
              px: 1.5,
              py: 0.5,
              boxShadow: 'none',
              fontSize: '0.8rem',
              '&:hover': {
                boxShadow: '0 2px 8px rgba(25, 118, 210, 0.3)'
              }
            }}
          >
            {flightType === 'outbound' ? t('flightCard.selectOutbound') : t('flightCard.selectReturn')}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default FlightCardNew;