import React from "react";
import { Box, Button, Chip, Divider, Paper, Typography } from "@mui/material";
import {
  FlightLandRounded,
  FlightTakeoffRounded,
  LuggageRounded,
} from "@mui/icons-material";
import type { Flight, FlightParams } from "../../types/chatbotTypes";

interface FlightCardProps {
  flight: Flight;
  flightParams?: FlightParams;
  index: number;
  onSelectFlight: (flight: Flight) => void;
}

const airlinesData: Record<string, { name: string; icon: string }> = {
  DL: { name: "Delta Air Lines", icon: "https://content.airhex.com/content/logos/airlines_DL_75_75_s.png" },
  AA: { name: "American Airlines", icon: "https://content.airhex.com/content/logos/airlines_AA_75_75_s.png" },
  UA: { name: "United Airlines", icon: "https://content.airhex.com/content/logos/airlines_UA_75_75_s.png" },
  AI: { name: "Air India", icon: "https://content.airhex.com/content/logos/airlines_AI_75_75_s.png" },
  "6E": { name: "IndiGo", icon: "https://content.airhex.com/content/logos/airlines_6E_75_75_s.png" },
  TK: { name: "Turkish Airlines", icon: "https://content.airhex.com/content/logos/airlines_TK_75_75_s.png" },
};

const getAirlineName = (code: string) => airlinesData[code]?.name || code;
const getAirlineIconURL = (code: string) =>
  airlinesData[code]?.icon || `https://content.airhex.com/content/logos/airlines_${code.toUpperCase()}_75_75_s.png`;

const formatPrice = (price: string | number, currency = "INR") => {
  const amount = typeof price === "string" ? parseFloat(price) : price;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount || 0);
};

const mapStopsToLabel = (stops?: number) => {
  if (stops === undefined || stops === null) return "Stops unknown";
  if (stops === 0) return "Non-stop";
  if (stops === 1) return "1 stop";
  return `${stops} stops`;
};

