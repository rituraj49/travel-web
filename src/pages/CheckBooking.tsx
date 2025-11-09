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
import type { TboFetchFlightBookingRequest } from "../types/flightTypes";
import BookingConfirmationPage from "../components/booking/BookingConfirmationPage";
import BookingSummary from "../components/booking/BookingSummary";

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
  bookingId: string;
  travelers: Traveler[];
  flightOffer: FlightOffer;
}

const CheckBooking: React.FC = () => {
  const { t } = useTranslation();
  const [bookingId, setBookingId] = useState("");
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCheckBooking = async () => {
    if (!bookingId.trim()) {
      setError(t("checkBooking.enterOrderId"));
      return;
    }

    setLoading(true);
    setError("");
    setBookingData(null);

    try {
      const params: TboFetchFlightBookingRequest = {
        bookingId: bookingId.trim(),
      }
      const response = await flights.fetchTboFlightBooking(params);
      setBookingData(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || t("checkBooking.fetchError"));
    } finally {
      setLoading(false);
    }
  };

  // Using imported formatDate, formatTime12, and formatDateWithWeekday from utils

  const handleCopyReference = async () => {
    if (bookingData?.bookingId) {
      try {
        await navigator.clipboard.writeText(bookingData.bookingId);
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
              label={t("checkBooking.bookingId")}
              variant="outlined"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder={t("checkBooking.orderIdPlaceholder")}
              onKeyUp={(e) => {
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
        {
          bookingData &&
          // <BookingConfirmationPage bookingData={[bookingData]}/>
          <BookingSummary bookingData={[bookingData]}/>
        }
      </Container>
    </Box>
  );
};

export default CheckBooking;

