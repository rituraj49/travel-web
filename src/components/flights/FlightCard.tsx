import { Box, Card, Typography, Button, Avatar, Divider, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../redux/store/hooks";
import { setSelectedFlight } from "../../redux/slices/bookingSlice";
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import AirlineSeatReclineNormalIcon from '@mui/icons-material/AirlineSeatReclineNormal';
import { getAirlineLogo, extractCarrierCode } from "../../utils/airlineLogos";
import { formatTime24 } from "../../utils/dateFormatter";
import { useTranslation } from "react-i18next";

interface FlightCardProps {
  flight: any;
}

function FlightCard({ flight }: FlightCardProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleSelectFlight = () => {
    dispatch(setSelectedFlight(flight));
    navigate("/booking");
  };

  if (!flight || !flight.trips) return null;

  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: '16px',
        border: '1px solid #EAEAEA',
        boxShadow: '0 4px 15px rgba(239, 119, 34, 0.04)',
        background: '#FFFFFF',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        overflow: 'hidden',
        transition: 'all 0.2s',
        '&:hover': {
          boxShadow: '0 8px 25px rgba(239, 119, 34, 0.15)',
          borderColor: '#EF7722',
          transform: 'translateY(-2px)'
        }
      }}
    >
      <Box sx={{ flex: 1, p: { xs: 1.5, md: 2 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {flight.trips.map((trip: any, index: number) => {
          const firstLeg = trip.legs[0];
          const lastLeg = trip.legs[trip.legs.length - 1];
          const primaryCarrierCode = extractCarrierCode(firstLeg.carrierCode || firstLeg.carrierName || '');
          const primaryCarrierLogo = getAirlineLogo(primaryCarrierCode);
          const isNonStop = trip.stops === 0;

          return (
            <Box key={index} sx={{ mb: index !== flight.trips.length - 1 ? 2 : 0 }}>
              {index !== 0 && <Divider sx={{ my: 1.5, borderStyle: 'dashed', borderColor: '#F0F0F0' }} />}
              
              <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: { xs: 1.5, sm: 2 } }}>
                
                {/* 1. Airline */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: { xs: '100%', sm: '130px' } }}>
                  <Avatar
                    src={primaryCarrierLogo}
                    alt={firstLeg.carrierName}
                    sx={{
                      width: 28, height: 28, bgcolor: 'transparent',
                      border: '1px solid #F0F0F0', borderRadius: '6px',
                      '& img': { objectFit: 'contain', p: 0.3 }
                    }}
                    imgProps={{ onError: (e: any) => { e.target.style.display = 'none'; } }}
                  />
                  <Box>
                    <Typography sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#111', lineHeight: 1.1 }}>
                      {firstLeg.carrierName}
                    </Typography>
                    <Typography sx={{ fontSize: '0.6rem', color: '#888', mt: 0.2, fontWeight: 700 }}>
                      {trip.legs.map((leg: any) => leg.flightNumber).filter(Boolean).join(', ')}
                    </Typography>
                  </Box>
                </Box>

                {/* 2. Timeline Strip */}
                <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', minWidth: '220px', gap: 1.5 }}>
                  {/* Departure */}
                  <Box sx={{ textAlign: 'right', minWidth: '45px' }}>
                    <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: '#111', lineHeight: 1 }}>
                      {formatTime24(firstLeg.departureDateTime)}
                    </Typography>
                    <Typography sx={{ fontSize: '0.7rem', color: '#666', fontWeight: 700, mt: 0.2 }}>
                      {firstLeg.departureAirport}
                    </Typography>
                  </Box>

                  {/* Route Line */}
                  <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Typography sx={{ fontSize: '0.6rem', fontWeight: 800, color: '#999', mb: 0.2 }}>
                      {trip.totalFlightDuration}
                    </Typography>
                    <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ height: '2px', flex: 1, bgcolor: '#F0F0F0' }} />
                      <FlightTakeoffIcon sx={{ color: '#EF7722', fontSize: 14, mx: 0.5 }} />
                      <Box sx={{ height: '2px', flex: 1, bgcolor: '#F0F0F0' }} />
                    </Box>
                  </Box>

                  {/* Arrival */}
                  <Box sx={{ textAlign: 'left', minWidth: '45px' }}>
                    <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: '#111', lineHeight: 1 }}>
                      {formatTime24(lastLeg.arrivalDateTime)}
                    </Typography>
                    <Typography sx={{ fontSize: '0.7rem', color: '#666', fontWeight: 700, mt: 0.2 }}>
                      {lastLeg.arrivalAirport}
                    </Typography>
                  </Box>
                </Box>

                {/* 3. Badges */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, width: { xs: '100%', sm: 'auto' }, justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
                  <Chip
                    label={isNonStop ? 'Direct' : `${trip.stops} Stop${trip.stops > 1 ? 's' : ''}`}
                    size="small"
                    sx={{
                      height: '20px', fontSize: '0.65rem', fontWeight: 800,
                      bgcolor: isNonStop ? '#EDF7ED' : '#FFF4E5',
                      color: isNonStop ? '#2E7D32' : '#E65100',
                      borderRadius: '4px',
                      '& .MuiChip-label': { px: 1 }
                    }}
                  />
                  {trip.totalLayoverDuration && (
                    <Typography sx={{ fontSize: '0.65rem', fontWeight: 700, color: '#E65100' }}>
                      • {trip.totalLayoverDuration} layover
                    </Typography>
                  )}
                </Box>
                
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Right Block: Price Accented */}
      <Box sx={{
        width: { xs: '100%', md: '170px' },
        bgcolor: '#FFF5F0', // Very light brand orange accent
        p: { xs: 1.5, md: 2 },
        display: 'flex',
        flexDirection: { xs: 'row', md: 'column' },
        justifyContent: 'space-between',
        alignItems: 'center',
        borderLeft: { xs: 'none', md: '1px solid #FFEBE0' },
        borderTop: { xs: '1px solid #FFEBE0', md: 'none' }
      }}>
        <Box sx={{ textAlign: { xs: 'left', md: 'center' }, width: '100%' }}>
          <Typography sx={{ fontSize: '0.65rem', color: '#EF7722', fontWeight: 800, textTransform: 'uppercase', mb: 0.2, display: { xs: 'none', md: 'block' } }}>
            Total
          </Typography>
          <Typography sx={{ fontWeight: 900, fontSize: '1.4rem', color: '#b94b00', lineHeight: 1, letterSpacing: '-0.5px' }}>
            {flight.currencyCode} {Number(flight.totalPrice).toLocaleString()}
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4, mt: { xs: 0, md: 1.5 }, justifyContent: { xs: 'flex-start', md: 'center' } }}>
            <AirlineSeatReclineNormalIcon sx={{ fontSize: 13, color: '#b94b00' }} />
            <Typography sx={{ fontSize: '0.65rem', fontWeight: 700, color: '#b94b00' }}>
              {flight.seatsAvailable} seats left
            </Typography>
          </Box>
        </Box>

        <Button
          variant="contained"
          fullWidth
          onClick={handleSelectFlight}
          sx={{
            bgcolor: '#EF7722',
            color: '#FFFFFF',
            borderRadius: '8px',
            py: 0.8,
            mt: { xs: 0, md: 2 },
            fontSize: '0.8rem',
            fontWeight: 800,
            textTransform: 'none',
            boxShadow: 'none',
            minWidth: { xs: '100px', md: '100%' },
            transition: 'all 0.2s',
            '&:hover': {
              bgcolor: '#D65A0A',
              boxShadow: '0 4px 10px rgba(239,119,34,0.3)',
              transform: 'translateY(-1px)'
            }
          }}
        >
          {t('flightCard.selectFlight')}
        </Button>
      </Box>
    </Card>
  );
}

export default FlightCard;