const formatTime = (dateTime?: string) => {
  if (!dateTime) return "--:--";
  const parsed = new Date(dateTime);
  if (Number.isNaN(parsed.getTime())) return "--:--";
  return parsed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const FlightCardChatBot: React.FC<FlightCardProps> = ({ flight, index, onSelectFlight }) => {
  if (!flight.trips?.[0]?.legs?.[0]) return null;

  const trip = flight.trips[0];
  const firstLeg = trip.legs[0];
  const lastLeg = trip.legs[trip.legs.length - 1];
  const airlineCode = firstLeg.operatingCarrierCode;
  const isFeatured = index === 0;

  return (
    <Paper
      sx={{
        p: 1.9,
        borderRadius: 3.2,
        border: isFeatured
          ? "1px solid rgba(15, 110, 174, 0.44)"
          : "1px solid rgba(20, 94, 152, 0.2)",
        background: "linear-gradient(165deg, #ffffff 0%, #f4f9ff 100%)",
        boxShadow: isFeatured
          ? "0 10px 24px rgba(9, 68, 114, 0.16)"
          : "0 8px 18px rgba(9, 39, 66, 0.1)",
        transition: "all 180ms ease",
        minHeight: 248,
        display: "flex",
        flexDirection: "column",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 14px 24px rgba(9, 39, 66, 0.16)",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.1 }}>
        <Chip
          size="small"
          label={isFeatured ? "Recommended" : "Flight option"}
          sx={{
            height: 22,
            fontSize: "0.66rem",
            fontWeight: 700,
            color: isFeatured ? "#0f5f95" : "#35526f",
            border: "1px solid rgba(15, 110, 174, 0.22)",
            backgroundColor: isFeatured ? "rgba(15, 110, 174, 0.12)" : "rgba(18, 94, 152, 0.08)",
          }}
        />
        <Typography variant="body1" sx={{ fontWeight: 900, color: "#0f6eae", lineHeight: 1.1 }}>
          {formatPrice(flight.totalPrice, flight.currencyCode || "INR")}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <img
            src={getAirlineIconURL(airlineCode)}
            alt={getAirlineName(airlineCode)}
            style={{ width: 38, height: 38, borderRadius: 9, objectFit: "cover" }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 800, color: "#162f4d", lineHeight: 1.2 }}>
              {firstLeg.carrierName || getAirlineName(airlineCode)}
            </Typography>
            <Typography variant="caption" sx={{ color: "#5c7390", fontWeight: 600 }}>
              {firstLeg.flightNumber || "Flight"} {firstLeg.flightNumber ? "" : airlineCode}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: "flex", gap: 0.6, flexWrap: "wrap", mt: 0.9 }}>
        <Chip
          size="small"
          label={mapStopsToLabel(trip.stops)}
          sx={{
            height: 22,
            fontSize: "0.66rem",
            fontWeight: 700,
            border: "1px solid rgba(18, 89, 145, 0.2)",
            backgroundColor: "rgba(18, 89, 145, 0.09)",
          }}
        />
        {trip.totalFlightDuration && (
          <Chip
            size="small"
            label={trip.totalFlightDuration}
            sx={{
              height: 22,
              fontSize: "0.66rem",
              fontWeight: 700,
              border: "1px solid rgba(18, 89, 145, 0.2)",
              backgroundColor: "rgba(18, 89, 145, 0.09)",
            }}
          />
        )}
      </Box>

      <Divider sx={{ my: 1.1 }} />

      {trip.legs.map((leg: any, legIdx: number) => (
        <React.Fragment key={legIdx}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Box>
              <Typography variant="caption" sx={{ display: "block", color: "#35526f", fontWeight: 700 }}>
                {leg.departureAirport}
              </Typography>
              <Typography variant="body2" sx={{ color: "#102d49", fontWeight: 900 }}>
                {formatTime(leg.departureDateTime)}
              </Typography>
            </Box>

            <Box sx={{ textAlign: "center", px: 1.2 }}>
              <FlightTakeoffRounded sx={{ fontSize: 16, color: "#5d7893" }} />
              <Typography variant="caption" sx={{ display: "block", color: "#607c98", fontWeight: 600 }}>
                {leg.duration || "to"}
              </Typography>
              <FlightLandRounded sx={{ fontSize: 16, color: "#5d7893" }} />
            </Box>

            <Box sx={{ textAlign: "right" }}>
              <Typography variant="caption" sx={{ display: "block", color: "#35526f", fontWeight: 700 }}>
                {leg.arrivalAirport}
              </Typography>
              <Typography variant="body2" sx={{ color: "#102d49", fontWeight: 900 }}>
                {formatTime(leg.arrivalDateTime)}
              </Typography>
            </Box>
          </Box>
          {leg.layoverAfter && legIdx < trip.legs.length - 1 && (
            <Typography variant="caption" sx={{ display: "block", textAlign: "center", color: "#E65100", fontWeight: 600, my: 0.5 }}>
              Layover: {leg.layoverAfter}
            </Typography>
          )}
        </React.Fragment>
      ))}

      {!!flight.seatsAvailable && (
        <Box sx={{ mt: 0.9, display: "flex", alignItems: "center", gap: 0.5 }}>
          <LuggageRounded sx={{ fontSize: 14, color: "#6f8198" }} />
          <Typography variant="caption" sx={{ color: "#6f8198", fontWeight: 600 }}>
            {flight.seatsAvailable} seats left at this fare
          </Typography>
        </Box>
      )}

      <Button
        variant="contained"
        size="small"
        onClick={() => onSelectFlight(flight)}
        sx={{
          mt: "auto",
          pt: 1.1,
          width: "100%",
          textTransform: "none",
          // fontWeight: 700,
          borderRadius: 2.6,
          background: "linear-gradient(135deg, #f07a24 0%, #de5f0a 100%)",
          "&:hover": {
            background: "linear-gradient(135deg, #f58d3c 0%, #e26a17 100%)",
          },
        }}
      >
        Select this flight
      </Button>
    </Paper>
  );
};

export default FlightCardChatBot;
