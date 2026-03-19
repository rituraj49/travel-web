import { Box, Card, CardContent, Typography, Chip, Button, Divider, Avatar } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../redux/store/hooks";
import { setSelectedFlight } from "../../redux/slices/bookingSlice";
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import AirplanemodeActiveIcon from '@mui/icons-material/AirplanemodeActive';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AirlineSeatReclineNormalIcon from '@mui/icons-material/AirlineSeatReclineNormal';
import EastIcon from '@mui/icons-material/East';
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

  // // Get the first trip for display
  // // const trip = flight.trips?.[0];
  // if (!trip) return null;

  // const firstLeg = trip.legs[0];
  // const lastLeg = trip.legs[trip.legs.length - 1];

  // // Extract carrier code from the first leg
  // const primaryCarrierCode = extractCarrierCode(firstLeg.carrierCode || firstLeg.carrierName || '');
  // const primaryCarrierLogo = getAirlineLogo(primaryCarrierCode);

  // const isNonStop = trip.stops === 0;

  return (
    <Card
      sx={{
        mb: 1.5,
        borderRadius: '16px',
        border: '1px solid #F0F0F0',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        transition: 'all 0.22s ease-in-out',
        background: '#fff',
        overflow: 'visible',
        '&:hover': {
          boxShadow: '0 8px 28px rgba(0,0,0,0.11)',
          transform: 'translateY(-2px)',
          borderColor: '#EF7722',
        }
      }}
    >
      <CardContent sx={{ p: { xs: 2, md: 2.5 }, '&:last-child': { pb: { xs: 2, md: 2.5 } } }}>
        {flight.trips.map((trip: any) => {

          const firstLeg = trip.legs[0];
          const lastLeg = trip.legs[trip.legs.length - 1];

          // Extract carrier code from the first leg
          const primaryCarrierCode = extractCarrierCode(firstLeg.carrierCode || firstLeg.carrierName || '');
          const primaryCarrierLogo = getAirlineLogo(primaryCarrierCode);

          const isNonStop = trip.stops === 0;
          return (
            <Box sx={{ display: 'flex', alignItems: 'stretch', gap: 2 }}>

              {/* LEFT SECTION — Airline + Route */}
              <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>

                {/* Airline Info Row — show all unique carriers */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
                  <Avatar
                    src={primaryCarrierLogo}
                    alt={firstLeg.carrierName}
                    sx={{
                      width: 40,
                      height: 40,
                      bgcolor: '#F8F9FA',
                      border: '1.5px solid #EBEBEB',
                      borderRadius: '10px',
                      '& img': {
                        objectFit: 'contain',
                        padding: '4px',
                      }
                    }}
                    imgProps={{
                      onError: (e: any) => {
                        e.target.style.display = 'none';
                      }
                    }}
                  >
                    <AirplanemodeActiveIcon sx={{ fontSize: 20, color: '#EF7722' }} />
                  </Avatar>
                  <Box>
                    {/* <Typography sx={{ fontWeight: 700, fontSize: '0.88rem', color: '#1a1a2e', lineHeight: 1.2 }}>
                    {firstLeg.carrierName}
                  </Typography>
                  <Typography sx={{ fontSize: '0.72rem', color: '#9E9E9E', fontWeight: 500 }}>
                    {trip.legs.map((leg: any) => leg.flightNumber).filter(Boolean).join(' → ')}
                  </Typography> */}
                  </Box>
                </Box>

                {/* ALL LEGS — iterate every segment */}
                {/* {trip.legs.map((leg: any, legIndex: number) => ( */}
                <Box >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 } }}>

                    {/* Departure */}
                    <Box sx={{ textAlign: 'center', minWidth: 64 }}>
                      <Typography
                        sx={{
                          fontWeight: 800,
                          fontSize: { xs: '1.35rem', md: '1.55rem' },
                          color: '#1a1a2e',
                          lineHeight: 1,
                          letterSpacing: '-0.5px'
                        }}
                      >
                        {formatTime24(firstLeg.departureDateTime)}
                      </Typography>
                      <Typography sx={{ fontSize: '0.72rem', color: '#9E9E9E', fontWeight: 600, mt: 0.25, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        {firstLeg.departureAirport}
                      </Typography>
                    </Box>

                    {/* Duration / Timeline */}
                    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.4 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <AccessTimeIcon sx={{ fontSize: 12, color: '#AAAAAA' }} />
                        <Typography sx={{ fontSize: '0.7rem', fontWeight: 600, color: '#AAAAAA' }}>
                          {trip.totalFlightDuration}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', gap: 0.5 }}>
                        <Box sx={{ height: '2px', flex: 1, background: 'linear-gradient(90deg, #E0E0E0 60%, transparent)', borderRadius: '2px' }} />
                        <Box
                          sx={{
                            width: 28, height: 28,
                            borderRadius: '50%',
                            bgcolor: '#FFF5EE',
                            border: '1.5px solid #EF7722',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <FlightTakeoffIcon sx={{ fontSize: 13, color: '#EF7722' }} />
                        </Box>
                        <Box sx={{ height: '2px', flex: 1, background: 'linear-gradient(90deg, transparent, #E0E0E0 40%)', borderRadius: '2px' }} />
                      </Box>
                      {/* Leg label */}
                      {/* {trip.legs.length === 1 ? (
                        <Chip
                          label={t('flightCard.nonStop')}
                          size="small"
                          sx={{
                            height: '18px', fontSize: '0.63rem', fontWeight: 700, letterSpacing: '0.02em',
                            bgcolor: '#E8F5E9', color: '#2E7D32', border: '1px solid #A5D6A7',
                            px: 0.5, '& .MuiChip-label': { px: 0.75 },
                          }}
                        />
                      ) : (
                        <Typography sx={{ fontSize: '0.6rem', fontWeight: 600, color: '#9E9E9E' }}>
                          Leg {legIndex + 1} of {trip.legs.length}
                        </Typography>
                      )} */}
                    </Box>

                    {/* Arrival */}
                    <Box sx={{ textAlign: 'center', minWidth: 64 }}>
                      <Typography
                        sx={{
                          fontWeight: 800,
                          fontSize: { xs: '1.35rem', md: '1.55rem' },
                          color: '#1a1a2e',
                          lineHeight: 1,
                          letterSpacing: '-0.5px'
                        }}
                      >
                        {formatTime24(lastLeg.arrivalDateTime)}
                      </Typography>
                      <Typography sx={{ fontSize: '0.72rem', color: '#9E9E9E', fontWeight: 600, mt: 0.25, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        {lastLeg.arrivalAirport}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Layover indicator between legs */}
                  {trip.totalLayoverDuration && (
                    <Box sx={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1,
                      my: 0.75, py: 0.5, mx: 'auto', maxWidth: '80%',
                      borderTop: '1px dashed #E0E0E0', borderBottom: '1px dashed #E0E0E0',
                    }}>
                      <AccessTimeIcon sx={{ fontSize: 11, color: '#E65100' }} />
                      <Typography sx={{ fontSize: '0.68rem', fontWeight: 600, color: '#E65100' }}>
                        {t('checkBooking.layover')}: {trip.totalLayoverDuration} in {lastLeg.arrivalAirport}
                      </Typography>
                    </Box>
                  )}
                </Box>
                {/* ))} */}

                {/* Tags Row */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap', mt: 0.25 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                    <AirlineSeatReclineNormalIcon sx={{ fontSize: 13, color: '#9E9E9E' }} />
                    <Typography sx={{ fontSize: '0.72rem', color: '#9E9E9E', fontWeight: 500 }}>
                      {flight.seatsAvailable} {t('sortFilter.seatsAvailable').toLowerCase()}
                    </Typography>
                  </Box>
                  <Chip
                    label={isNonStop ? t('flightCard.nonStop') : `${trip.stops} ${trip.stops === 1 ? t('flightCard.stop') : t('flightCard.stops')}`}
                    size="small"
                    sx={{
                      height: '18px', fontSize: '0.63rem', fontWeight: 700, letterSpacing: '0.02em',
                      bgcolor: isNonStop ? '#E8F5E9' : '#FFF8E1',
                      color: isNonStop ? '#2E7D32' : '#E65100',
                      border: `1px solid ${isNonStop ? '#A5D6A7' : '#FFCC80'}`,
                      px: 0.5, '& .MuiChip-label': { px: 0.75 },
                    }}
                  />
                </Box>
              </Box>

              {/* RIGHT SECTION — Price + CTA */}
            </Box>
          )
        })}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: { xs: 110, md: 130 },
            pl: 2,
            borderLeft: '1.5px solid #F0F0F0',
          }}
        >
          <Typography sx={{ fontSize: '0.65rem', color: '#AAAAAA', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', mb: 0.25 }}>
            {flight.currencyCode}
          </Typography>
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: { xs: '1.45rem', md: '1.65rem' },
              color: '#EF7722',
              lineHeight: 1,
              letterSpacing: '-1px',
            }}
          >
            {Number(flight.totalPrice).toLocaleString()}
          </Typography>
          <Typography sx={{ fontSize: '0.65rem', color: '#AAAAAA', fontWeight: 500, mt: 0.25, mb: 1.5 }}>
            per person
          </Typography>
          <Button
            variant="contained"
            onClick={handleSelectFlight}
            endIcon={<EastIcon sx={{ fontSize: '14px !important' }} />}
            sx={{
              borderRadius: '24px',
              bgcolor: '#EF7722',
              color: '#fff',
              fontWeight: 700,
              fontSize: '0.75rem',
              px: 2,
              py: 0.85,
              textTransform: 'none',
              boxShadow: '0 4px 12px rgba(239,119,34,0.25)',
              whiteSpace: 'nowrap',
              '&:hover': {
                bgcolor: '#D65A0A',
                boxShadow: '0 6px 18px rgba(239,119,34,0.35)',
                transform: 'translateY(-1px)',
              },
            }}
          >
            {t('flightCard.selectFlight')}
          </Button>
        </Box>

      </CardContent>
    </Card>
  );
}

export default FlightCard;