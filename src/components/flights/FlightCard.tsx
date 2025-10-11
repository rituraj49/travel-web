import { Box, Card, CardContent, Typography, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { setSelectedFlight } from "../../redux/slices/bookingSlice";
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

interface FlightCardProps {
  flight: any;
}

function FlightCard({ flight }: FlightCardProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  // const trip = flight.trips[0];
  // const firstLeg = trip.legs[0];
  // const lastLeg = trip.legs[trip.legs.length - 1];

  const handleSelectFlight = () => {
    dispatch(setSelectedFlight(flight));
    // dispatch(setPassengersCount(params.adults + params.children + params.infants));
    navigate("/booking");
  };

  return (
    <Card sx={{ mb: 1, boxShadow: 1, borderRadius: 1 }}>
      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
        {/* Top: Destinations */}
         {
            flight.trips && flight.trips.length > 0 && flight.trips.map((trip: any, index: number) => {
              const firstLeg = trip.legs[0];
              const lastLeg = trip.legs[trip.legs.length - 1];
              return (
              <>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                  <Box sx={{ textAlign: 'center', flex: 1 }}>
                    <Typography variant="body1" sx={{ fontWeight: 'bold', fontSize: '0.9rem', lineHeight: 1 }}>
                      {firstLeg.departureAirport}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem', lineHeight: 1 }}>
                      {new Date(firstLeg.departureDateTime).toLocaleTimeString('en-US', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', flex: 2, px: 1 }}>
                    <Box sx={{ flex: 1, height: '1px', bgcolor: '#ddd' }} />
                    <FlightTakeoffIcon sx={{ mx: 0.25, color: '#EF7722', fontSize: '14px' }} />
                    <Typography variant="caption" sx={{ mx: 0.25, color: '#666', fontSize: '0.65rem' }}>
                      {trip.totalFlightDuration}
                    </Typography>
                    <FlightLandIcon sx={{ mx: 0.25, color: '#EF7722', fontSize: '14px' }} />
                    <Box sx={{ flex: 1, height: '1px', bgcolor: '#ddd' }} />
                  </Box>

                  <Box sx={{ textAlign: 'center', flex: 1 }}>
                    <Typography variant="body1" sx={{ fontWeight: 'bold', fontSize: '0.9rem', lineHeight: 1 }}>
                      {lastLeg.arrivalAirport}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem', lineHeight: 1 }}>
                      {new Date(lastLeg.arrivalDateTime).toLocaleTimeString('en-US', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </Typography>
                  </Box>
                </Box>

                {/* Middle: Aircraft details */}
                <Box sx={{ mb: 0.5 }}>
                  {trip.legs.map((leg: any, index: number) => (
                    <Typography key={index} variant="caption" sx={{ display: 'block', fontSize: '0.65rem', lineHeight: 1.2, color: 'text.secondary' }}>
                      <strong>{leg.carrierName} {leg.flightNumber}</strong> • {leg.aircraft}
                      {leg.layoverAfter && ` • Layover: ${leg.layoverAfter}`}
                    </Typography>
                  ))}
                </Box>

                {/* Bottom: Left side - seats, stops, duration | Right side - price and select button */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                      {flight.seatsAvailable} seats
                    </Typography>
                    <Chip 
                      label={`${trip.stops} stop${trip.stops !== 1 ? 's' : ''}`} 
                      size="small" 
                      color={trip.stops === 0 ? 'success' : 'warning'}
                      sx={{ fontSize: '0.65rem', height: '18px' }}
                    />
                    <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.25, fontSize: '0.7rem' }}>
                      <AccessTimeIcon sx={{ fontSize: 12 }} />
                      {trip.totalFlightDuration}
                    </Typography>
                  </Box>
                </Box>
              </>
            )})
          }
          <Box sx={{ display: 'flex', alignItems: 'flex-end', mr: 0, gap: 1 }}>
            <Typography variant="h6" sx={{ color: '#EF7722', fontWeight: 'bold', fontSize: '0.9rem', lineHeight: 1 }}>
              {flight.currencyCode} {flight.totalPrice}
            </Typography>
            <Chip 
              label="Select" 
              size="small"
              onClick={handleSelectFlight}
              sx={{ 
                bgcolor: '#EF7722', 
                color: 'white',
                '&:hover': { bgcolor: '#D65A0A' },
                cursor: 'pointer',
                fontSize: '0.65rem',
                height: '20px'
              }}
            />
          </Box>
      </CardContent>
    </Card>
  );
}

export default FlightCard;