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
import type { FlightOrderParams, Passenger, Phone, TravelerDetails, TravelerDocument, BookingResponse } from "../../types/flightTypes";
import { bookFlight, initiatePayment } from "../../redux/slices/bookingSlice";
import { formatDate, formatTime12, formatDateWithWeekday } from "../../utils/dateFormatter";

interface BookingConfirmationProps {
  onBack: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ onBack }: BookingConfirmationProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedFlight, passengers, contact, passengersCount, flightBooking } = useAppSelector((state) => state.booking);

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

      // Prepare phone data
      const phones: Phone[] = [{
        deviceType: "MOBILE",
        number: contact.phone,
        countryCallingCode: contact.countryCode
      }];

      // Prepare traveler data
      const travelers: TravelerDetails[] = passengers.slice(0, passengersCount).map((pass: Passenger, index: number) => {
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

      const paymentRequest = {
        amount: selectedFlight.totalPrice,
        firstName: travelers[0].firstName,
        email: travelers[0].email,
        phone: phones[0].countryCallingCode + phones[0].number,
        bookingType: "FLIGHT",
        bookingRequest: flightOrderParams
      }

      console.log("payment req: ", paymentRequest)

      // const response = await dispatch(initiatePayment(paymentRequest)).unwrap();
      // console.log("response: ", response)
      // navigate("/payment/redirect");

      // Make the booking API call
      const response = await dispatch(bookFlight(flightOrderParams)).unwrap();
      console.log("Booking response: ", response);

      navigate("/confirmation")
      setBookingResponse(response);
      setShowSuccessPage(true);
    } catch (error: any) {
      console.error("Booking confirmation failed:", error);
      setBookingError(error.message || "Booking failed. Please try again.");
    } finally {
      setIsProcessing(false);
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

  // Handle copy booking reference
  const handleCopyReference = async () => {
    if (bookingResponse?.orderId) {
      try {
        await navigator.clipboard.writeText(bookingResponse.orderId);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy:", err);
      }
    }
  };

  // // Show success page after booking
  // if (showSuccessPage && bookingResponse) {
  //   return (
  //     <Box sx={{ maxWidth: 900, mx: "auto", p: { xs: 2, md: 3 }, bgcolor: "#f5f5f5", minHeight: "100vh" }}>
  //       {/* Success Header */}
  //       <Paper
  //         sx={{
  //           p: { xs: 3, md: 4 },
  //           mb: 3,
  //           borderRadius: 1,
  //           textAlign: "center",
  //           border: "1px solid #e0e0e0"
  //         }}
  //       >
  //         <CheckCircleIcon sx={{ color: "#4caf50", fontSize: 56, mb: 2 }} />
  //         <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
  //           Booking Confirmed
  //         </Typography>
  //         <Divider sx={{ my: 2 }} />
  //         <Box sx={{ bgcolor: "#fff4ec", p: 2, borderRadius: 1, mb: 2, border: "1px solid #EF7722" }}>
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
  //                 color: copied ? "#4caf50" : "#EF7722",
  //                 "&:hover": { bgcolor: "rgba(239, 119, 34, 0.1)" }
  //               }}
  //             >
  //               <ContentCopyIcon sx={{ fontSize: 18 }} />
  //             </Button>
  //           </Box>
  //           {copied && (
  //             <Typography variant="caption" sx={{ color: "#4caf50", mt: 0.5, display: "block" }}>
  //               Copied!
  //             </Typography>
  //           )}
  //         </Box>
  //         <Typography variant="body2" color="text.secondary">
  //           A confirmation email has been sent to {contact.email}
  //         </Typography>
  //       </Paper>

  //       {/* Booking Summary */}
  //       <Paper sx={{ p: 3, mb: 3, borderRadius: 1, border: "1px solid #e0e0e0" }}>
  //         <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
  //           Booking Summary
  //         </Typography>
  //         <Divider sx={{ mb: 2 }} />

  //         {/* Price Details */}
  //         <Box sx={{ mb: 3 }}>
  //           <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
  //             <Typography variant="body2" color="text.secondary">Base Fare</Typography>
  //             <Typography variant="body2">{bookingResponse.flightOffer.currencyCode} {bookingResponse.flightOffer.basePrice}</Typography>
  //           </Box>
  //           <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
  //             <Typography variant="body2" color="text.secondary">Taxes & Fees</Typography>
  //             <Typography variant="body2">
  //               {bookingResponse.flightOffer.currencyCode} {(parseFloat(bookingResponse.flightOffer.totalPrice) - parseFloat(bookingResponse.flightOffer.basePrice)).toFixed(2)}
  //             </Typography>
  //           </Box>
  //           <Divider sx={{ my: 1.5 }} />
  //           <Box sx={{ display: "flex", justifyContent: "space-between" }}>
  //             <Typography variant="subtitle1" fontWeight={600}>Total Amount</Typography>
  //             <Typography variant="subtitle1" fontWeight={600} sx={{ color: "#EF7722" }}>
  //               {bookingResponse.flightOffer.currencyCode} {bookingResponse.flightOffer.totalPrice}
  //             </Typography>
  //           </Box>
  //         </Box>

  //         {/* Travelers */}
  //         <Typography variant="subtitle2" fontWeight={600} gutterBottom sx={{ mt: 3, mb: 2 }}>
  //           Passenger Information
  //         </Typography>
  //         {bookingResponse.travelers.map((traveler, index) => (
  //           <Box key={traveler.id} sx={{ mb: 2, pb: 2, borderBottom: index < bookingResponse.travelers.length - 1 ? "1px solid #e0e0e0" : "none" }}>
  //             <Typography variant="body2" fontWeight={600} gutterBottom>
  //               Passenger {index + 1}
  //             </Typography>
  //             <Typography variant="body2" color="text.secondary">
  //               {traveler.firstName} {traveler.lastName} • {traveler.gender}
  //             </Typography>
  //             <Typography variant="body2" color="text.secondary">
  //               Date of Birth: {formatDate(traveler.dateOfBirth)}
  //             </Typography>
  //             {traveler.documents && traveler.documents.length > 0 && (
  //               <Typography variant="body2" color="text.secondary">
  //                 Passport: {traveler.documents[0].number}
  //               </Typography>
  //             )}
  //           </Box>
  //         ))}
  //       </Paper>

  //       {/* Flight Itinerary */}
  //       <Paper sx={{ p: 3, mb: 3, borderRadius: 1, border: "1px solid #e0e0e0" }}>
  //         <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
  //           Flight Itinerary
  //         </Typography>
  //         <Divider sx={{ mb: 2 }} />

  //         {bookingResponse.flightOffer.trips.map((trip) => (
  //           <Box key={trip.tripNo} sx={{ mb: 3 }}>
  //             {/* Trip Header */}
  //             <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, p: 2, bgcolor: "#f9f9f9", borderRadius: 1 }}>
  //               <Box>
  //                 <Typography variant="subtitle1" fontWeight={600}>
  //                   {trip.from} → {trip.to}
  //                 </Typography>
  //                 <Typography variant="body2" color="text.secondary">
  //                   {trip.stops === 0 ? "Non-stop" : `${trip.stops} stop${trip.stops > 1 ? "s" : ""}`} • {trip.totalFlightDuration}
  //                 </Typography>
  //               </Box>
  //               <Chip label={trip.tripType} size="small" sx={{ bgcolor: "#fff4ec", color: "#EF7722", border: "1px solid #EF7722" }} />
  //             </Box>

  //             {/* Flight Legs */}
  //             {trip.legs.map((leg, legIndex) => (
  //               <Box key={leg.legNo}>
  //                 <Box sx={{ display: "flex", gap: 2, mb: 2, pl: 2 }}>
  //                   <FlightTakeoffIcon sx={{ color: "text.secondary", mt: 0.5 }} />
  //                   <Box sx={{ flex: 1 }}>
  //                     <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
  //                       <Box>
  //                         <Typography variant="body2" fontWeight={600}>
  //                           {leg.carrierCode} {leg.flightNumber}
  //                         </Typography>
  //                         <Typography variant="caption" color="text.secondary">
  //                           {leg.aircraftCode}
  //                         </Typography>
  //                       </Box>
  //                     </Box>

  //                     <Box sx={{ display: "flex", gap: 4, mb: 1 }}>
  //                       <Box>
  //                         <Typography variant="body2" fontWeight={600}>
  //                           {formatTime12(leg.departureDateTime)}
  //                         </Typography>
  //                         <Typography variant="body2">{leg.departureAirport}</Typography>
  //                         <Typography variant="caption" color="text.secondary">
  //                           Terminal {leg.departureTerminal}
  //                         </Typography>
  //                       </Box>

  //                       <Box sx={{ textAlign: "center", pt: 1 }}>
  //                         <Typography variant="caption" color="text.secondary">
  //                           {leg.duration}
  //                         </Typography>
  //                         <Divider sx={{ my: 0.5 }} />
  //                       </Box>

  //                       <Box>
  //                         <Typography variant="body2" fontWeight={600}>
  //                           {formatTime12(leg.arrivalDateTime)}
  //                         </Typography>
  //                         <Typography variant="body2">{leg.arrivalAirport}</Typography>
  //                         <Typography variant="caption" color="text.secondary">
  //                           Terminal {leg.arrivalTerminal}
  //                         </Typography>
  //                       </Box>
  //                     </Box>

  //                     <Typography variant="caption" color="text.secondary">
  //                       {formatDateWithWeekday(leg.departureDateTime)}
  //                     </Typography>
  //                   </Box>
  //                 </Box>

  //                 {/* Layover */}
  //                 {leg.layoverAfter && legIndex < trip.legs.length - 1 && (
  //                   <Box sx={{ pl: 2, py: 1.5, mb: 2, borderLeft: "2px dashed #e0e0e0", ml: 2 }}>
  //                     <Typography variant="body2" color="text.secondary">
  //                       Layover: {leg.layoverAfter} at {leg.arrivalAirport}
  //                     </Typography>
  //                   </Box>
  //                 )}
  //               </Box>
  //             ))}
  //           </Box>
  //         ))}
  //       </Paper>

  //       {/* Action Buttons */}
  //       <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
  //         <Button
  //           variant="contained"
  //           fullWidth
  //           onClick={handleGoHome}
  //           sx={{
  //             bgcolor: "#EF7722",
  //             "&:hover": { bgcolor: "#D65A0A" },
  //             textTransform: "none",
  //             py: 1.5,
  //           }}
  //         >
  //           Back to Home
  //         </Button>
  //         <Button
  //           variant="outlined"
  //           fullWidth
  //           startIcon={<DownloadIcon />}
  //           onClick={handleDownloadTicket}
  //           sx={{
  //             textTransform: "none",
  //             py: 1.5,
  //             color: "#EF7722",
  //             borderColor: "#EF7722",
  //             "&:hover": { borderColor: "#D65A0A", bgcolor: "rgba(239, 119, 34, 0.04)" }
  //           }}
  //         >
  //           Download Booking
  //         </Button>
  //         <Button
  //           variant="outlined"
  //           fullWidth
  //           startIcon={<PrintIcon />}
  //           onClick={handlePrint}
  //           sx={{
  //             textTransform: "none",
  //             py: 1.5,
  //             color: "#EF7722",
  //             borderColor: "#EF7722",
  //             "&:hover": { borderColor: "#D65A0A", bgcolor: "rgba(239, 119, 34, 0.04)" }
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
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 1,
          border: "1px solid #e0e0e0"
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Flight Details
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Grid sx={{ xs: 12, md: 6 }}>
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

          <Grid sx={{ xs: 12, md: 6 }}>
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
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 1,
          border: "1px solid #e0e0e0"
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Passenger Details
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={2}>
          {passengers.slice(0, passengersCount).map((passenger, index) => (
            <Grid sx={{ xs: 12, sm: 6, md: 4 }} key={index}>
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
                      {passenger.gender} • DOB: {formatDate(passenger.dob)}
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
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 1,
          border: "1px solid #e0e0e0"
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Contact Information
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Grid sx={{ xs: 12, sm: 6 }}>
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

          <Grid sx={{ xs: 12, sm: 6 }}>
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
            bgcolor: "#EF7722",
            "&:hover": { bgcolor: "#D65A0A" },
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
