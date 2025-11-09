import { Box, Card, CardContent, Typography, Chip, Button, Divider, Avatar, useMediaQuery, useTheme } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { setSelectedFlight, fetchFareQuote } from "../../redux/slices/bookingSlice";
import { setSelectedOutboundFlight, setSelectedReturnFlight, setCurrentStep, resetSearch } from "../../redux/slices/flightSearchSlice";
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
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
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

          // Call fare-quote API if traceId and both flights are available
      // if (traceId && selectedOutboundFlight && flight) {
      //   dispatch(fetchFareQuote({
      //     traceId,
      //     resultIndexOutbound: selectedOutboundFlight.resultIndex,
      //     resultIndexInbound: flight.resultIndex
      //   })).unwrap().catch((error) => {
      //     console.error("Failed to fetch fare quote:", error);
      //   });
      // } 

      navigate("/booking");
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
        boxShadow: 'none', 
        borderRadius: 2,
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
      <CardContent sx={{ p: 1.5 }}>
        {/* Airline Logo Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
          <Avatar
            src={primaryCarrierLogo}
            alt={firstLeg.carrierName}
            sx={{ 
              width: 32, 
              height: 32,
              bgcolor: 'background.default',
              border: 1,
              borderColor: 'divider',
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
            <AirplanemodeActiveIcon sx={{ fontSize: 18, color: 'info.main' }} />
          </Avatar>
          <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.85rem' }}>
            {firstLeg.carrierName}
          </Typography>
        </Box>

        {/* Header: Flight Route */}
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          mb: 1,
          flexDirection: { xs: 'column', sm: 'row' },
          gap: { xs: 1.5, sm: 0 }
        }}>
          {/* Departure */}
          <Box sx={{ 
            textAlign: { xs: 'left', sm: 'center' }, 
            flex: { xs: '1 1 100%', sm: 1 },
            width: { xs: '100%', sm: 'auto' },
            display: { xs: 'flex', sm: 'block' },
            justifyContent: { xs: 'space-between', sm: 'center' },
            alignItems: { xs: 'center', sm: 'flex-start' }
          }}>
            <Box>
              <Typography variant="h6" sx={{ 
                fontWeight: 600, 
                fontSize: { xs: '0.9rem', sm: '1rem' }, 
                mb: 0.15 
              }}>
                {firstLeg.departureCityName ? `${firstLeg.departureCityName} (${firstLeg.departureAirport})` : firstLeg.departureAirport}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', sm: '0.8rem' } }}>
                {formatTime24(firstLeg.departureDateTime)}
              </Typography>
            </Box>
            {/* Mobile: Show duration here */}
            <Box sx={{ display: { xs: 'flex', sm: 'none' }, alignItems: 'center', gap: 0.5 }}>
              <FlightTakeoffIcon sx={{ color: 'info.main', fontSize: '14px' }} />
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 500 }}>
                {totalDuration}
              </Typography>
              <FlightLandIcon sx={{ color: 'info.main', fontSize: '14px' }} />
            </Box>
          </Box>
          
          {/* Flight Path - Desktop only */}
          <Box sx={{ 
            display: { xs: 'none', sm: 'flex' }, 
            alignItems: 'center', 
            flex: 2, 
            px: 1 
          }}>
            <Box sx={{ flex: 1, height: '1px', bgcolor: 'divider' }} />
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 0.5, 
              px: 0.75,
              py: 0.2,
              bgcolor: 'grey.50',
              borderRadius: 1.5,
              mx: 0.5
            }}>
              <FlightTakeoffIcon sx={{ color: 'info.main', fontSize: '14px' }} />
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 500 }}>
                {totalDuration}
              </Typography>
              <FlightLandIcon sx={{ color: 'info.main', fontSize: '14px' }} />
            </Box>
            <Box sx={{ flex: 1, height: '1px', bgcolor: 'divider' }} />
          </Box>

          {/* Arrival */}
          <Box sx={{ 
            textAlign: { xs: 'left', sm: 'center' }, 
            flex: { xs: '1 1 100%', sm: 1 },
            width: { xs: '100%', sm: 'auto' }
          }}>
            <Typography variant="h6" sx={{ 
              fontWeight: 600, 
              fontSize: { xs: '0.9rem', sm: '1rem' }, 
              mb: 0.15 
            }}>
              {lastLeg.arrivalCityName ? `${lastLeg.arrivalCityName} (${lastLeg.arrivalAirport})` : lastLeg.arrivalAirport}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', sm: '0.8rem' } }}>
              {formatTime24(lastLeg.arrivalDateTime)}
            </Typography>
          </Box>
        </Box>

        {/* Layover Information */}
        {flightLegs.length > 1 && flightLegs.some((leg: any) => leg.layoverDuration) && (
          <Box sx={{ mb: 1, mt: 1 }}>
            {flightLegs.map((leg: any, index: number) => {
              // Show layover information after each leg except the last one
              if (leg.layoverDuration && index < flightLegs.length - 1) {
                return (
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
                      bgcolor: 'grey.50',
                      borderRadius: 1,
                      border: 1,
                      borderColor: 'divider'
                    }}
                  >
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                      <strong>{t('checkBooking.layover')}:</strong> {leg.layoverDuration} {t('checkBooking.at')} {leg.arrivalCityName ? `${leg.arrivalCityName} (${leg.arrivalAirport})` : leg.arrivalAirport}
                    </Typography>
                  </Box>
                );
              }
              return null;
            })}
          </Box>
        )}

        <Divider sx={{ mb: 1 }} />

        {/* Footer: Flight Info & Price */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          flexDirection: { xs: 'column', sm: 'row' },
          gap: { xs: 1.5, sm: 1 },
          alignItems: { xs: 'stretch', sm: 'center' }
        }}>
          {/* Flight Info */}
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1,
            flexWrap: 'wrap',
            justifyContent: { xs: 'center', sm: 'flex-start' }
          }}>
            <Chip 
              label={stops === 0 ? t('flightCard.nonStop') : `${stops} ${stops === 1 ? t('flightCard.stop') : t('flightCard.stops')}`}
              size="small" 
              color={stops === 0 ? 'success' : 'warning'}
              variant={stops === 0 ? 'filled' : 'outlined'}
              sx={{ fontSize: { xs: '0.65rem', sm: '0.7rem' }, height: { xs: '18px', sm: '20px' } }}
            />
            
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', sm: '0.8rem' } }}>
              {firstLeg.seatsAvailable} {t('sortFilter.seatsAvailable').toLowerCase()}
            </Typography>
          </Box>

          {/* Price & Select Button */}
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1,
            justifyContent: { xs: 'space-between', sm: 'flex-end' },
            width: { xs: '100%', sm: 'auto' },
            flexDirection: { xs: 'row', sm: 'row' }
          }}>
            <Typography variant="h6" sx={{ 
              color: 'info.main', 
              fontWeight: 700, 
              fontSize: { xs: '1rem', sm: '1.1rem' }
            }}>
              {flight.currency} {flight.publishedFare}
            </Typography>
            <Button
              variant="contained"
              onClick={handleSelectFlight}
              endIcon={<ArrowForwardIcon sx={{ display: { xs: 'none', sm: 'block' } }} />}
              size="small"
              sx={{
                borderRadius: 1.5,
                textTransform: 'none',
                fontWeight: 600,
                px: { xs: 2, sm: 1.5 },
                py: 0.5,
                boxShadow: 'none',
                fontSize: { xs: '0.75rem', sm: '0.8rem' },
                minWidth: { xs: 'auto', sm: 'auto' },
                flex: { xs: '1 1 auto', sm: '0 0 auto' },
                '&:hover': {
                  boxShadow: 2
                }
              }}
            >
              {t('flightCard.select') || 'Select'}
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default FlightCard;