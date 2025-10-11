import React from "react";
import { Box, Typography, Container, Paper, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import PassengerForm from "../components/booking/PassengerForm";
import CancellationPolicy from "../components/booking/CancellationPolicy";
import ImportantNotice from "../components/booking/ImportantNotice";
import BaggagePolicy from "../components/booking/BaggagePolicy";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import type { FlightOrderParams, Passenger, Phone, TravelerDetails, TravelerDocument } from "../types/flightTypes";
import { bookFlight } from "../redux/slices/bookingSlice";

const Booking: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { selectedFlight, passengersCount, passengers, contact } = useAppSelector((state) => state.booking);

    const handleBack = () => {
        navigate("/results");
    };

    const handleNext = () => {
        // For now, just show an alert. In a real app, this would navigate to payment
        alert("Passenger details saved! This would navigate to payment page.");
        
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
        dispatch(bookFlight(flightOrderParams)).unwrap()
        .then(() => {
            console.log("navigaring to booking");
            navigate("/confirmation");
        })
    };

    if (!selectedFlight) {
        return (
            <Container maxWidth="md" sx={{ py: 4, textAlign: "center" }}>
                <Typography variant="h5" sx={{ mb: 2 }}>
                    No flight selected
                </Typography>
                <Button variant="contained" onClick={() => navigate("/results")}>
                    Go back to results
                </Button>
            </Container>
        );
    }

    const trip = selectedFlight.trips[0];
    const firstLeg = trip.legs[0];
    const lastLeg = trip.legs[trip.legs.length - 1];

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5" }}>
            <Container maxWidth="lg" sx={{ py: 3 }}>
                {/* Header */}
                <Box sx={{ mb: 3 }}>
                    <Button
                        startIcon={<ArrowBackIcon />}
                        onClick={handleBack}
                        sx={{ mb: 2, textTransform: "none" }}
                    >
                        Back to Results
                    </Button>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: "#EF7722" }}>
                        Complete Your Booking
                    </Typography>
                </Box>

                <Box sx={{ display: "flex", gap: 3, flexDirection: { xs: "column", lg: "row" } }}>
                    {/* Main Content */}
                    <Box sx={{ flex: 1 }}>
                        <PassengerForm onNext={handleNext} />
                        
                        {/* Additional Policy Components */}
                        <CancellationPolicy flight={selectedFlight} />
                        <ImportantNotice flight={selectedFlight} />
                        <BaggagePolicy flight={selectedFlight} />
                    </Box>

                    {/* Flight Summary Sidebar */}
                    <Box sx={{ width: { xs: "100%", lg: 350 } }}>
                        <Paper 
                            elevation={8}
                            sx={{ 
                                p: 3, 
                                borderRadius: 2, 
                                bgcolor: "background",
                                boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                                position: { lg: "sticky" }, 
                                top: 90,
                                width: "100%"
                            }}
                        >
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                Flight Summary
                            </Typography>
                            
                            <Box sx={{ mb: 2 }}>
                                <Typography variant="body2" color="text.secondary">
                                    {firstLeg.departureAirport} → {lastLeg.arrivalAirport}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {new Date(firstLeg.departureDateTime).toLocaleDateString()} • {trip.totalFlightDuration}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {trip.stops === 0 ? "Non-stop" : `${trip.stops} stop${trip.stops > 1 ? "s" : ""}`}
                                </Typography>
                            </Box>

                            <Box sx={{ borderTop: 1, borderColor: "divider", pt: 2 }}>
                                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                                    <Typography variant="body2">
                                        {passengersCount} Passenger{passengersCount > 1 ? "s" : ""}
                                    </Typography>
                                    <Typography variant="body2">
                                        {selectedFlight.currencyCode} {selectedFlight.totalPrice}
                                    </Typography>
                                </Box>
                                
                                <Box sx={{ display: "flex", justifyContent: "space-between", fontWeight: 600 }}>
                                    <Typography variant="h6">Total</Typography>
                                    <Typography variant="h6" sx={{ color: "#EF7722" }}>
                                        {selectedFlight.currencyCode} {selectedFlight.totalPrice}
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Booking;
