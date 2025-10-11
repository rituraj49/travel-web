import { useState } from "react";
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Grid,
} from "@mui/material";
import {
  CheckCircle as CheckCircleIcon,
  Flight as FlightIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  CreditCard as CreditCardIcon,
  Chair as ChairIcon,
  Restaurant as RestaurantIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  Share as ShareIcon,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { useNavigate } from "react-router-dom";
import BookingService from "../../services/bookingService";
import type { FlightOrderParams, Passenger, Phone, TravelerDetails, TravelerDocument } from "../../types/flightTypes";
import { bookFlight } from "../../redux/slices/bookingSlice";

interface BookingConfirmationProps {
  onBack: () => void;
}

interface BookingDetails {
  bookingReference: string;
  ticketNumber: string;
  bookingDate: string;
  status: "confirmed" | "pending" | "failed";
  totalAmount: number;
  currencyCode: string;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ onBack }: BookingConfirmationProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedFlight, passengers, contact, passengersCount } = useAppSelector((state) => state.booking);
  
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showDownloadDialog, setShowDownloadDialog] = useState(false);
  const [bookingError, setBookingError] = useState<string>("");

  // Generate mock booking details
  const generateBookingDetails = (): BookingDetails => {
    const bookingRef = `SKY${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    const ticketNumber = `${Math.floor(Math.random() * 900000) + 100000}`;
    
    return {
      bookingReference: bookingRef,
      ticketNumber: ticketNumber,
      bookingDate: new Date().toISOString(),
      status: "confirmed",
      totalAmount: selectedFlight?.totalPrice || 0,
      currencyCode: selectedFlight?.currencyCode || "USD",
    };
  };

  // Handle booking confirmation
  const handleConfirmBooking = async () => {
    setIsProcessing(true);
    setBookingError("");
    
    try {
      // Validate booking data
      const validation = BookingService.validateBookingData(
        passengers.slice(0, passengersCount),
        contact,
        selectedFlight
      );

      if (!validation.isValid) {
        setBookingError(validation.errors.join(", "));
        setIsProcessing(false);
        return;
      }

      // Create the actual booking using the API
      // const bookingResponse = await BookingService.createBooking(
      //   selectedFlight,
      //   passengers.slice(0, passengersCount),
      //   contact
      // );
     const phones: Phone[] = [{
        deviceType: "MOBILE",
        number: contact.phone,
        countryCallingCode: contact.countryCode
      }];

      
      const travelers: TravelerDetails[] = passengers.map((pass: Passenger, index: number) => {
        const documents: TravelerDocument[] = [{
            number: pass.passport || "",
            expiryDate: pass.expiryDate || "",
            issuanceCountry: pass.nationality || "",
            nationality: pass.nationality || "",
            documentType: "PASSPORT",
            holder: true,
        }]
        
        return {
            id: index + 1 + "",
            dateOfBirth: pass.dob,
            gender: pass.gender.toUpperCase(),
            firstName: pass.firstName,
            lastName: pass.lastName,
            email: contact.email,
            phones: phones,
            documents: documents,
        }
      });

      const flightOrderParams: FlightOrderParams = {
        flightOffer: selectedFlight.pricingAdditionalInfo,
        travelers: travelers
      }

      const bookingResponse = await dispatch(bookFlight(flightOrderParams)).unwrap();
      console.log("booking response: ", bookingResponse);

      // Generate display details
      const details: BookingDetails = {
        bookingReference: BookingService.formatBookingReference(bookingResponse.orderId),
        ticketNumber: bookingResponse?.data?.associatedRecords?.[0]?.reference || "N/A",
        bookingDate: new Date().toISOString(),
        status: "confirmed",
        // totalAmount: selectedFlight?.totalPrice || 0,
        totalAmount: bookingResponse.totalPrice || selectedFlight?.totalPrice || 0,
        currencyCode: bookingResponse?.currencyCode || "USD",
      };

      setBookingDetails(details);
      setShowSuccessDialog(true);
    } catch (error: any) {
      console.error("Booking confirmation failed:", error);
      setBookingError(error.message || "Booking failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  // Handle download options
  const handleDownload = (format: "pdf" | "email") => {
    if (format === "pdf") {
      // Simulate PDF download
      console.log("Downloading PDF...");
      setShowDownloadDialog(false);
    } else if (format === "email") {
      // Simulate email sending
      console.log("Sending email...");
      setShowDownloadDialog(false);
    }
  };

  // Handle navigation to home
  const handleGoHome = () => {
    setShowSuccessDialog(false);
    navigate("/");
  };

  if (!selectedFlight) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          No flight selected. Please go back and select a flight.
        </Typography>
        <Button onClick={onBack} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Paper>
    );
  }

  const trip = selectedFlight.trips[0];
  const firstLeg = trip.legs[0];
  const lastLeg = trip.legs[trip.legs.length - 1];

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", p: 3 }}>
      {/* Header */}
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
          Review & Confirm Booking
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Please review all details before confirming your booking
        </Typography>
        
        {bookingError && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {bookingError}
          </Alert>
        )}
      </Paper>

      {/* Flight Details */}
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
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <FlightIcon sx={{ color: "#EF7722", mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Flight Details
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="subtitle1" fontWeight={500} sx={{ mb: 2 }}>
                  Outbound Flight
                </Typography>
                
                <Stack spacing={2}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="h6" fontWeight={600}>
                      {firstLeg.departureAirport}
                    </Typography>
                    <Typography variant="h6" fontWeight={600}>
                      {lastLeg.arrivalAirport}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" color="text.secondary">
                      {new Date(firstLeg.departureDateTime).toLocaleDateString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {new Date(lastLeg.arrivalDateTime).toLocaleDateString()}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" fontWeight={500}>
                      {new Date(firstLeg.departureDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                    <Typography variant="body2" fontWeight={500}>
                      {new Date(lastLeg.arrivalDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                  </Box>
                  
                  <Divider />
                  
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" color="text.secondary">
                      Duration
                    </Typography>
                    <Typography variant="body2" fontWeight={500}>
                      {trip.totalFlightDuration}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" color="text.secondary">
                      Stops
                    </Typography>
                    <Typography variant="body2" fontWeight={500}>
                      {trip.stops === 0 ? "Non-stop" : `${trip.stops} stop${trip.stops > 1 ? "s" : ""}`}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" color="text.secondary">
                      Airline
                    </Typography>
                    <Typography variant="body2" fontWeight={500}>
                      {firstLeg.carrierName}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="subtitle1" fontWeight={500} sx={{ mb: 2 }}>
                  Pricing Details
                </Typography>
                
                <Stack spacing={2}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" color="text.secondary">
                      Base Fare
                    </Typography>
                    <Typography variant="body2">
                      {selectedFlight.currencyCode} {selectedFlight.totalPrice}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" color="text.secondary">
                      Taxes & Fees
                    </Typography>
                    <Typography variant="body2">
                      {selectedFlight.currencyCode} 0
                    </Typography>
                  </Box>
                  
                  <Divider />
                  
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="h6" fontWeight={600}>
                      Total Amount
                    </Typography>
                    <Typography variant="h6" fontWeight={600} sx={{ color: "#EF7722" }}>
                      {selectedFlight.currencyCode} {selectedFlight.totalPrice}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>

      {/* Passenger Details */}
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
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <PersonIcon sx={{ color: "#EF7722", mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Passenger Details
          </Typography>
        </Box>

        <Grid container spacing={2}>
          {passengers.slice(0, passengersCount).map((passenger, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" fontWeight={500} sx={{ mb: 1 }}>
                    Passenger {index + 1} {index === 0 && "(Primary Contact)"}
                  </Typography>
                  
                  <Stack spacing={1}>
                    <Typography variant="body2">
                      {passenger.title} {passenger.firstName} {passenger.lastName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {passenger.gender} • DOB: {new Date(passenger.dob).toLocaleDateString()}
                    </Typography>
                    {passenger.passport && (
                      <Typography variant="caption" color="text.secondary">
                        Passport: {passenger.passport}
                      </Typography>
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Contact Information */}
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
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <EmailIcon sx={{ color: "#EF7722", mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Contact Information
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Stack direction="row" spacing={2} alignItems="center">
              <EmailIcon color="action" />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Email
                </Typography>
                <Typography variant="body2" fontWeight={500}>
                  {contact.email}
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
                  {contact.countryCode} {contact.phone}
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      {/* Terms and Conditions */}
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
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Terms & Conditions
        </Typography>
        
        <Alert severity="info" sx={{ mb: 2 }}>
          By confirming this booking, you agree to our terms and conditions, cancellation policy, and baggage allowance rules.
        </Alert>
        
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
          • All bookings are subject to airline terms and conditions<br/>
          • Cancellation and refund policies vary by fare type<br/>
          • Please arrive at the airport at least 2 hours before departure for international flights<br/>
          • Valid photo ID is required for check-in<br/>
          • Baggage allowance is as per airline policy<br/>
          • Any changes to booking may incur additional charges
        </Typography>
      </Paper>

      {/* Action Buttons */}
      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
        <Button
          variant="outlined"
          onClick={onBack}
          disabled={isProcessing}
          sx={{ textTransform: "none", px: 4, py: 1.5 }}
        >
          Back to Add-ons
        </Button>
        
        <Button
          variant="contained"
          onClick={handleConfirmBooking}
          disabled={isProcessing}
          startIcon={isProcessing ? <CircularProgress size={20} color="inherit" /> : <CheckCircleIcon />}
          sx={{
            bgcolor: "#EF7722",
            "&:hover": { bgcolor: "#D65A0A" },
            textTransform: "none",
            px: 4,
            py: 1.5,
          }}
        >
          {isProcessing ? "Confirming Booking..." : "Confirm Booking"}
        </Button>
      </Box>

      {/* Success Dialog */}
      <Dialog
        open={showSuccessDialog}
        onClose={() => setShowSuccessDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ textAlign: "center", pb: 1 }}>
          <CheckCircleIcon sx={{ color: "success.main", fontSize: 48, mb: 2 }} />
          <Typography variant="h5" sx={{ fontWeight: 600, color: "success.main" }}>
            Booking Confirmed!
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ textAlign: "center" }}>
          {bookingDetails && (
            <Stack spacing={2}>
              <Typography variant="h6" fontWeight={500}>
                Booking Reference: {bookingDetails.bookingReference}
              </Typography>
              
              <Typography variant="body2" color="text.secondary">
                Your booking has been confirmed and tickets have been issued. 
                A confirmation email has been sent to {contact.email}
              </Typography>
              
              <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 3 }}>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={() => setShowDownloadDialog(true)}
                  sx={{ textTransform: "none" }}
                >
                  Download
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<PrintIcon />}
                  onClick={() => window.print()}
                  sx={{ textTransform: "none" }}
                >
                  Print
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<ShareIcon />}
                  onClick={() => setShowDownloadDialog(true)}
                  sx={{ textTransform: "none" }}
                >
                  Share
                </Button>
              </Box>
            </Stack>
          )}
        </DialogContent>
        
        <DialogActions sx={{ justifyContent: "center", pb: 3 }}>
          <Button
            variant="contained"
            onClick={handleGoHome}
            sx={{
              bgcolor: "#EF7722",
              "&:hover": { bgcolor: "#D65A0A" },
              textTransform: "none",
              px: 4,
            }}
          >
            Go to Home
          </Button>
        </DialogActions>
      </Dialog>

      {/* Download Options Dialog */}
      <Dialog
        open={showDownloadDialog}
        onClose={() => setShowDownloadDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Download Options</DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => handleDownload("pdf")}
              sx={{ textTransform: "none", py: 1.5 }}
            >
              Download as PDF
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => handleDownload("email")}
              sx={{ textTransform: "none", py: 1.5 }}
            >
              Email Booking Details
            </Button>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDownloadDialog(false)}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BookingConfirmation;
