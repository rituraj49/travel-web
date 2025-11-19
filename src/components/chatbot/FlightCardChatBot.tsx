import React from 'react';
import { Paper, Box, Typography, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { getAirlineLogo } from '../../utils/airlineLogos';

// Define TBOFlight interface here if not imported
interface FlightLeg {
  legNo: number;
  tripType: string;
  seatsAvailable: number;
  baggage: string;
  cabinBaggage: string;
  cabinClass: string;
  carrierCode: string;
  carrierName: string;
  operatingCarrier: string;
  flightNumber: string;
  aircraftCode: string;
  departureAirport: string;
  departureAirportName: string;
  departureTerminal: string;
  departureCityName: string;
  departureCountryName: string;
  departureDateTime: string;
  arrivalAirport: string;
  arrivalAirportName: string;
  arrivalTerminal: string;
  arrivalCityName: string;
  arrivalCountryName: string;
  arrivalDateTime: string;
  duration: string;
  layoverDuration: string | null;
  fareBasisCode: string;
  flightStatus: string;
  airlinePnr: string | null;
}

interface TBOFlight {
  resultIndex: string;
  refundable: boolean;
  passportRequired: boolean;
  currency: string;
  lastTicketDate: string | null;
  totalBaseFareAmount: string;
  totalTaxAmount: string;
  taxBreakup: Array<{ key: string; value: string }>;
  yqTax: string;
  pgCharge: string;
  otherCharges: string;
  chargesBreakup: Array<{ key: string; value: string }>;
  publishedFare: string;
  serviceFee: string;
  travelerDetails: Array<{
    travelerType: string;
    travelersCount: number;
    baseFare: string;
    tax: string;
    taxBreakup: Array<{ key: string; value: string }>;
    yqTax: string;
    pgCharge: string;
  }>;
  flightLegs: FlightLeg[];
  totalLayover: string;
  lcc: boolean;
}

interface FlightParams {
  origin: string;
  destination: string;
  date: string;
  adults: number;
  returnDate?: string;
  children?: number;
}

interface FlightCardProps {
  flight: TBOFlight;
  flightParams: FlightParams;
  index: number;
  onBookFlight: (flight: TBOFlight, flightParams: FlightParams) => void;
}

const airlinesData: { [key: string]: { name: string; icon: string } } = {
  DL: { name: "Delta Air Lines", icon: "https://content.airhex.com/content/logos/airlines_DL_75_75_s.png" },
  AA: { name: "American Airlines", icon: "https://content.airhex.com/content/logos/airlines_AA_75_75_s.png" },
  UA: { name: "United Airlines", icon: "https://content.airhex.com/content/logos/airlines_UA_75_75_s.png" },
  WN: { name: "Southwest Airlines", icon: "https://content.airhex.com/content/logos/airlines_WN_75_75_s.png" },
  B6: { name: "JetBlue Airways", icon: "https://content.airhex.com/content/logos/airlines_B6_75_75_s.png" },
  NK: { name: "Spirit Airlines", icon: "https://content.airhex.com/content/logos/airlines_NK_75_75_s.png" },
  F9: { name: "Frontier Airlines", icon: "https://content.airhex.com/content/logos/airlines_F9_75_75_s.png" },
  AI: { name: "Air India", icon: "https://content.airhex.com/content/logos/airlines_AI_75_75_s.png" },
  "6E": { name: "IndiGo", icon: "https://content.airhex.com/content/logos/airlines_6E_75_75_s.png" },
  SG: { name: "SpiceJet", icon: "https://content.airhex.com/content/logos/airlines_SG_75_75_s.png" },
  UK: { name: "Vistara", icon: "https://content.airhex.com/content/logos/airlines_UK_75_75_s.png" },
  TK: { name: "Turkish Airlines", icon: "https://content.airhex.com/content/logos/airlines_TK_75_75_s.png" },
};

const getAirlineName = (code: string) => airlinesData[code]?.name || code;
const getAirlineIconURL = (code: string) => getAirlineLogo(code);

const formatPrice = (price: string | number) => {
  const num = typeof price === "string" ? parseFloat(price) : price;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num || 0);
};

