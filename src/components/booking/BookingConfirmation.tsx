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
  Alert,
  CircularProgress,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import {
  CheckCircle as CheckCircleIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  
  FlightTakeoff as FlightTakeoffIcon,
  InfoOutlined as InfoOutlinedIcon,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { useNavigate } from "react-router-dom";
import BookingService from "../../services/bookingService";
import type { FlightOrderParams, Passenger, Phone, TravelerDetails, TravelerDocument, BookingResponse } from "../../types/flightTypes";
import { bookFlight } from "../../redux/slices/bookingSlice";
import { formatDate, formatTime12, formatDateWithWeekday } from "../../utils/dateFormatter";

interface BookingConfirmationProps {
  onBack: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ onBack }: BookingConfirmationProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedFlight, passengers, contact, passengersCount } = useAppSelector((state) => state.booking);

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
    <Box sx={{ width: "100%", pb: 8 }}>
      {/* Header */}
      <Box sx={{ mb: 1.5 }}>
        <Typography sx={{ fontWeight: 800, fontSize: "1.1rem", color: "#0f172a", mb: 0.25 }}>
          Review & Confirm Booking
        </Typography>
        <Typography sx={{ fontSize: "0.8rem", color: "#64748b" }}>
          Double-check your details before completing the booking.
        </Typography>

        {bookingError && (
          <Alert severity="error" sx={{ mt: 1.5, borderRadius: "10px", py: 0.5 }}>
            {bookingError}
          </Alert>
        )}
      </Box>

      <Stack spacing={1.5}>
        {/* Flight Details & Pricing (Dense Form) */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 1.75, md: 2.25 },
            borderRadius: "14px",
            border: "1px solid #e2e8f0",
            bgcolor: "#ffffff",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", mb: 1.5 }}>
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: "0.95rem", color: "#0f172a" }}>
                Flight Details
              </Typography>
            </Box>
            <Box sx={{ textAlign: "right" }}>
              <Typography sx={{ fontSize: "0.7rem", color: "#64748b", fontWeight: 600 }}>Total Price</Typography>
              <Typography sx={{ fontWeight: 900, fontSize: "1.15rem", color: "#EF7722", lineHeight: 1.1 }}>
                {selectedFlight.currencyCode} {selectedFlight.totalPrice}
              </Typography>
            </Box>
          </Box>

          {selectedFlight.trips.map((trip: any, tripIndex: number) => (
            <Box key={tripIndex} sx={{ mt: tripIndex > 0 ? 3 : 0 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, px: 1, py: 0.5, bgcolor: "#f8fafc", borderRadius: "8px" }}>
                <FlightTakeoffIcon sx={{ fontSize: 16, color: "#EF7722", transform: tripIndex > 0 ? "rotate(180deg)" : "none" }} />
                <Typography sx={{ fontSize: "0.8rem", fontWeight: 800, color: "#1e293b", textTransform: "uppercase" }}>
                  {tripIndex === 0 ? "Departure" : "Return"} Flight • {trip.from} → {trip.to}
                </Typography>
                <Typography sx={{ fontSize: "0.7rem", color: "#64748b", fontWeight: 600, ml: "auto" }}>
                  {trip.totalFlightDuration} • {trip.stops === 0 ? "Non-stop" : `${trip.stops} stop(s)`}
                </Typography>
              </Box>

              <Divider sx={{ my: 1.5 }} />

              {/* ALL LEGS for this trip */}
              {trip.legs.map((leg: any, legIndex: number) => (
                <Box key={legIndex} sx={{ mb: legIndex < trip.legs.length - 1 ? 2 : 0 }}>
                  <Box sx={{ display: "flex", width: "100%", alignItems: "center", mt: 1, mb: 0.5 }}>
                    <Box sx={{ flex: 5 }}>
                      <Typography sx={{ fontWeight: 900, fontSize: "1.1rem", color: "#0f172a", lineHeight: 1.1 }}>
                        {formatTime12(leg.departureDateTime)}
                      </Typography>
                      <Typography sx={{ fontWeight: 700, fontSize: "0.85rem", color: "#334155" }}>
                        {leg.departureAirport}
                      </Typography>
                      <Typography sx={{ fontSize: "0.75rem", color: "#64748b" }}>
                        {formatDate(leg.departureDateTime)}
                      </Typography>
                      {leg.carrierName && (
                        <Typography sx={{ fontSize: "0.7rem", color: "#94a3b8", display: "block" }}>
                          {leg.carrierName} {leg.flightNumber && `• ${leg.flightNumber}`}
                        </Typography>
                      )}
                    </Box>

                    <Box sx={{ flex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", px: 1 }}>
                      {leg.duration && (
                        <Typography sx={{ fontSize: "0.65rem", color: "#94a3b8", fontWeight: 700, mb: 0.5 }}>
                          {leg.duration}
                        </Typography>
                      )}
                      <Box sx={{ width: "100%", height: "2px", bgcolor: "#e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                        <FlightTakeoffIcon sx={{ 
                          fontSize: 18, 
                          color: "#EF7722", 
                          bgcolor: "#ffffff", 
                          px: 0.5, 
                          zIndex: 1,
                          position: "relative" // Maintain flow
                        }} />
                      </Box>
                    </Box>

                    <Box sx={{ flex: 5, textAlign: "right" }}>
                      <Typography sx={{ fontWeight: 900, fontSize: "1.1rem", color: "#0f172a", lineHeight: 1.1 }}>
                        {formatTime12(leg.arrivalDateTime)}
                      </Typography>
                      <Typography sx={{ fontWeight: 700, fontSize: "0.85rem", color: "#334155" }}>
                        {leg.arrivalAirport}
                      </Typography>
                      <Typography sx={{ fontSize: "0.75rem", color: "#64748b" }}>
                        {formatDate(leg.arrivalDateTime)}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Layover between legs */}
                  {leg.layoverAfter && legIndex < trip.legs.length - 1 && (
                    <Box sx={{
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 1,
                      my: 0.75, py: 0.5, mx: "auto", maxWidth: "80%",
                      borderRadius: "6px", bgcolor: "#FFF8E1", border: "1px dashed #FFCC80",
                    }}>
                      <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#E65100" }}>
                        ✈ Layover: {leg.layoverAfter} in {leg.arrivalAirport}
                      </Typography>
                    </Box>
                  )}
                </Box>
              ))}
            </Box>
          ))}
        </Paper>

        {/* Passengers & Contact Info */}
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 1.5 }}>
          <Box sx={{ flex: { xs: "1 1 auto", md: "7" } }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 1.5, md: 2 },
                borderRadius: "14px",
                border: "1px solid #e2e8f0",
                bgcolor: "#ffffff",
                height: "100%"
              }}
            >
              <Typography sx={{ fontWeight: 800, fontSize: "0.85rem", color: "#0f172a", mb: 1 }}>
                Passengers
              </Typography>
              <Stack spacing={0.75}>
                {passengers.slice(0, passengersCount).map((passenger, index) => (
                  <Box key={index} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 1, px: 1.5, bgcolor: "#f8fafc", borderRadius: "8px", border: "1px solid #f1f5f9" }}>
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: "0.8rem", color: "#1e293b" }}>
                        {passenger.title} {passenger.firstName} {passenger.lastName}
                      </Typography>
                      <Typography sx={{ fontSize: "0.7rem", color: "#64748b" }}>
                        {passenger.gender} • DOB: {formatDate(passenger.dob)}
                      </Typography>
                    </Box>
                    {passenger.passport && (
                      <Typography sx={{ fontWeight: 600, fontSize: "0.65rem", color: "#475569", bgcolor: "#e2e8f0", px: 0.75, py: 0.25, borderRadius: "4px" }}>
                        Passport: {passenger.passport}
                      </Typography>
                    )}
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Box>

          <Box sx={{ flex: { xs: "1 1 auto", md: "5" } }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 1.5, md: 2 },
                borderRadius: "14px",
                border: "1px solid #e2e8f0",
                bgcolor: "#ffffff",
                height: "100%"
              }}
            >
              <Typography sx={{ fontWeight: 800, fontSize: "0.85rem", color: "#0f172a", mb: 1 }}>
                Contact Information
              </Typography>
              <Stack spacing={1}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box sx={{ width: 28, height: 28, borderRadius: "50%", bgcolor: "#fff3ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <EmailIcon sx={{ color: "#EF7722", fontSize: 14 }} />
                  </Box>
                  <Typography sx={{ fontWeight: 600, fontSize: "0.8rem", color: "#334155", wordBreak: "break-all" }}>
                    {contact.email}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box sx={{ width: 28, height: 28, borderRadius: "50%", bgcolor: "#fff3ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <PhoneIcon sx={{ color: "#EF7722", fontSize: 14 }} />
                  </Box>
                  <Typography sx={{ fontWeight: 600, fontSize: "0.8rem", color: "#334155" }}>
                    {contact.countryCode} {contact.phone}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Box>
        </Box>

        {/* Important Info */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 1.5, md: 1.75 },
            borderRadius: "14px",
            border: "1px solid #bae6fd",
            bgcolor: "#f0f9ff",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mb: 0.75 }}>
            <InfoOutlinedIcon sx={{ color: "#0284c7", fontSize: 18 }} />
            <Typography sx={{ fontWeight: 800, fontSize: "0.8rem", color: "#0369a1" }}>
              Important Information
            </Typography>
          </Box>
          <Stack spacing={0.5}>
            {[
              "Arrive at the airport at least 2-3 hours before departure.",
              "Valid photo ID and passport are strictly required for check-in.",
              "By confirming, you agree to the airline's terms and conditions."
            ].map((text, idx) => (
              <Box key={idx} sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
                <Box sx={{ width: 4, height: 4, borderRadius: "50%", bgcolor: "#38bdf8", mt: 0.85, flexShrink: 0 }} />
                <Typography sx={{ color: "#0c4a6e", lineHeight: 1.35, fontWeight: 500, fontSize: "0.75rem" }}>
                  {text}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Paper>
      </Stack>

      {/* Sticky Bottom Action Bar */}
      <Box
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(12px)",
          borderTop: "1px solid #e2e8f0",
          boxShadow: "0 -4px 20px rgba(0,0,0,0.05)",
          p: { xs: 1.5, md: 2 },
          minHeight: 64,
          zIndex: 1000,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Typography sx={{ fontSize: "0.65rem", color: "#64748b", fontWeight: 700, textTransform: "uppercase" }}>Total amount</Typography>
          <Typography sx={{ fontWeight: 900, fontSize: "1.25rem", color: "#0f172a", lineHeight: 1 }}>
            {selectedFlight.currencyCode} {selectedFlight.totalPrice}
          </Typography>
        </Box>

        <Stack direction="row" spacing={1.5}>
          <Button
            variant="outlined"
            onClick={onBack}
            disabled={isProcessing}
            sx={{
              textTransform: "none",
              borderRadius: "10px",
              px: { xs: 2, md: 3 },
              py: 0.75,
              fontWeight: 700,
              fontSize: "0.85rem",
              borderColor: "#e2e8f0",
              color: "#475569",
              "&:hover": { borderColor: "#cbd5e1", bgcolor: "#f8fafc" },
            }}
          >
            Back
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirmBooking}
            disabled={isProcessing}
            startIcon={isProcessing ? <CircularProgress size={16} color="inherit" /> : <CheckCircleIcon sx={{ fontSize: 18 }} />}
            sx={{
              bgcolor: "#EF7722",
              "&:hover": { bgcolor: "#D65A0A", boxShadow: "0 4px 12px rgba(239, 119, 34, 0.3)" },
              textTransform: "none",
              borderRadius: "10px",
              px: { xs: 3, md: 4 },
              py: 0.75,
              fontWeight: 800,
              fontSize: "0.85rem",
              boxShadow: "0 4px 14px rgba(239, 119, 34, 0.2)",
            }}
          >
            {isProcessing ? "Processing..." : "Confirm Booking"}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default BookingConfirmation;
