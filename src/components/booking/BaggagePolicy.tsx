import React from "react";
import { Box, Stack, Typography, Paper } from "@mui/material";
import { Luggage as LuggageIcon } from "@mui/icons-material";
import { useAppSelector } from "../../redux/store/hooks";

interface BaggagePolicyProps {
  flight: any;
}

const BaggagePolicy: React.FC<BaggagePolicyProps> = ({ flight }) => {
  const {selectedOutboundFlight, selectedReturnFlight } = useAppSelector(state => state.flightSearch);
  const airline = flight.trips[0].legs[0].carrierName || "Airline";

  return (
    <Paper 
      elevation={8}
      sx={{ 
        p: 3, 
        mb: 3, 
        borderRadius: 2, 
        bgcolor: "background",
        boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        width: "100%"
      }}
    >
      <Typography variant="h5" sx={{ fontWeight: 600, color: "#EF7722", mb: 1 }}>
        Baggage Allowance
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Baggage allowance for {airline} flights
      </Typography>

      <Stack spacing={2}>
        
        {selectedOutboundFlight?.flightLegs.map((leg: any, index: number) => (
          <>
            <Box display="flex" alignItems="center">
              <LuggageIcon color="action" sx={{ mr: 2 }} />
              <Box>
                <Typography variant="body2" fontWeight={500}>Cabin baggage ({leg.departureAirport} - {leg.arrivalAirport})</Typography>
                <Typography variant="body2" color="text.secondary">
                  {leg.cabinBaggage}
                  1 piece (max 8 kg) • Dimensions: 55cm x 40cm x 20cm
                </Typography>
              </Box>
            </Box>
            <Box display="flex" alignItems="center">
              <LuggageIcon color="action" sx={{ mr: 2 }} />
              <Box>
                <Typography variant="body2" fontWeight={500}>Checked baggage ({leg.departureAirport} - {leg.arrivalAirport})</Typography>
                <Typography variant="body2" color="text.secondary">
                  {leg.baggage}
                  {/* 1 piece (max 23 kg) • Dimensions: 158cm (L+W+H) */}
                </Typography>
              </Box>
            </Box>
          </>
        ))}
      </Stack>

      <Box mt={3} p={2} bgcolor="#f5f5f5" borderRadius={1}>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
          <strong>Note:</strong> Baggage allowance may vary by fare type and route. Additional baggage can be purchased at the airport or online. 
          Please check with {airline} for specific baggage policies for your route.
        </Typography>
      </Box>
    </Paper>
  );
};

export default BaggagePolicy;