const mapStopsToLabel = (stops: number | undefined) => {
  if (stops === undefined || stops === null) return "Unknown";
  if (stops === 0) return "Non-stop";
  if (stops === 1) return "1 stop";
  return `${stops} stops`;
};

const calculateFlightDuration = (flight: TBOFlight): number => {
  if (!flight.flightLegs || flight.flightLegs.length === 0) return 0;
  const legs = flight.flightLegs;
  const first = legs[0];
  const last = legs[legs.length - 1];
  if (!first?.departureDateTime || !last?.arrivalDateTime) return 0;
  return Math.floor((new Date(last.arrivalDateTime).getTime() - new Date(first.departureDateTime).getTime()) / 60000);
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  });
};

const FlightCardChatBot: React.FC<FlightCardProps> = ({ flight, flightParams, index, onBookFlight }) => {
  const { t } = useTranslation();
  
  if (!flight.flightLegs || flight.flightLegs.length === 0) {
    console.warn("Invalid flight data:", flight);
    return null;
  }

  const firstLeg = flight.flightLegs[0];
  const lastLeg = flight.flightLegs[flight.flightLegs.length - 1];
  const airlineCode = firstLeg.carrierCode;
  const airlineName = firstLeg.carrierName
  const duration = calculateFlightDuration(flight);
  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;
  const stops = flight.flightLegs.length - 1;

  return (
    <Paper
      sx={{
        p: 2,
        mb: 2,
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
      aria-label={`Flight from ${firstLeg.departureAirport} to ${lastLeg.arrivalAirport} with ${airlineName || getAirlineName(airlineCode)}`}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <img
            src={getAirlineIconURL(airlineCode)}
            alt={airlineName || getAirlineName(airlineCode)}
            style={{ width: 40, height: 40 }}
          />
          <Box>
            <Typography variant="body1" fontWeight={600}>
              {airlineName || getAirlineName(airlineCode)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {mapStopsToLabel(stops)}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ textAlign: "right" }}>
          <Typography variant="h6" fontWeight={700}>
            {formatPrice(flight.publishedFare)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {hours}h {minutes}m
          </Typography>
        </Box>
      </Box>
      
      {/* Date Display */}
      <Box sx={{ mt: 1.5, mb: 1 }}>
        <Typography 
          variant="body1" 
          fontWeight={600}
          sx={{ 
            color: 'primary.main',
            textAlign: 'center',
            bgcolor: 'primary.50',
            py: 0.5,
            borderRadius: 1
          }}
        >
          {formatDate(firstLeg.departureDateTime)}
        </Typography>
      </Box>
      
      <Box sx={{ mt: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="body2">
          {new Date(firstLeg.departureDateTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} -{" "}
          {new Date(lastLeg.arrivalDateTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {firstLeg.departureAirport} → {lastLeg.arrivalAirport}
        </Typography>
      </Box>
      
      {/* Layover Information */}
      {flight.flightLegs.length > 1 && flight.flightLegs.some((leg: any) => leg.layoverDuration) && (
        <Box sx={{ mt: 1.5 }}>
          {flight.flightLegs.map((leg: any, legIndex: number) => {
            // Show layover information after each leg except the last one
            if (leg.layoverDuration && legIndex < flight.flightLegs.length - 1) {
              return (
                <Box 
                  key={legIndex}
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    py: 0.5,
                    px: 1,
                    mb: 0.5,
                    bgcolor: '#f8f9fa',
                    borderRadius: 1,
                    border: '1px solid #e0e0e0'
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
      <Button
        variant="contained"
        color="primary"
        onClick={() => onBookFlight(flight, flightParams)}
        sx={{ mt: 1, width: "100%" }}
        aria-label={`Book flight from ${firstLeg.departureAirport} to ${lastLeg.arrivalAirport} with ${airlineName || getAirlineName(airlineCode)}`}
      >
        Book
      </Button>
    </Paper>
  );
};

export default FlightCardChatBot;