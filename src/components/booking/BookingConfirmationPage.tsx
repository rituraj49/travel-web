import { use, useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Stack,
  Divider,
  Card,
  CardContent,
  Chip,
  Alert,
  Grid,
} from "@mui/material";
import {
  CheckCircle as CheckCircleIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  FlightTakeoff as FlightTakeoffIcon,
  ContentCopy as ContentCopyIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { formatDate, formatTime12, formatDateWithWeekday } from "../../utils/dateFormatter";
import { useAppDispatch } from "../../redux/store/hooks";
import { resetBooking } from "../../redux/slices/bookingSlice";
import { resetSearch } from "../../redux/slices/flightSearchSlice";

interface BookingConfirmationProps {
  bookingData: {
    bookingResponses: any[];
    ticketResponses: any[];
  };
  onBack?: () => void;
}

const BookingConfirmationPage: React.FC<BookingConfirmationProps> = ({ 
  bookingData, 
  onBack 
}) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [copiedReference, setCopiedReference] = useState("");
  const dispatch = useAppDispatch();

  // Determine which response array has data
  const hasBookingResponses = bookingData.bookingResponses && bookingData.bookingResponses.length > 0;
  const hasTicketResponses = bookingData.ticketResponses && bookingData.ticketResponses.length > 0;

  if (!hasBookingResponses && !hasTicketResponses) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          No booking data available.
        </Typography>
        <Button onClick={onBack || (() => navigate("/"))} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Paper>
    );
  }

  // Handle copy booking reference
  const handleCopyReference = async (reference: string, type: string) => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopiedReference(type);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setCopiedReference("");
      }, 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  // Handle print
  const handlePrint = () => {
    window.print();
  };

  // Handle download
  const handleDownloadTicket = () => {
    console.log("Downloading ticket...");
    // Implement download logic here
  };

  // Handle navigation to home
  const handleGoHome = () => {
    navigate("/");
  };

  // Extract contact info from the first traveler
  const getContactInfo = (ticketData: any) => {
    if (!ticketData.ticketBookingDetails?.flightDetails?.travelers?.[0]) return null;
    
    const traveler = ticketData.ticketBookingDetails.flightDetails.travelers[0];
    return {
      email: traveler.email,
      phone: traveler.phone,
    };
  };

  // Format duration from minutes to hours and minutes
  const formatDuration = (minutes: string | number) => {
    if (!minutes) return "N/A";
    const mins = typeof minutes === 'string' ? parseInt(minutes) : minutes;
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return `${hours}h ${remainingMins}m`;
  };

  // Render ticket response data
  const renderTicketResponse = (ticketData: any, index: number) => {
    const flightDetails = ticketData.ticketBookingDetails?.flightDetails;
    const travelers = flightDetails?.travelers || [];
    const contactInfo = getContactInfo(ticketData);

  // useEffect(() => {
  //   dispatch(resetSearch());
  //   dispatch(resetBooking());
  // }, []);
  
    return (
      <Paper key={index} sx={{ p: 3, mb: 3, borderRadius: 1, border: "1px solid #e0e0e0" }}>
        {/* Booking Header */}
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <CheckCircleIcon sx={{ color: "#4caf50", fontSize: 56, mb: 2 }} />
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
            Booking Confirmed
          </Typography>
          
          {/* PNR and Booking ID */}
          <Box sx={{ display: "flex", justifyContent: "center", gap: 3, mb: 2, flexWrap: 'wrap' }}>
            <Box sx={{ bgcolor: "#fff4ec", p: 2, borderRadius: 1, border: "1px solid #EF7722", minWidth: 150 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                PNR Number
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: 1 }}>
                  {ticketData.ticketBookingDetails?.pnr}
                </Typography>
                <Button
                  size="small"
                  onClick={() => handleCopyReference(ticketData.ticketBookingDetails?.pnr, 'pnr')}
                  sx={{
                    minWidth: "auto",
                    p: 0.5,
                    color: copied && copiedReference === 'pnr' ? "#4caf50" : "#EF7722",
                    "&:hover": { bgcolor: "rgba(239, 119, 34, 0.1)" }
                  }}
                >
                  <ContentCopyIcon sx={{ fontSize: 18 }} />
                </Button>
              </Box>
              {copied && copiedReference === 'pnr' && (
                <Typography variant="caption" sx={{ color: "#4caf50", mt: 0.5, display: "block" }}>
                  Copied!
                </Typography>
              )}
            </Box>

            <Box sx={{ bgcolor: "#f0f7ff", p: 2, borderRadius: 1, border: "1px solid #1976d2", minWidth: 150 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Booking ID
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: 1 }}>
                  {ticketData.ticketBookingDetails?.bookingId}
                </Typography>
                <Button
                  size="small"
                  onClick={() => handleCopyReference(ticketData.ticketBookingDetails?.bookingId, 'bookingId')}
                  sx={{
                    minWidth: "auto",
                    p: 0.5,
                    color: copied && copiedReference === 'bookingId' ? "#4caf50" : "#1976d2",
                    "&:hover": { bgcolor: "rgba(25, 118, 210, 0.1)" }
                  }}
                >
                  <ContentCopyIcon sx={{ fontSize: 18 }} />
                </Button>
              </Box>
              {copied && copiedReference === 'bookingId' && (
                <Typography variant="caption" sx={{ color: "#4caf50", mt: 0.5, display: "block" }}>
                  Copied!
                </Typography>
              )}
            </Box>
          </Box>

          {contactInfo && (
            <Typography variant="body2" color="text.secondary">
              A confirmation email has been sent to {contactInfo.email}
            </Typography>
          )}
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Flight Summary */}
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
          Flight Summary
        </Typography>

        {flightDetails && (
          <Card variant="outlined" sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, flexWrap: 'wrap', gap: 1 }}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {flightDetails.origin} → {flightDetails.destination}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {flightDetails.tripType} • {flightDetails.domestic ? "Domestic" : "International"}
                  </Typography>
                </Box>
                <Chip 
                  label={flightDetails.ticketStatus || "Confirmed"} 
                  color="success" 
                  size="small" 
                />
              </Box>

              {/* Flight Legs */}
              {flightDetails.flightLegs?.map((leg: any, legIndex: number) => (
                <Box key={legIndex} sx={{ mb: 2, pb: 2, borderBottom: legIndex < flightDetails.flightLegs.length - 1 ? "1px solid #e0e0e0" : "none" }}>
                  <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                    <FlightTakeoffIcon sx={{ color: "text.secondary", mt: 0.5 }} />
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1, flexWrap: 'wrap', gap: 1 }}>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {leg.carrierCode} {leg.flightNumber}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {leg.aircraftCode} • {leg.carrierName}
                          </Typography>
                        </Box>
                        <Chip 
                          label={leg.cabinClass} 
                          size="small" 
                          variant="outlined" 
                        />
                      </Box>

                      <Box sx={{ display: "flex", gap: { xs: 2, sm: 4 }, mb: 1, flexWrap: 'wrap' }}>
                        <Box sx={{ minWidth: 120 }}>
                          <Typography variant="body2" fontWeight={600}>
                            {formatTime12(leg.departureDateTime)}
                          </Typography>
                          <Typography variant="body2">{leg.departureAirport}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {leg.departureCityName} • Terminal {leg.departureTerminal}
                          </Typography>
                        </Box>

                        <Box sx={{ textAlign: "center", pt: 1, minWidth: 80 }}>
                          <Typography variant="caption" color="text.secondary">
                            {formatDuration(leg.duration)}
                          </Typography>
                          <Divider sx={{ my: 0.5 }} />
                        </Box>

                        <Box sx={{ minWidth: 120 }}>
                          <Typography variant="body2" fontWeight={600}>
                            {leg.arrivalDateTime ? formatTime12(leg.arrivalDateTime) : 'TBD'}
                          </Typography>
                          <Typography variant="body2">{leg.arrivalAirport}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {leg.arrivalCityName} • Terminal {leg.arrivalTerminal}
                          </Typography>
                        </Box>
                      </Box>

                      <Typography variant="caption" color="text.secondary">
                        {formatDateWithWeekday(leg.departureDateTime)}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Pricing Details */}
        {flightDetails?.ticketFare && (
          <Card variant="outlined" sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Pricing Details
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">Base Fare</Typography>
                  <Typography variant="body2">
                    {flightDetails.ticketFare.currency} {flightDetails.ticketFare.totalBaseFareAmount}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">Taxes & Fees</Typography>
                  <Typography variant="body2">
                    {flightDetails.ticketFare.currency} {flightDetails.ticketFare.totalTaxAmount}
                  </Typography>
                </Box>
                <Divider sx={{ my: 1.5 }} />
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="subtitle1" fontWeight={600}>Total Amount</Typography>
                  <Typography variant="subtitle1" fontWeight={600} sx={{ color: "#EF7722" }}>
                    {flightDetails.ticketFare.currency} {flightDetails.ticketFare.publishedFare}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        )}

        {/* Traveler Information */}
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
          Passenger Information
        </Typography>

        <Grid container spacing={2}>
          {travelers.map((traveler: any, index: number) => (
            <Grid item xs={12} md={6} key={traveler.travelerId || index}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" fontWeight={500} sx={{ mb: 1 }}>
                    Passenger {index + 1} {traveler.lead && "(Primary Contact)"}
                  </Typography>

                  <Stack spacing={1}>
                    <Typography variant="body2">
                      {traveler.title} {traveler.firstName} {traveler.lastName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {traveler.gender} • {traveler.travelerType} • DOB: {formatDate(traveler.dateOfBirth)}
                    </Typography>
                    
                    {traveler.documentDetails && (
                      <Typography variant="caption" color="text.secondary">
                        {traveler.documentDetails.documentType}: {traveler.documentDetails.number}
                      </Typography>
                    )}

                    {traveler.additionalInfo && (
                      <Box sx={{ mt: 1 }}>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Baggage: {traveler.additionalInfo.baggage}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Cabin Baggage: {traveler.additionalInfo.cabinBaggage}
                        </Typography>
                      </Box>
                    )}

                    {traveler.ticket && (
                      <Box sx={{ mt: 1, p: 1, bgcolor: "#f5f5f5", borderRadius: 1 }}>
                        <Typography variant="caption" fontWeight={600} display="block">
                          Ticket: {traveler.ticket.ticketNumber}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Issued: {formatDate(traveler.ticket.issueDate)}
                        </Typography>
                      </Box>
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Contact Information */}
        {contactInfo && (
          <>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2, mt: 3 }}>
              Contact Information
            </Typography>
            <Card variant="outlined">
              <CardContent>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <EmailIcon color="action" />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Email
                        </Typography>
                        <Typography variant="body2" fontWeight={500}>
                          {contactInfo.email}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <PhoneIcon color="action" />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Phone
                        </Typography>
                        <Typography variant="body2" fontWeight={500}>
                          {contactInfo.phone}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </>
        )}
      </Paper>
    );
  };

  // Render booking response data (if needed in the future)
  const renderBookingResponse = (bookingData: any, index: number) => {
    return (
      <Paper key={index} sx={{ p: 3, mb: 3, borderRadius: 1, border: "1px solid #e0e0e0" }}>
        <Typography variant="h6" gutterBottom>
          Booking Response {index + 1}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Booking response data display can be implemented here when needed
        </Typography>
      </Paper>
    );
  };

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", p: { xs: 2, md: 3 }, bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Render all ticket responses */}
      {hasTicketResponses && bookingData.ticketResponses.map((ticketData, index) => 
        renderTicketResponse(ticketData, index)
      )}

      {/* Render all booking responses (if any) */}
      {hasBookingResponses && bookingData.bookingResponses.map((bookingData, index) => 
        renderBookingResponse(bookingData, index)
      )}

      {/* Action Buttons */}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
        <Button
          variant="contained"
          fullWidth
          onClick={handleGoHome}
          sx={{
            bgcolor: "#EF7722",
            "&:hover": { bgcolor: "#D65A0A" },
            textTransform: "none",
            py: 1.5,
          }}
        >
          Back to Home
        </Button>
        <Button
          variant="outlined"
          fullWidth
          startIcon={<DownloadIcon />}
          onClick={handleDownloadTicket}
          sx={{
            textTransform: "none",
            py: 1.5,
            color: "#EF7722",
            borderColor: "#EF7722",
            "&:hover": { borderColor: "#D65A0A", bgcolor: "rgba(239, 119, 34, 0.04)" }
          }}
        >
          Download Booking
        </Button>
        <Button
          variant="outlined"
          fullWidth
          startIcon={<PrintIcon />}
          onClick={handlePrint}
          sx={{
            textTransform: "none",
            py: 1.5,
            color: "#EF7722",
            borderColor: "#EF7722",
            "&:hover": { borderColor: "#D65A0A", bgcolor: "rgba(239, 119, 34, 0.04)" }
          }}
        >
          Print
        </Button>
      </Stack>

      {/* Important Notice */}
      <Alert severity="info" sx={{ borderRadius: 1 }}>
        Please arrive at the airport at least 2-3 hours before departure for international flights.
        Keep your booking reference and identification documents handy for check-in.
      </Alert>
    </Box>
  );
};

export default BookingConfirmationPage;