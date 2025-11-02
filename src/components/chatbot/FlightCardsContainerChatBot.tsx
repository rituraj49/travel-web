import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { AirplanemodeActive as AirplaneIcon } from '@mui/icons-material';
import FlightCardChatBot from './FlightCardChatBot';

// Define TBOFlight interface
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

interface FlightCardsContainerProps {
  flights: TBOFlight[];
  flightParams: FlightParams;
  onBookFlight: (flight: TBOFlight, flightParams: FlightParams) => void;
  onSeeMore: (flightParams: FlightParams) => void;
}

const FlightCardsContainerChatBot: React.FC<FlightCardsContainerProps> = ({
  flights,
  flightParams,
  onBookFlight,
  onSeeMore
}) => {
  // Sort flights by price (lowest first) and take only first 3
  const sortedAndLimitedFlights = React.useMemo(() => {
    return flights
      .sort((a, b) => {
        const priceA = parseFloat(a.publishedFare) || 0;
        const priceB = parseFloat(b.publishedFare) || 0;
        return priceA - priceB;
      })
      .slice(0, 3);
  }, [flights]);

  return (
    <Box sx={{ width: "100%" }}>
      <Typography variant="body1" sx={{ mb: 1 }}>
        Here are the top 3 flights sorted by price:
      </Typography>
      {sortedAndLimitedFlights.length > 0 ? (
        <>
          {sortedAndLimitedFlights.map((flight, flightIdx) => (
            <FlightCardChatBot
              key={flightIdx}
              flight={flight}
              flightParams={flightParams}
              index={flightIdx}
              onBookFlight={onBookFlight}
            />
          ))}
          <Typography
            component="a"
            href="#"
            sx={{ 
              color: "#3b73df", 
              textDecoration: "underline", 
              cursor: "pointer", 
              display: "block", 
              mt: 1 
            }}
            onClick={(e) => {
              e.preventDefault();
              onSeeMore(flightParams);
            }}
          >
            See More Flights
          </Typography>
        </>
      ) : (
        <Paper
          sx={{
            p: 2,
            borderRadius: 2,
            border: "1px solid",
            borderColor: "divider",
            textAlign: "center",
          }}
        >
          <AirplaneIcon sx={{ fontSize: 40, color: "grey.400", mb: 1 }} />
          <Typography variant="body1">No flights found. Try adjusting your query.</Typography>
        </Paper>
      )}
    </Box>
  );
};

export default FlightCardsContainerChatBot;