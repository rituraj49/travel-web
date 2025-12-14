import { useState } from "react";
import PersonIcon from "@mui/icons-material/Person";
import WcIcon from "@mui/icons-material/Wc";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DateRangeIcon from '@mui/icons-material/DateRange';
import {
  Box,
  Typography,
  Paper,
  Button,
  Stack,
  Divider,
  Card,
  CardContent,
  Alert,
  CircularProgress,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import {
  CheckCircle as CheckCircleIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  FlightTakeoff as FlightTakeoffIcon,
  ContentCopy as ContentCopyIcon,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { useNavigate } from "react-router-dom";
import BookingService from "../../services/bookingService";
import type { FlightOrderParams, Passenger, Phone, TravelerDetails, TravelerDocument, BookingResponse, ContactInfo, FlightOrderRequest } from "../../types/flightTypes";
import { bookFlight, initiatePayment, resetBooking } from "../../redux/slices/bookingSlice";
import { formatDate, formatTime12, formatDateWithWeekday } from "../../utils/dateFormatter";
import { resetSearch } from "../../redux/slices/flightSearchSlice";

interface BookingConfirmationProps {
  onBack: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ onBack }: BookingConfirmationProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedFlight, passengers, contact, passengersCount, fareQuote } = useAppSelector((state) => state.booking);

  const [bookingResponse, setBookingResponse] = useState<BookingResponse | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessPage, setShowSuccessPage] = useState(false);
  const [bookingError, setBookingError] = useState<string>("");
  const [copied, setCopied] = useState(false);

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
      // Prepare traveler data
      const travelers: TravelerDetails[] = passengers.slice(0, passengersCount).map((pass: Passenger, index: number) => ({
        title: pass.title,
        firstName: pass.firstName,
        lastName: pass.lastName,
        dateOfBirth: pass.dob,
        gender: pass.gender.toUpperCase(),
        email: contact.email, // Use contact email for all travelers
        travelerType: pass.travelerType || "ADULT",
        lead: index === 0, // First traveler is the lead
        phoneCountryCode: contact.countryCode, // Use contact countryCode
        phone: contact.phone, // Use contact phone
        passportDetails: {
          number: pass?.passport || "",
          expiryDate: pass.expiryDate || "",
          issuanceDate: pass.issuanceDate || "",
          nationality: pass.nationality || "",
        },
        address: {
          line1: contact.addressLine1 || "",
          line2: contact?.addressLine2 || "",
          city: contact.city || "",
          country: contact.country || "",
          countryCode: contact.countryCode || "",
        },
      }));

      // const flightOrderParams: FlightOrderRequest = {
      //   data: {
      //     type: "flight-order",
      //     flightOffers: [selectedFlight.pricingAdditionalInfo],
      //     travelers,
      //   },
      // };

      const flightOrderParams = {
        traceId: fareQuote?.[0]?.outboundFareQuote?.traceId || "",
        resultIndexOutbound: fareQuote?.[0]?.outboundFareQuote?.flightsAvailable?.flight?.[0]?.resultIndex || "",
        resultIndexInbound: fareQuote?.[1]?.inboundFareQuote?.flightsAvailable?.flight?.[0]?.resultIndex || "",
        travelers: [
          ...travelers
        ]
      }

      const outboundAmount = fareQuote?.[0]?.outboundFareQuote?.flightsAvailable.flight?.[0].publishedFare;
      const inboundAmount = fareQuote?.[1]?.inboundFareQuote?.flightsAvailable.flight?.[0].publishedFare;

      const obAmountNumber = outboundAmount ? Number(outboundAmount) : 0;
      const ibAmountNumber = inboundAmount ? Number(inboundAmount) : 0;

      const totalAmount = obAmountNumber + ibAmountNumber;

      const paymentRequest = {
        amount: totalAmount.toString(),
        firstName: travelers[0].firstName,
        email: travelers[0].email,
        phone: travelers[0].phone,
        bookingTicketingRequest: flightOrderParams
      }

      // console.log("payment req: ", paymentRequest)

      // const response = await dispatch(initiatePayment(paymentRequest)).unwrap();
      // console.log("response: ", response)
      // navigate("/payment/redirect");

      // Make the booking API call
      const response = await dispatch(bookFlight(flightOrderParams)).unwrap();

      setBookingResponse(response);
      setShowSuccessPage(true);
    } catch (error: any) {
      console.error("Booking confirmation failed:", error);
      setBookingError(error.message || "Booking failed. Please try again.");
    } finally {
      setIsProcessing(false);
      dispatch(resetSearch());
      // dispatch(resetBooking());
    }
  };




  // Handle navigation to home
  const handleGoHome = () => {
    navigate("/");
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

  // // Handle copy booking reference
  // const handleCopyReference = async () => {
  //   if (bookingResponse?.orderId) {
  //     try {
  //       await navigator.clipboard.writeText(bookingResponse.orderId);
  //       setCopied(true);
  //       setTimeout(() => setCopied(false), 2000);
  //     } catch (err) {
  //       console.error("Failed to copy:", err);
  //     }
  //   }
  // };

  // Show success page after booking
  // if (showSuccessPage && bookingResponse) {
  //   return (
  //     <Box sx={{ maxWidth: 900, mx: "auto", p: { xs: 2, md: 3 }, bgcolor: "grey.100", minHeight: "100vh" }}>
  //       {/* Success Header */}
  //       <Paper
  //         sx={{
  //           p: { xs: 3, md: 4 },
  //           mb: 3,
  //           borderRadius: 1,
  //           textAlign: "center",
  //           border: 1,
  //           borderColor: "divider"
  //         }}
  //       >
  //         <CheckCircleIcon sx={{ color: "success.main", fontSize: 56, mb: 2 }} />
  //         <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
  //           Booking Confirmed
  //         </Typography>
  //         <Divider sx={{ my: 2 }} />
  //         <Box sx={{ 
  //           bgcolor: "secondary.light", 
  //           opacity: 0.1,
  //           p: 2, 
  //           borderRadius: 1, 
  //           mb: 2, 
  //           border: 1, 
  //           borderColor: "secondary.main" 
  //         }}>
  //           <Typography variant="body2" color="text.secondary" gutterBottom>
  //             Booking Reference
  //           </Typography>
  //           <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
  //             <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: 1 }}>
  //               {bookingResponse.orderId}
  //             </Typography>
  //             <Button
  //               size="small"
  //               onClick={handleCopyReference}
  //               sx={{
  //                 minWidth: "auto",
  //                 p: 0.5,
  //                 color: copied ? "success.main" : "secondary.main",
  //                 "&:hover": { bgcolor: "secondary.light", opacity: 0.1 }
  //               }}
  //             >
  //               <ContentCopyIcon sx={{ fontSize: 18 }} />
  //             </Button>
  //           </Box>
  //           {copied && (
  //             <Typography variant="caption" sx={{ color: "success.main", mt: 0.5, display: "block" }}>
  //               Copied!
  //             </Typography>
  //           )}
  //         </Box>
  //         <Typography variant="body2" color="text.secondary">
  //           A confirmation email has been sent to {contact.email}
  //         </Typography>
  //       </Paper>

  // //       {/* Booking Summary */}
  // //       <Paper sx={{ p: 3, mb: 3, borderRadius: 1, border: 1, borderColor: "divider" }}>
  // //         <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
  // //           Booking Summary
  // //         </Typography>
  // //         <Divider sx={{ mb: 2 }} />

  // //         {/* Price Details */}
  // //         <Box sx={{ mb: 3 }}>
  // //           <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
  // //             <Typography variant="body2" color="text.secondary">Base Fare</Typography>
  // //             <Typography variant="body2">{bookingResponse.flightOffer.currencyCode} {bookingResponse.flightOffer.basePrice}</Typography>
  // //           </Box>
  // //           <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
  // //             <Typography variant="body2" color="text.secondary">Taxes & Fees</Typography>
  // //             <Typography variant="body2">
  // //               {bookingResponse.flightOffer.currencyCode} {(parseFloat(bookingResponse.flightOffer.totalPrice) - parseFloat(bookingResponse.flightOffer.basePrice)).toFixed(2)}
  // //             </Typography>
  // //           </Box>
  // //           <Divider sx={{ my: 1.5 }} />
  // //           <Box sx={{ display: "flex", justifyContent: "space-between" }}>
  // //             <Typography variant="subtitle1" fontWeight={600}>Total Amount</Typography>
  // //             <Typography variant="subtitle1" fontWeight={600} sx={{ color: "#EF7722" }}>
  // //               {bookingResponse.flightOffer.currencyCode} {bookingResponse.flightOffer.totalPrice}
  // //             </Typography>
  // //           </Box>
  // //         </Box>

  // //         {/* Travelers */}
  // //         <Typography variant="subtitle2" fontWeight={600} gutterBottom sx={{ mt: 3, mb: 2 }}>
  // //           Passenger Information
  // //         </Typography>
  // //         {bookingResponse.travelers.map((traveler, index) => (
  // //           <Box key={traveler.dateOfBirth} sx={{ mb: 2, pb: 2, borderBottom: index < bookingResponse.travelers.length - 1 ? 1 : "none", borderColor: "divider" }}>
  // //             <Typography variant="body2" fontWeight={600} gutterBottom>
  // //               Passenger {index + 1}
  // //             </Typography>
  // //             <Typography variant="body2" color="text.secondary">
  // //               {traveler.firstName} {traveler.lastName} • {traveler.gender}
  // //             </Typography>
  // //             <Typography variant="body2" color="text.secondary">
  // //               Date of Birth: {formatDate(traveler.dateOfBirth)}
  // //             </Typography>
  // //             {traveler.passportDetails?.number && (
  // //               <Typography variant="body2" color="text.secondary">
  // //                 Passport: {traveler.passportDetails.number}
  // //               </Typography>
  // //             )}
  // //           </Box>
  // //         ))}
  // //       </Paper>

  // //       {/* Flight Itinerary */}
  // //       <Paper sx={{ p: 3, mb: 3, borderRadius: 1, border: 1, borderColor: "divider" }}>
  // //         <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
  // //           Flight Itinerary
  // //         </Typography>
  // //         <Divider sx={{ mb: 2 }} />

  //         {bookingResponse.flightOffer.trips.map((trip) => (
  //           <Box key={trip.tripNo} sx={{ mb: 3 }}>
  //             {/* Trip Header */}
  //             <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, p: 2, bgcolor: "grey.50", borderRadius: 1 }}>
  //               <Box>
  //                 <Typography variant="subtitle1" fontWeight={600}>
  //                   {trip.from} → {trip.to}
  //                 </Typography>
  //                 <Typography variant="body2" color="text.secondary">
  //                   {trip.stops === 0 ? "Non-stop" : `${trip.stops} stop${trip.stops > 1 ? "s" : ""}`} • {trip.totalFlightDuration}
  //                 </Typography>
  //               </Box>
  //               <Chip label={trip.tripType} size="small" sx={{ 
  //                 bgcolor: "secondary.light", 
  //                 opacity: 0.1,
  //                 color: "secondary.main", 
  //                 border: 1, 
  //                 borderColor: "secondary.main" 
  //               }} />
  //             </Box>

  // //             {/* Flight Legs */}
  // //             {trip.legs.map((leg, legIndex) => (
  // //               <Box key={leg.legNo}>
  // //                 <Box sx={{ display: "flex", gap: 2, mb: 2, pl: 2 }}>
  // //                   <FlightTakeoffIcon sx={{ color: "text.secondary", mt: 0.5 }} />
  // //                   <Box sx={{ flex: 1 }}>
  // //                     <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
  // //                       <Box>
  // //                         <Typography variant="body2" fontWeight={600}>
  // //                           {leg.carrierCode} {leg.flightNumber}
  // //                         </Typography>
  // //                         <Typography variant="caption" color="text.secondary">
  // //                           {leg.aircraftCode}
  // //                         </Typography>
  // //                       </Box>
  // //                     </Box>

  // //                     <Box sx={{ display: "flex", gap: 4, mb: 1 }}>
  // //                       <Box>
  // //                         <Typography variant="body2" fontWeight={600}>
  // //                           {formatTime12(leg.departureDateTime)}
  // //                         </Typography>
  // //                         <Typography variant="body2">{leg.departureAirport}</Typography>
  // //                         <Typography variant="caption" color="text.secondary">
  // //                           Terminal {leg.departureTerminal}
  // //                         </Typography>
  // //                       </Box>

  // //                       <Box sx={{ textAlign: "center", pt: 1 }}>
  // //                         <Typography variant="caption" color="text.secondary">
  // //                           {leg.duration}
  // //                         </Typography>
  // //                         <Divider sx={{ my: 0.5 }} />
  // //                       </Box>

  // //                       <Box>
  // //                         <Typography variant="body2" fontWeight={600}>
  // //                           {formatTime12(leg.arrivalDateTime)}
  // //                         </Typography>
  // //                         <Typography variant="body2">{leg.arrivalAirport}</Typography>
  // //                         <Typography variant="caption" color="text.secondary">
  // //                           Terminal {leg.arrivalTerminal}
  // //                         </Typography>
  // //                       </Box>
  // //                     </Box>

  // //                     <Typography variant="caption" color="text.secondary">
  // //                       {formatDateWithWeekday(leg.departureDateTime)}
  // //                     </Typography>
  // //                   </Box>
  // //                 </Box>

  // //                 {/* Layover */}
  // //                 {leg.layoverAfter && legIndex < trip.legs.length - 1 && (
  // //                   <Box sx={{ pl: 2, py: 1.5, mb: 2, borderLeft: 2, borderLeftStyle: "dashed", borderColor: "divider", ml: 2 }}>
  // //                     <Typography variant="body2" color="text.secondary">
  // //                       Layover: {leg.layoverAfter} at {leg.arrivalAirport}
  // //                     </Typography>
  // //                   </Box>
  // //                 )}
  // //               </Box>
  // //             ))}
  // //           </Box>
  // //         ))}
  // //       </Paper>

  //       {/* Action Buttons */}
  //       <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
  //         <Button
  //           variant="contained"
  //           fullWidth
  //           onClick={handleGoHome}
  //           sx={{
  //             textTransform: "none",
  //             py: 1.5,
  //           }}
  //         >
  //           Back to Home
  //         </Button>
  //         <Button
  //           variant="outlined"
  //           color="secondary"
  //           fullWidth
  //           startIcon={<DownloadIcon />}
  //           onClick={handleDownloadTicket}
  //           sx={{
  //             textTransform: "none",
  //             py: 1.5,
  //           }}
  //         >
  //           Download Booking
  //         </Button>
  //         <Button
  //           variant="outlined"
  //           color="secondary"
  //           fullWidth
  //           startIcon={<PrintIcon />}
  //           onClick={handlePrint}
  //           sx={{
  //             textTransform: "none",
  //             py: 1.5,
  //           }}
  //         >
  //           Print
  //         </Button>
  //       </Stack>

  //       {/* Important Notice */}
  //       <Alert severity="info" sx={{ borderRadius: 1 }}>
  //         Please arrive at the airport at least 2-3 hours before departure for international flights.
  //       </Alert>
  //     </Box>
  //   );
  // }

  // Check if flight is selected
  if (!selectedFlight) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          No flight selected. Please go back and select a flight.
        </Typography>
        <Button variant="outlined" color="secondary" onClick={onBack} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Paper>
    );
  }

  // const trip = selectedFlight.trips[0];
  // const firstLeg = trip.legs[0];
  // const lastLeg = trip.legs[trip.legs.length - 1];

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", p: 3 }}>
      {/* Header */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 1,
          border: "1px solid #e0e0e0"
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          Review & Confirm Booking
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Please review all details before confirming your booking
        </Typography>

        {bookingError && (
          <Alert severity="error" sx={{ mt: 2, borderRadius: 1 }}>
            {bookingError}
          </Alert>
        )}
      </Paper>

      {/* Flight Details */}
      {/* <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 1,
          border: 1,
          borderColor: "divider"
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Flight Details
        </Typography>
        <Divider sx={{ mb: 3 }} />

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
                      {formatDate(firstLeg.departureDateTime)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(lastLeg.arrivalDateTime)}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" fontWeight={500}>
                      {formatTime12(firstLeg.departureDateTime)}
                    </Typography>
                    <Typography variant="body2" fontWeight={500}>
                      {formatTime12(lastLeg.arrivalDateTime)}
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
                    <Typography variant="h6" fontWeight={600} sx={{ color: "secondary.main" }}>
                      {selectedFlight.currencyCode} {selectedFlight.totalPrice}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper> */}

      {/* Passenger Details */}
      {/* Combined Passenger + Contact Information Section */}
<Paper
  sx={{
    p: 4,
    mb: 5,
    borderRadius: 4,
    border: "1px solid",
    borderColor: "divider",
    background: "linear-gradient(180deg, #ffffff, #f8f9ff)",
    boxShadow: "0 6px 22px rgba(0,0,0,0.08)",
  }}
>

  {/* Passenger Header */}
  <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, letterSpacing: "0.5px" }}>
    Passenger Details
  </Typography>

  <Divider sx={{ mb: 3 }} />

  {/* Passenger Cards */}
  <Grid container spacing={3} sx={{ mb: 5 }}>
    {passengers.slice(0, passengersCount).map((passenger, index) => (
      <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
        <Card
          sx={{
            p: 2.5,
            borderRadius: 4,
            background: index === 0
              ? "linear-gradient(180deg, #f0f4ff, #ffffff)"
              : "#ffffff",
            border: "1px solid",
            borderColor: index === 0 ? "primary.main" : "divider",
            boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
            transition: "0.26s",
            height: "100%",
            "&:hover": {
              transform: "translateY(-6px)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
            },
          }}
        >
          <CardContent sx={{ p: 0 }}>
            <Typography
              variant="subtitle1"
              fontWeight={700}
              sx={{
                mb: 1.5,
                color: index === 0 ? "primary.main" : "text.primary",
              }}
            >
              Passenger {index + 1}{" "}
              {index === 0 && (
                <Typography
                  component="span"
                  sx={{ color: "secondary.main", fontSize: "0.8rem" }}
                >
                  • Primary Contact
                </Typography>
              )}
            </Typography>

            <Stack spacing={1.8}>

              <Stack direction="row" spacing={1.2} alignItems="center">
                <Box
                  sx={{
                    p: 0.8,
                    borderRadius: "50%",
                    backgroundColor: "primary.light",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
                  }}
                >
                  <PersonIcon sx={{ fontSize: 18, color: "primary.main" }} />
                </Box>
                <Typography variant="body2" fontWeight={600}>
                  {passenger.title} {passenger.firstName} {passenger.lastName}
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.2} alignItems="center">
                <Box
                  sx={{
                    p: 0.7,
                    borderRadius: "50%",
                    backgroundColor: "rgba(0,0,0,0.05)",
                  }}
                >
                  <WcIcon sx={{ fontSize: 17, color: "text.secondary" }} />
                </Box>
                <Typography variant="caption" color="text.secondary">
                  {passenger.gender}
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.2} alignItems="center">
                <Box
                  sx={{
                    p: 0.7,
                    borderRadius: "50%",
                    backgroundColor: "rgba(0,0,0,0.05)",
                  }}
                >
                  <CalendarMonthIcon sx={{ fontSize: 17, color: "text.secondary" }} />
                </Box>
                <Typography variant="caption" color="text.secondary">
                  DOB: {formatDate(passenger.dob)}
                </Typography>
              </Stack>

              {passenger.passport && (
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <Box
                    sx={{
                      p: 0.7,
                      borderRadius: "50%",
                      backgroundColor: "rgba(0,0,0,0.05)",
                    }}
                  >
                    <FlightTakeoffIcon
                      sx={{ fontSize: 17, color: "text.secondary" }}
                    />
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    Passport: {passenger.passport}
                  </Typography>
                </Stack>
              )}

              {passenger.issuanceDate && (
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <Box
                    sx={{
                      p: 0.7,
                      borderRadius: "50%",
                      backgroundColor: "rgba(0,0,0,0.05)",
                    }}
                  >
                    <DateRangeIcon
                      sx={{ fontSize: 17, color: "text.secondary" }}
                    />
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    Passport Issue Date: {passenger.issuanceDate}
                  </Typography>
                </Stack>
              )}

              {passenger.expiryDate && (
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <Box
                    sx={{
                      p: 0.7,
                      borderRadius: "50%",
                      backgroundColor: "rgba(0,0,0,0.05)",
                    }}
                  >
                    <DateRangeIcon
                      sx={{ fontSize: 17, color: "text.secondary" }}
                    />
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    Passport Expiry Date: {passenger.expiryDate}
                  </Typography>
                </Stack>
              )}

            </Stack>
          </CardContent>
        </Card>
      </Grid>
    ))}
  </Grid>

  {/* Contact Information */}
  <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, letterSpacing: "0.5px" }}>
    Contact Information
  </Typography>

  <Divider sx={{ mb: 3 }} />

  <Grid container spacing={3}>
    {/* Email Box */}
    <Grid size={{ xs: 12, sm: 6 }}>
      <Stack
        direction="row"
        spacing={3}
        alignItems="center"
        sx={{
          p: 3,
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          background: "linear-gradient(180deg, #f0f6ff, #ffffff)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
        }}
      >
        <EmailIcon sx={{ fontSize: 32, color: "primary.main" }} />

        <Box>
          <Typography variant="body2" color="text.secondary">
            Email
          </Typography>
          <Typography variant="body1" fontWeight={700}>
            {contact.email}
          </Typography>
        </Box>
      </Stack>
    </Grid>

    {/* Phone Box */}
    <Grid size={{ xs: 12, sm: 6 }}>
      <Stack
        direction="row"
        spacing={3}
        alignItems="center"
        sx={{
          p: 3,
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          background: "linear-gradient(180deg, #f0f6ff, #ffffff)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
        }}
      >
        <PhoneIcon sx={{ fontSize: 32, color: "primary.main" }} />

        <Box>
          <Typography variant="body2" color="text.secondary">
            Phone
          </Typography>
          <Typography variant="body1" fontWeight={700}>
            {contact.countryCode} {contact.phone}
          </Typography>
        </Box>
      </Stack>
    </Grid>
  </Grid>
</Paper>

      {/* Important Information */}
      <Alert severity="info" sx={{ mb: 3, borderRadius: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
          Important Information
        </Typography>
        <Typography variant="body2" component="div" sx={{ lineHeight: 1.8 }}>
          • Please arrive at least 2-3 hours before departure<br />
          • Valid photo ID and passport required for check-in<br />
          • By confirming, you agree to the airline's terms and conditions
        </Typography>
      </Alert>

      {/* Action Buttons */}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "space-between" }}>
        <Button
          variant="outlined"
          color="secondary"
          onClick={onBack}
          disabled={isProcessing}
          sx={{ textTransform: "none", px: 3, py: 1.5 }}
        >
          Back
        </Button>

        <Button
          variant="contained"
          onClick={handleConfirmBooking}
          disabled={isProcessing}
          startIcon={isProcessing ? <CircularProgress size={20} color="inherit" /> : <CheckCircleIcon />}
          sx={{
            textTransform: "none",
            px: 4,
            py: 1.5,
          }}
        >
          {isProcessing ? "Processing..." : "Confirm Booking"}
        </Button>
      </Stack>
    </Box>
  );
};

export default BookingConfirmation;
