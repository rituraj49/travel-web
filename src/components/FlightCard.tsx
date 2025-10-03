import { Box, Card, CardContent, Typography, Chip, Divider } from "@mui/material";
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

interface FlightCardProps {
  flight: any;
}

function FlightCard({ flight }: FlightCardProps) {
  const trip = flight.trips[0];
  const firstLeg = trip.legs[0];
  const lastLeg = trip.legs[trip.legs.length - 1];

  return (
    <Card sx={{ mb: 2, boxShadow: 2, borderRadius: 2 }}>
      <CardContent>
        {/* Header with price and basic info */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h6" sx={{ color: '#EF7722', fontWeight: 'bold' }}>
              {flight.currencyCode} {flight.totalPrice}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {flight.seatsAvailable} seats available
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Chip 
              label={`${trip.stops} stop${trip.stops !== 1 ? 's' : ''}`} 
              size="small" 
              color={trip.stops === 0 ? 'success' : 'warning'}
            />
            <Typography variant="body2" sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AccessTimeIcon sx={{ fontSize: 16 }} />
              {trip.totalFlightDuration}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Flight route */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ textAlign: 'center', flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              {firstLeg.departureAirport}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {new Date(firstLeg.departureDateTime).toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {new Date(firstLeg.departureDateTime).toLocaleDateString()}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', flex: 2, px: 2 }}>
            <Box sx={{ flex: 1, height: '1px', bgcolor: '#ddd' }} />
            <FlightTakeoffIcon sx={{ mx: 1, color: '#EF7722' }} />
            <Typography variant="caption" sx={{ mx: 1, color: '#666' }}>
              {trip.totalFlightDuration}
            </Typography>
            <FlightLandIcon sx={{ mx: 1, color: '#EF7722' }} />
            <Box sx={{ flex: 1, height: '1px', bgcolor: '#ddd' }} />
          </Box>

          <Box sx={{ textAlign: 'center', flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              {lastLeg.arrivalAirport}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {new Date(lastLeg.arrivalDateTime).toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {new Date(lastLeg.arrivalDateTime).toLocaleDateString()}
            </Typography>
          </Box>
        </Box>

        {/* Flight details */}
        <Box sx={{ bgcolor: '#f5f5f5', p: 2, borderRadius: 1 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
            Flight Details
          </Typography>
          {trip.legs.map((leg: any, index: number) => (
            <Box key={index} sx={{ mb: 1 }}>
              <Typography variant="body2">
                <strong>{leg.carrierName} {leg.flightNumber}</strong> • {leg.aircraft}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {leg.departureAirport} → {leg.arrivalAirport} • {leg.duration}
                {leg.layoverAfter && ` • Layover: ${leg.layoverAfter}`}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Select button */}
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Chip 
            label="Select Flight" 
            sx={{ 
              bgcolor: '#EF7722', 
              color: 'white',
              '&:hover': { bgcolor: '#D65A0A' },
              cursor: 'pointer'
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
}

export default FlightCard;
