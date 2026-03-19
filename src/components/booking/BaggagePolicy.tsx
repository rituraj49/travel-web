import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Luggage as LuggageIcon } from "@mui/icons-material";

interface BaggagePolicyProps {
  flight: any;
}

const BaggagePolicy: React.FC<BaggagePolicyProps> = ({ flight }) => {
  const legs = flight.trips[0].legs;
  const uniqueAirlines = [...new Set(legs.map((leg: any) => leg.carrierName).filter(Boolean))];
  const airline = uniqueAirlines.join(' / ') || "Airline";

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 800, color: "text.primary", mb: 1, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
        Baggage Allowance
      </Typography>
      <Typography variant="body1" sx={{ color: "text.secondary", mb: 4, fontWeight: 500 }}>
        Baggage allowance for {airline} flights
      </Typography>

      <Stack spacing={3}>
        <Box display="flex" alignItems="flex-start" gap={2}>
          <Box sx={{ p: 1.5, bgcolor: 'action.hover', borderRadius: '12px' }}>
            <LuggageIcon sx={{ color: 'text.primary' }} />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: 'text.primary' }}>Cabin Baggage</Typography>
            <Typography sx={{ color: "text.secondary", fontWeight: 600, mt: 0.5 }}>
              1 piece (max 8 kg) • Dimensions: 55cm x 40cm x 20cm
            </Typography>
          </Box>
        </Box>
        
        <Box display="flex" alignItems="flex-start" gap={2}>
          <Box sx={{ p: 1.5, bgcolor: 'action.hover', borderRadius: '12px' }}>
            <LuggageIcon sx={{ color: 'text.primary' }} />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: 'text.primary' }}>Checked Baggage</Typography>
            <Typography sx={{ color: "text.secondary", fontWeight: 600, mt: 0.5 }}>
              1 piece (max 23 kg) • Dimensions: 158cm (L+W+H)
            </Typography>
          </Box>
        </Box>
      </Stack>

      <Box mt={4} p={3} sx={{ bgcolor: "action.hover", borderLeft: '4px solid', borderColor: 'secondary.main' }}>
        <Typography variant="body2" sx={{ color: "text.primary", fontWeight: 600, lineHeight: 1.6 }}>
          Note: Baggage allowance may vary by fare type and route. Additional baggage can be purchased at the airport or online. 
          Please check with {airline} for specific baggage policies for your route.
        </Typography>
      </Box>
    </Box>
  );
};

export default BaggagePolicy;
