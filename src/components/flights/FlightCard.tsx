import { Box, Card, CardContent, Typography, Chip, Button, Divider, Avatar } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { setSelectedFlight, fetchFareQuote } from "../../redux/slices/bookingSlice";
import { setSelectedOutboundFlight, setSelectedReturnFlight, setCurrentStep } from "../../redux/slices/flightSearchSlice";
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AirplanemodeActiveIcon from '@mui/icons-material/AirplanemodeActive';
import { getAirlineLogo, extractCarrierCode } from "../../utils/airlineLogos";
import { formatTime24 } from "../../utils/dateFormatter";
import { useTranslation } from "react-i18next";
import type { TBOFlight } from "../../types/flightTypes";

interface FlightCardProps {
  flight: TBOFlight;
  flightType?: 'outbound' | 'return';
}

function FlightCard({ flight, flightType = 'outbound' }: FlightCardProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { params, selectedOutboundFlight, selectedReturnFlight, traceId } = useAppSelector((state) => state.flightSearch);

  const handleSelectFlight = () => {
    if (flightType === 'outbound') {
      // Select outbound flight and move to return step
      dispatch(setSelectedOutboundFlight(flight));
      
      // Check if this is a round trip (has return date)
      if (params.returnDate) {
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
      if (traceId && flight) {
        dispatch(fetchFareQuote({
          traceId,
          resultIndexOutbound: flight.resultIndex,
        })).unwrap().catch((error) => {
          console.error("Failed to fetch fare quote:", error);
        });
      }
        navigate("/booking");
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

          // Call fare-quote API if traceId and both flights are available
      if (traceId && selectedOutboundFlight && flight) {
        dispatch(fetchFareQuote({
          traceId,
          resultIndexOutbound: selectedOutboundFlight.resultIndex,
          resultIndexInbound: flight.resultIndex
        })).unwrap().catch((error) => {
          console.error("Failed to fetch fare quote:", error);
        });
      
      navigate("/booking");
    }

 
      }
  };

  // Get flight legs for display
  const flightLegs = flight.flightLegs;
  if (!flightLegs || flightLegs.length === 0) return null;

  const firstLeg = flightLegs[0];
  const lastLeg = flightLegs[flightLegs.length - 1];
  
  // Extract carrier code from the first leg
  const primaryCarrierCode = extractCarrierCode(firstLeg.carrierCode || firstLeg.carrierName || '');
  const primaryCarrierLogo = getAirlineLogo(primaryCarrierCode);

  // Calculate total duration from first leg
  const totalDuration = firstLeg.duration;
  const stops = flightLegs.length - 1;

  return (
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
            imgProps={{
              onError: (e: any) => {
                e.target.style.display = 'none';
                e.target.parentElement.style.display = 'flex';
                e.target.parentElement.style.alignItems = 'center';
                e.target.parentElement.style.justifyContent = 'center';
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
              {firstLeg.departureAirport}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
              {formatTime24(firstLeg.departureDateTime)}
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
                {totalDuration}
              </Typography>
              <FlightLandIcon sx={{ color: '#1976d2', fontSize: '14px' }} />
            </Box>
            <Box sx={{ flex: 1, height: '1px', bgcolor: '#e0e0e0' }} />
          </Box>

          {/* Arrival */}
          <Box sx={{ textAlign: 'center', flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem', mb: 0.15 }}>
              {lastLeg.arrivalAirport}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
              {formatTime24(lastLeg.arrivalDateTime)}
            </Typography>
          </Box>
        </Box>

        {/* Flight Details */}
        {/* <Box sx={{ mb: 1 }}>
          {trip.legs.map((leg: any, index: number) => {
            // const legCarrierCode = extractCarrierCode(leg.carrierCode || leg.carrierName || '');
            // const legCarrierLogo = getAirlineLogo(legCarrierCode);
            
            return (
              <Box key={index} sx={{ mb: 0.3, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.75 }}>
                <Avatar
                  src={legCarrierLogo}
                  alt={leg.carrierName}
                  sx={{ 
                    width: 20, 
                    height: 20,
                    bgcolor: 'white',
                    border: '1px solid #e0e0e0',
                    '& img': {
                      objectFit: 'contain',
                      padding: '1px'
                    }
                  }}
                  imgProps={{
                    onError: (e: any) => {
                      e.target.style.display = 'none';
                    }
                  }}
                >
                  <AirplanemodeActiveIcon sx={{ fontSize: 10, color: '#1976d2' }} />
                </Avatar>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem', flex: 1 }}>
                  <strong>{leg.carrierName} {leg.flightNumber}</strong> • {leg.aircraft}
                </Typography>
                {leg.layoverAfter && (
                  <Chip 
                    label={`Layover: ${leg.layoverAfter}`} 
                    size="small" 
                    variant="outlined"
                    sx={{ ml: 1, fontSize: '0.65rem', height: '18px' }}
                  />
                )}
              </Box>
            );
          })}
        </Box> */}

        <Divider sx={{ mb: 1 }} />

        {/* Footer: Flight Info & Price */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Flight Info */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {flightLegs.map((leg: any, index: number) => (
                leg.layoverDuration && (
                  <Chip 
                    key={index}
                    label={`${t('checkBooking.layover')}: ${leg.layoverDuration}`} 
                    size="small" 
                    variant="outlined"
                    sx={{ ml: 0.5, fontSize: '0.65rem', height: '18px' }}
                  />
                )
              ))}
            </Box>
            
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

          {/* Price & Select Button */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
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
        </Box>
      </CardContent>
    </Card>
  );
}

export default FlightCard;