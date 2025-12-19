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
  Divider,
  Chip,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { flights } from "../config/api/endpoints";
import { formatDate, formatTime12, formatDateWithWeekday } from "../utils/dateFormatter";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation();
  const [orderId, setOrderId] = useState("");
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCheckBooking = async () => {
    if (!orderId.trim()) {
      setError(t("checkBooking.enterOrderId"));
      return;
    }

    setLoading(true);
    setError("");
    setBookingData(null);

    try {
      const response = await flights.fetchFlightOrder(orderId.trim());
      setBookingData(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || t("checkBooking.fetchError"));
    } finally {
      setLoading(false);
    }
  };

  // Using imported formatDate, formatTime12, and formatDateWithWeekday from utils

  const handleCopyReference = async () => {
    if (bookingData?.orderId) {
      try {
        await navigator.clipboard.writeText(bookingData.orderId);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy:", err);
      }
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5", py: 4 }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
            {t("checkBooking.title")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {t("checkBooking.subtitle")}
          </Typography>
        </Box>

        {/* Search Section */}
        <Paper sx={{ p: 3, mb: 3, borderRadius: 1, border: "1px solid #e0e0e0" }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            {t("checkBooking.searchBooking")}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: "0.875rem" }}>
            {t("checkBooking.orderIdHelp")}
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              fullWidth
              label={t("checkBooking.orderId")}
              variant="outlined"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder={t("checkBooking.orderIdPlaceholder")}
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
                "&:hover": { bgcolor: "#D65A0A" },
                textTransform: "none",
                px: 4,
                py: 1.5,
                whiteSpace: "nowrap",
                minWidth: { xs: "100%", sm: "auto" },
              }}
            >
              {loading ? t("checkBooking.searching") : t("checkBooking.search")}
            </Button>
          </Stack>
        </Paper>

        {/* Error Message */}
        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 1 }}>
            {error}
          </Alert>
        )}

        {/* Booking Details */}
        {bookingData && (
          <Box>
            {/* Booking Status Header */}
            <Paper sx={{ p: 3, mb: 3, borderRadius: 1, border: "1px solid #e0e0e0", textAlign: "center" }}>
              <CheckCircleIcon sx={{ color: "#4caf50", fontSize: 48, mb: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                {t("checkBooking.bookingConfirmed")}
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ bgcolor: "#fff4ec", p: 2, borderRadius: 1, border: "1px solid #EF7722", display: "inline-block" }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {t("checkBooking.orderId")}
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, letterSpacing: 0.5 }}>
                    {bookingData.orderId}
                  </Typography>
                  <Button
                    size="small"
                    onClick={handleCopyReference}
                    sx={{
                      minWidth: "auto",
                      p: 0.5,
                      color: copied ? "#4caf50" : "#EF7722",
                      "&:hover": { bgcolor: "rgba(239, 119, 34, 0.1)" }
                    }}
                  >
                    <ContentCopyIcon sx={{ fontSize: 16 }} />
                  </Button>
                </Stack>
                {copied && (
                  <Typography variant="caption" sx={{ color: "#4caf50", mt: 0.5, display: "block" }}>
                    {t("checkBooking.copied")}
                  </Typography>
                )}
              </Box>
            </Paper>

            {/* Flight Itinerary */}
            <Paper sx={{ p: 3, mb: 3, borderRadius: 1, border: "1px solid #e0e0e0" }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                {t("checkBooking.flightItinerary")}
              </Typography>
              <Divider sx={{ mb: 2 }} />
              {bookingData.flightOffer.trips.map((trip) => (
                <Box key={trip.tripNo} sx={{ mb: 3 }}>
                  {/* Trip Header */}
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, p: 2, bgcolor: "#f9f9f9", borderRadius: 1 }}>
                    <Box>
                      <Typography variant="subtitle1" fontWeight={600}>
                        {trip.from} → {trip.to}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {trip.stops === 0 ? t("flightCard.nonStop") : `${trip.stops} ${trip.stops === 1 ? t("flightCard.stop") : t("flightCard.stops")}`} • {trip.totalFlightDuration}
                      </Typography>
                    </Box>
                    <Chip label={trip.tripType} size="small" sx={{ bgcolor: "#fff4ec", color: "#EF7722", border: "1px solid #EF7722" }} />
                  </Box>

                  {/* Flight Legs */}
                  {trip.legs.map((leg, legIndex) => (
                    <Box key={leg.legNo}>
                      <Box sx={{ display: "flex", gap: 2, mb: 2, pl: 2 }}>
                        <FlightTakeoffIcon sx={{ color: "text.secondary", mt: 0.5 }} />
                        <Box sx={{ flex: 1 }}>
                          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                {leg.carrierCode} {leg.flightNumber}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                Duration: {leg.duration}
                              </Typography>
                            </Box>
                          </Box>
                          
                          <Box sx={{ display: "flex", gap: 4, mb: 1 }}>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {formatTime12(leg.departureDateTime)}
                          </Typography>
                          <Typography variant="body2">{leg.departureAirport}</Typography>
                              <Typography variant="caption" color="text.secondary">
                            {t("checkBooking.terminal")} {leg.departureTerminal}
                          </Typography>
                        </Box>
                        
                        <Box sx={{ textAlign: "center", pt: 1 }}>
                          <Typography variant="caption" color="text.secondary">
                            {leg.duration}
                          </Typography>
                          <Divider sx={{ my: 0.5 }} />
                        </Box>
                        
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {formatTime12(leg.arrivalDateTime)}
                          </Typography>
                          <Typography variant="body2">{leg.arrivalAirport}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {t("checkBooking.terminal")} {leg.arrivalTerminal}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Typography variant="caption" color="text.secondary">
                        {formatDateWithWeekday(leg.departureDateTime)}
                      </Typography>
                        </Box>
                      </Box>

                      {/* Layover */}
                      {leg.layoverAfter && legIndex < trip.legs.length - 1 && (
                        <Box sx={{ pl: 2, py: 1.5, mb: 2, borderLeft: "2px dashed #e0e0e0", ml: 2 }}>
                          <Typography variant="body2" color="text.secondary">
                            {t("checkBooking.layover")}: {leg.layoverAfter} at {leg.arrivalAirport}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  ))}
                </Box>
              ))}
            </Paper>

            {/* Booking Summary */}
            <Paper sx={{ p: 3, mb: 3, borderRadius: 1, border: "1px solid #e0e0e0" }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                {t("checkBooking.bookingSummary")}
              </Typography>
              <Divider sx={{ mb: 2 }} />
              
              {/* Price Details */}
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">{t("checkBooking.baseFare")}</Typography>
                  <Typography variant="body2">{bookingData.flightOffer.currencyCode} {parseFloat(bookingData.flightOffer.basePrice).toLocaleString()}</Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">{t("checkBooking.taxesFees")}</Typography>
                  <Typography variant="body2">
                    {bookingData.flightOffer.currencyCode} {(parseFloat(bookingData.flightOffer.totalPrice) - parseFloat(bookingData.flightOffer.basePrice)).toFixed(2)}
                  </Typography>
                </Box>
                <Divider sx={{ my: 1.5 }} />
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="subtitle1" fontWeight={600}>{t("checkBooking.totalAmount")}</Typography>
                  <Typography variant="subtitle1" fontWeight={600} sx={{ color: "#EF7722" }}>
                    {bookingData.flightOffer.currencyCode} {parseFloat(bookingData.flightOffer.totalPrice).toLocaleString()}
                  </Typography>
                </Box>
              </Box>

              {/* Travelers */}
              <Typography variant="subtitle2" fontWeight={600} gutterBottom sx={{ mt: 3, mb: 2 }}>
                {t("checkBooking.passengerInfo")} ({t("checkBooking.traveler", { count: bookingData.travelers.length })})
              </Typography>
              {bookingData.travelers.map((traveler, index) => (
                <Box key={traveler.id} sx={{ mb: 2, pb: 2, borderBottom: index < bookingData.travelers.length - 1 ? "1px solid #e0e0e0" : "none" }}>
                  <Typography variant="body2" fontWeight={600} gutterBottom>
                    {t("checkBooking.passengerNum", { num: index + 1 })}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {traveler.firstName} {traveler.lastName} • {traveler.gender}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t("checkBooking.dateOfBirth")}: {formatDate(traveler.dateOfBirth)}
                  </Typography>
                  {traveler.phones.length > 0 && (
                    <Typography variant="body2" color="text.secondary">
                      {t("checkBooking.phone")}: +{traveler.phones[0].countryCallingCode} {traveler.phones[0].number}
                    </Typography>
                  )}
                  {traveler.documents.length > 0 && (
                    <Typography variant="body2" color="text.secondary">
                      {traveler.documents[0].documentType}: {traveler.documents[0].number}
                    </Typography>
                  )}
                </Box>
              ))}
            </Paper>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default CheckBooking;

