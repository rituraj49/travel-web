import React from "react";
import { Typography, Box, Stack } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

interface ImportantNoticeProps {
  flight: any;
}

const ImportantNotice: React.FC<ImportantNoticeProps> = ({ flight }) => {
  const legs = flight.trips[0].legs;
  const fromAirport = legs[0].departureAirport;
  const toAirport = legs[legs.length - 1].arrivalAirport;
  const uniqueAirlines = [...new Set(legs.map((leg: any) => leg.carrierName).filter(Boolean))];
  const airline = uniqueAirlines.join(' / ') || "Airline";

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
        <InfoIcon sx={{ color: 'primary.main', fontSize: 28 }} />
        <Typography variant="h5" sx={{ fontWeight: 800, color: "text.primary", textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          Important Information
        </Typography>
      </Box>
      <Typography variant="body1" sx={{ color: "text.secondary", mb: 4, fontWeight: 500 }}>
        Please read all information carefully before your journey
      </Typography>

      <Stack spacing={4}>
        <Box>
          <Typography sx={{ fontWeight: 800, mb: 1, color: 'text.primary', fontSize: '1.05rem' }}>
            Your Flight Details
          </Typography>
          <Typography sx={{ color: "text.secondary", lineHeight: 1.6, fontWeight: 500 }}>
            Your flight with <Box component="span" sx={{ color: 'text.primary', fontWeight: 800 }}>{airline}</Box> departs from <Box component="span" sx={{ color: 'text.primary', fontWeight: 800 }}>{fromAirport}</Box> and arrives at <Box component="span" sx={{ color: 'text.primary', fontWeight: 800 }}>{toAirport}</Box>. Please confirm all transit points and connections before your journey.
          </Typography>
        </Box>

        <Box>
          <Typography sx={{ fontWeight: 800, mb: 1, color: 'text.primary', fontSize: '1.05rem' }}>
            Nearby Airport Notice
          </Typography>
          <Typography sx={{ color: "text.secondary", lineHeight: 1.6, fontWeight: 500 }}>
            • Departure from <Box component="span" sx={{ color: 'text.primary', fontWeight: 700 }}>{fromAirport}</Box>, near a major airport hub. Verify alternate route options.<br />
            • Arrival at <Box component="span" sx={{ color: 'text.primary', fontWeight: 700 }}>{toAirport}</Box>, which may differ from your originally searched airport. Confirm your final destination.
          </Typography>
        </Box>

        <Box>
          <Typography sx={{ fontWeight: 800, mb: 1, color: 'text.primary', fontSize: '1.05rem' }}>
            Visa & Travel Requirements
          </Typography>
          <Typography sx={{ color: "text.secondary", lineHeight: 1.6, fontWeight: 500 }}>
            • Passengers on tourist or visit visas must carry confirmed return tickets and proof of accommodation.<br />
            • Passport must be valid for at least 6 months from departure.<br />
            • Carry printed copies of your visa; soft copies are not accepted at immigration.
          </Typography>
        </Box>
      </Stack>

      <Box mt={4} p={3} sx={{ bgcolor: "error.light", borderLeft: '4px solid', borderColor: 'error.main' }}>
        <Typography sx={{ color: "error.contrastText", lineHeight: 1.6, fontWeight: 700 }}>
          <WarningAmberIcon sx={{ verticalAlign: "middle", mr: 1, mb: 0.5 }} />
          Travelers are responsible for ensuring eligibility to enter destination and transit countries. Verify all regulations before departure.
        </Typography>
      </Box>
    </Box>
  );
};

export default ImportantNotice;
