import { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Grid,
  Divider,
  Card,
  CardContent,
  Chip,
  Stack,
  Avatar,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FlightIcon from "@mui/icons-material/Flight";
import PersonIcon from "@mui/icons-material/Person";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";
import PhoneIcon from "@mui/icons-material/Phone";
import BadgeIcon from "@mui/icons-material/Badge";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ReceiptIcon from "@mui/icons-material/Receipt";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { flights } from "../config/api/endpoints";

interface Traveler {
  id: string;
  dateOfBirth: string;
  gender: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phones: Array<{
    deviceType: string;
    countryCallingCode: string;
    number: string;
  }>;
  documents: Array<{
    number: string;
    expiryDate: string;
    issuanceCountry: string;
    nationality: string;
    documentType: string;
    holder: boolean;
  }>;
}

interface Leg {
  legNo: string;
  flightNumber: string;
  carrierCode: string;
  departureAirport: string;
  departureTerminal: string;
  departureDateTime: string;
  arrivalAirport: string;
  arrivalTerminal: string;
  arrivalDateTime: string;
  duration: string;
  layoverAfter: string | null;
}

interface Trip {
  tripNo: number;
  tripType: string;
  from: string;
  to: string;
  stops: number;
  totalFlightDuration: string;
  totalLayoverDuration: string;
  legs: Leg[];
}

interface FlightOffer {
  oneWay: boolean;
  currencyCode: string;
  basePrice: string;
  totalPrice: string;
  totalTravelers: number;
  trips: Trip[];
}

interface BookingData {
  orderId: string;
  travelers: Traveler[];
  flightOffer: FlightOffer;
}

const CheckBooking: React.FC = () => {
  const [orderId, setOrderId] = useState("");
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckBooking = async () => {
    if (!orderId.trim()) {
      setError("Please enter an order ID");
      return;
    }

    setLoading(true);
    setError("");
    setBookingData(null);

    try {
      const response = await flights.fetchFlightOrder(orderId.trim());
      setBookingData(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch booking. Please check the order ID.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fafafa" }}>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: "white",
          borderBottom: "1px solid #e0e0e0",
          py: 4,
          mb: 3,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            sx={{ fontWeight: 600, color: "#1a1a1a", textAlign: "center", mb: 1 }}
          >
            Check Your Booking
          </Typography>
          <Typography variant="body2" sx={{ textAlign: "center", color: "text.secondary" }}>
            Enter your order ID to view complete booking details
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pb: 4 }}>
        {/* Search Section */}
        <Paper 
          elevation={1} 
          sx={{ 
            p: 3, 
            mb: 3, 
            borderRadius: 2,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Search Booking
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Your order ID can be found in your confirmation email
          </Typography>
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start", flexDirection: { xs: "column", sm: "row" } }}>
            <TextField
              fullWidth
              label="Order ID"
              variant="outlined"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g., eJzTd9c3Nwty8XYDAAp5Ajo"
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleCheckBooking();
                }
              }}
              size="small"
            />
            <Button
              variant="contained"
              startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <SearchIcon />}
              onClick={handleCheckBooking}
              disabled={loading}
              sx={{
                bgcolor: "#EF7722",
                px: 4,
                py: 1,
                whiteSpace: "nowrap",
                minWidth: { xs: "100%", sm: 140 },
                "&:hover": { bgcolor: "#d66a1f" },
                "&:disabled": { bgcolor: "#ccc" },
              }}
            >
              {loading ? "Searching..." : "Search"}
            </Button>
          </Box>
        </Paper>

        {/* Error Message */}
        {error && (
          <Alert severity="error" sx={{ mb: 4 }}>
            {error}
          </Alert>
        )}

        {/* Booking Details */}
        {bookingData && (
          <Box>
            {/* Booking Status Header */}
            <Paper 
              elevation={1}
              sx={{ 
                p: 2.5, 
                mb: 3, 
                borderRadius: 2,
                bgcolor: "#e8f5e9",
                border: "1px solid #4caf50",
              }}
            >
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems="center" justifyContent="space-between">
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <CheckCircleIcon sx={{ fontSize: 28, color: "#4caf50" }} />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                      Booking Confirmed
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Order ID: {bookingData.orderId}
                    </Typography>
                  </Box>
                </Stack>
                <Chip 
                  label="CONFIRMED" 
                  size="small"
                  sx={{ 
                    bgcolor: "#4caf50", 
                    color: "white", 
                    fontWeight: 600,
                  }} 
                />
              </Stack>
            </Paper>

            <Grid container spacing={2}>
              {/* Flight Details */}
              <Grid item xs={12} md={8}>
                <Paper 
                  elevation={1} 
                  sx={{ 
                    borderRadius: 2,
                    overflow: "hidden",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  {/* Header */}
                  <Box sx={{ bgcolor: "#fafafa", p: 2, borderBottom: "1px solid #e0e0e0" }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <FlightIcon sx={{ color: "#757575" }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        Flight Itinerary
                      </Typography>
                    </Stack>
                  </Box>

                  <Box sx={{ p: 2.5 }}>
                    {bookingData.flightOffer.trips.map((trip) => (
                      <Box key={trip.tripNo} sx={{ mb: 1.5 }}>
                        {/* Trip Header */}
                        <Box
                          sx={{
                            bgcolor: "#f5f5f5",
                            border: "1px solid #e0e0e0",
                            p: 2,
                            borderRadius: 1.5,
                            mb: 2,
                          }}
                        >
                          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Typography variant="h6" sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                                {trip.from}
                              </Typography>
                              <ArrowForwardIcon sx={{ color: "#757575", fontSize: 20 }} />
                              <Typography variant="h6" sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                                {trip.to}
                              </Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} flexWrap="wrap">
                              <Chip
                                icon={<AccessTimeIcon sx={{ fontSize: 16 }} />}
                                label={trip.totalFlightDuration}
                                size="small"
                                sx={{ bgcolor: "white", fontWeight: 500 }}
                              />
                              <Chip
                                label={trip.stops === 0 ? "Non-stop" : `${trip.stops} stop${trip.stops > 1 ? "s" : ""}`}
                                size="small"
                                sx={{ 
                                  bgcolor: trip.stops === 0 ? "#4caf50" : "#ff9800", 
                                  color: "white",
                                  fontWeight: 500,
                                }}
                              />
                            </Stack>
                          </Stack>
                        </Box>

                        {/* Flight Legs */}
                        {trip.legs.map((leg, index) => (
                          <Box key={leg.legNo} sx={{ mb: 1.5 }}>
                            <Card 
                              elevation={0} 
                              sx={{ 
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 1.5,
                                transition: "all 0.2s ease",
                                "&:hover": {
                                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                                },
                              }}
                            >
                              <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                                {/* Flight Info Header */}
                                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                                  <Box>
                                    <Typography variant="caption" color="text.secondary">
                                      Flight
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                      {leg.carrierCode} {leg.flightNumber}
                                    </Typography>
                                  </Box>
                                  <Chip
                                    icon={<AccessTimeIcon sx={{ fontSize: 16 }} />}
                                    label={leg.duration}
                                    size="small"
                                    sx={{ bgcolor: "#fafafa", fontWeight: 500 }}
                                  />
                                </Stack>

                                {/* Departure & Arrival */}
                                <Grid container spacing={1.5}>
                                  <Grid item xs={12} sm={5}>
                                    <Box sx={{ p: 1.5, bgcolor: "#fafafa", borderRadius: 1 }}>
                                      <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 600, textTransform: "uppercase" }}>
                                        Departure
                                      </Typography>
                                      <Typography variant="h5" sx={{ fontWeight: 600, my: 0.5 }}>
                                        {formatTime(leg.departureDateTime)}
                                      </Typography>
                                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                        {leg.departureAirport}
                                      </Typography>
                                      <Typography variant="caption" color="text.secondary">
                                        {formatDate(leg.departureDateTime)}
                                      </Typography>
                                      <Box sx={{ mt: 0.5 }}>
                                        <Chip
                                          label={`Terminal ${leg.departureTerminal || "N/A"}`}
                                          size="small"
                                          sx={{ bgcolor: "white", height: 20, fontSize: "0.7rem" }}
                                        />
                                      </Box>
                                    </Box>
                                  </Grid>

                                  <Grid item xs={12} sm={2} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <ArrowForwardIcon sx={{ color: "#bdbdbd", fontSize: 24, transform: { xs: "rotate(90deg)", sm: "none" } }} />
                                  </Grid>

                                  <Grid item xs={12} sm={5}>
                                    <Box sx={{ p: 1.5, bgcolor: "#fafafa", borderRadius: 1 }}>
                                      <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 600, textTransform: "uppercase" }}>
                                        Arrival
                                      </Typography>
                                      <Typography variant="h5" sx={{ fontWeight: 600, my: 0.5 }}>
                                        {formatTime(leg.arrivalDateTime)}
                                      </Typography>
                                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                        {leg.arrivalAirport}
                                      </Typography>
                                      <Typography variant="caption" color="text.secondary">
                                        {formatDate(leg.arrivalDateTime)}
                                      </Typography>
                                      <Box sx={{ mt: 0.5 }}>
                                        <Chip
                                          label={`Terminal ${leg.arrivalTerminal || "N/A"}`}
                                          size="small"
                                          sx={{ bgcolor: "white", height: 20, fontSize: "0.7rem" }}
                                        />
                                      </Box>
                                    </Box>
                                  </Grid>
                                </Grid>
                              </CardContent>
                            </Card>

                            {/* Layover */}
                            {leg.layoverAfter && (
                              <Box sx={{ display: "flex", justifyContent: "center", my: 1.5 }}>
                                <Chip
                                  icon={<AccessTimeIcon sx={{ fontSize: 16 }} />}
                                  label={`Layover: ${leg.layoverAfter}`}
                                  size="small"
                                  sx={{
                                    bgcolor: "#fff9c4",
                                    color: "#f57c00",
                                    fontWeight: 500,
                                    border: "1px dashed #ffd54f",
                                  }}
                                />
                              </Box>
                            )}
                          </Box>
                        ))}
                      </Box>
                    ))}
                  </Box>
                </Paper>
              </Grid>

              {/* Traveler & Price Details */}
              <Grid item xs={12} md={4}>
                {/* Traveler Information */}
                <Paper 
                  elevation={1}
                  sx={{ 
                    mb: 2, 
                    borderRadius: 2,
                    overflow: "hidden",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Box sx={{ bgcolor: "#fafafa", p: 2, borderBottom: "1px solid #e0e0e0" }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <PersonIcon sx={{ color: "#757575" }} />
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          Passenger Details
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {bookingData.travelers.length} traveler{bookingData.travelers.length > 1 ? "s" : ""}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>

                  <Box sx={{ p: 2.5 }}>
                    {bookingData.travelers.map((traveler, index) => (
                      <Box key={traveler.id}>
                        {index > 0 && <Divider sx={{ my: 2 }} />}
                        
                        {/* Passenger Header */}
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
                            Passenger {index + 1}
                          </Typography>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 0.5 }}>
                            {traveler.firstName} {traveler.lastName}
                          </Typography>
                          <Chip 
                            label={traveler.gender} 
                            size="small" 
                            sx={{ mt: 0.5, bgcolor: "#fafafa", fontWeight: 500, height: 20, fontSize: "0.7rem" }} 
                          />
                        </Box>

                        {/* Personal Details */}
                        <Stack spacing={1.5}>
                          <Box>
                            <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 0.3 }}>
                              <CalendarTodayIcon sx={{ fontSize: 14, color: "text.secondary" }} />
                              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                Date of Birth
                              </Typography>
                            </Stack>
                            <Typography variant="body2" sx={{ fontWeight: 500, ml: 2.5 }}>
                              {new Date(traveler.dateOfBirth).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </Typography>
                          </Box>

                          {traveler.phones.length > 0 && (
                            <Box>
                              <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 0.3 }}>
                                <PhoneIcon sx={{ fontSize: 14, color: "text.secondary" }} />
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                  Contact Number
                                </Typography>
                              </Stack>
                              <Typography variant="body2" sx={{ fontWeight: 500, ml: 2.5 }}>
                                +{traveler.phones[0].countryCallingCode} {traveler.phones[0].number}
                              </Typography>
                            </Box>
                          )}

                          {traveler.documents.length > 0 && (
                            <Box>
                              <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 0.3 }}>
                                <BadgeIcon sx={{ fontSize: 14, color: "text.secondary" }} />
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                  Travel Document
                                </Typography>
                              </Stack>
                              <Box sx={{ ml: 2.5 }}>
                                <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
                                  {traveler.documents[0].documentType}: {traveler.documents[0].number}
                                </Typography>
                                <Stack direction="row" spacing={0.5} flexWrap="wrap">
                                  <Chip 
                                    label={`${traveler.documents[0].nationality}`}
                                    size="small"
                                    sx={{ bgcolor: "#fafafa", height: 20, fontSize: "0.7rem" }}
                                  />
                                  <Chip 
                                    label={`Exp: ${new Date(traveler.documents[0].expiryDate).toLocaleDateString()}`}
                                    size="small"
                                    sx={{ bgcolor: "#fafafa", height: 20, fontSize: "0.7rem" }}
                                  />
                                </Stack>
                              </Box>
                            </Box>
                          )}
                        </Stack>
                      </Box>
                    ))}
                  </Box>
                </Paper>

                {/* Price Summary */}
                <Paper 
                  elevation={1}
                  sx={{ 
                    borderRadius: 2,
                    overflow: "hidden",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Box sx={{ bgcolor: "#fafafa", p: 2, borderBottom: "1px solid #e0e0e0" }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <ReceiptIcon sx={{ color: "#757575" }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        Payment Summary
                      </Typography>
                    </Stack>
                  </Box>

                  <Box sx={{ p: 2.5 }}>
                    <Stack spacing={1.5}>
                      {/* Base Fare */}
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography variant="body2" color="text.secondary">
                          Base Fare
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {bookingData.flightOffer.currencyCode} {parseFloat(bookingData.flightOffer.basePrice).toLocaleString()}
                        </Typography>
                      </Box>

                      {/* Travelers */}
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography variant="body2" color="text.secondary">
                          Travelers
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {bookingData.flightOffer.totalTravelers} × {bookingData.flightOffer.currencyCode} {parseFloat(bookingData.flightOffer.basePrice).toLocaleString()}
                        </Typography>
                      </Box>

                      {/* Taxes & Fees */}
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography variant="body2" color="text.secondary">
                          Taxes & Fees
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {bookingData.flightOffer.currencyCode} {(
                            parseFloat(bookingData.flightOffer.totalPrice) -
                            parseFloat(bookingData.flightOffer.basePrice)
                          ).toLocaleString()}
                        </Typography>
                      </Box>

                      <Divider sx={{ my: 1 }} />

                      {/* Total */}
                      <Box
                        sx={{
                          bgcolor: "#f5f5f5",
                          p: 2,
                          borderRadius: 1,
                          border: "1px solid #e0e0e0",
                        }}
                      >
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            Total Paid
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 700, color: "#4caf50" }}>
                            {bookingData.flightOffer.currencyCode} {parseFloat(bookingData.flightOffer.totalPrice).toLocaleString()}
                          </Typography>
                        </Box>
                      </Box>
                    </Stack>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default CheckBooking;

