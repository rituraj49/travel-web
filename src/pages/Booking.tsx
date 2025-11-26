import { useEffect, useState } from "react";
import React from "react";
import { Box, Typography, Container, Paper, Button, Stepper, Step, StepLabel, CircularProgress, Alert, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import PassengerForm from "../components/booking/PassengerForm";
import PaymentForm from "../components/booking/PaymentForm";
import SeatSelection from "../components/booking/SeatSelection";
import AddOns from "../components/booking/AddOns";
import BookingConfirmation from "../components/booking/BookingConfirmation";
import BookingConfirmationPage from "../components/booking/BookingConfirmationPage";
import CancellationPolicy from "../components/booking/CancellationPolicy";
import ImportantNotice from "../components/booking/ImportantNotice";
import BaggagePolicy from "../components/booking/BaggagePolicy";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { formatDate } from "../utils/dateFormatter";
import { useTranslation } from "react-i18next";
import { fetchFareQuote, fetchFareRules, resetBooking } from "../redux/slices/bookingSlice";
import { resetSearch, setCurrentStep } from "../redux/slices/flightSearchSlice";
import FlightSummary from "../components/flights/FlightSummary";
import BookingSummary from "../components/booking/BookingSummary";

const Booking: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { selectedFlight, passengersCount, fareQuote, loading, error, flightBooking } = useAppSelector((state) => state.booking);
    const { traceId, selectedOutboundFlight, selectedReturnFlight } = useAppSelector((state) => state.flightSearch);
    const dispatch = useAppDispatch();

    const [activeStep, setActiveStep] = useState(0);
    
    // Define the steps in the booking process (inside component to access t())
    const bookingSteps = [
        t("bookingPage.passengerDetails"),
        t("bookingPage.payment"),
        t("bookingPage.seatSelection"), 
        t("bookingPage.addOns"),
        t("bookingPage.confirmation")
    ];

    const handleBack = () => {
        if (activeStep === 0) {
            navigate("/results");
            dispatch(setCurrentStep("outbound"));
        } else {
            setActiveStep(activeStep - 1);
        }
    };

    const handleNext = () => {
        setActiveStep(activeStep + 1);
    };

    // If we have flight booking data, automatically go to confirmation step
    React.useEffect(() => {
        if (flightBooking && activeStep !== 4) {
            setActiveStep(4); // Move to confirmation step
        }
    }, [flightBooking, activeStep]);

    // const trip = selectedFlight.trips[0];
    // const firstLeg = trip.legs[0];
    // const lastLeg = trip.legs[trip.legs.length - 1];

    // Render the appropriate component based on the current step
    const renderStepContent = () => {
        switch (activeStep) {
            case 0:
                return <PassengerForm onNext={handleNext} />;
            case 1:
                return <BookingConfirmation onBack={handleBack} />;
            case 2:
                return <SeatSelection onNext={handleNext} onBack={handleBack} />;
            case 3:
                return <AddOns onNext={handleNext} onBack={handleBack} />;
            case 4:
                // Final confirmation step - always use the new component if booking data exists
                if (flightBooking) {
                    // return <BookingConfirmationPage bookingData={flightBooking} onBack={handleBack} />;
                    return <BookingSummary bookingData={flightBooking} />;
                }
                return <BookingConfirmation onBack={handleBack} />;
            default:
                return <PassengerForm onNext={handleNext} />;
        }
    };

    // Determine if we should show the flight summary sidebar
    const showFlightSummary = activeStep < 3; // Only show on first 3 steps (0, 1, 2)

    useEffect(() => {
        let fareRequestData: {
            traceId: string;
            resultIndexOutbound: string;
            resultIndexInbound?: string;
        } = {
            traceId: "",
            resultIndexOutbound: ""
        };

        if (traceId) Object.assign(fareRequestData, { traceId });

        if (selectedOutboundFlight != null) {
            Object.assign(fareRequestData, { resultIndexOutbound: selectedOutboundFlight.resultIndex });
        }

        if (selectedReturnFlight != null) {
            Object.assign(fareRequestData, { resultIndexInbound: selectedReturnFlight.resultIndex });
        }

        dispatch(fetchFareQuote(fareRequestData))
            .unwrap()
            .catch((error) => {
                console.error("Failed to fetch fare quote:", error);
                alert("flight prices have changed, kindly select your flight again");
                navigate("/results");
                dispatch(setCurrentStep("outbound"));
            });

        dispatch(fetchFareRules(fareRequestData)).catch((error) => {
            console.error("Failed to fetch fare rules:", error);
        });

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
      
    // Show loading state while fare quote is being fetched
    if (selectedFlight.return && loading && !fareQuote) {
        return (
            <Container maxWidth="md" sx={{ py: 4, textAlign: "center" }}>
                <CircularProgress size={60} sx={{ color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" sx={{ color: 'text.secondary' }}>
                    Fetching updated flight prices...
                </Typography>
            </Container>
        );
    }

        // Show error if fare quote failed
    if (selectedFlight.return && error && !fareQuote) {
        return (
            <Container maxWidth="md" sx={{ py: 4 }}>
                <Alert severity="warning" sx={{ mb: 2 }}>
                    {error}
                </Alert>
                <Button variant="contained" onClick={() => navigate("/results")}>
                    {t("bookingPage.goBackToResults")}
                </Button>
            </Container>
        );
    }

      if (!selectedFlight) {
        return (
            <Container maxWidth="md" sx={{ py: 4, textAlign: "center" }}>
                <Typography variant="h5" sx={{ mb: 2 }}>
                    {t("bookingPage.noFlightSelected")}
                </Typography>
                <Button variant="contained" onClick={() => navigate("/results")}>
                    {t("bookingPage.goBackToResults")}
                </Button>
            </Container>
        );
    }

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "grey.100" }}>
            <Container maxWidth="lg" sx={{ py: 2 }}>
                {/* Header */}
                <Box sx={{ mb: 0 }}>
                    <Stack direction="row" alignItems="center">
                        {/* Only show back button if not on confirmation step or if there's no booking data */}
                        {(activeStep !== 4 || !flightBooking) && (
                            <Button
                                startIcon={<ArrowBackIcon />}
                                onClick={handleBack}
                                color="secondary"
                                sx={{ mb: 2, textTransform: "none" }}
                            >
                                {activeStep === 0 ? t("bookingPage.backToResults") : t("bookingPage.back")}
                            </Button>
                        )}
                        <Typography variant="h4" sx={{ fontWeight: 600, color: "primary.main", mb: 3, ml: 35 }}>
                            {activeStep === 4 && flightBooking
                                ? t("checkBooking.bookingConfirmed")
                                : t("bookingPage.completeBooking")
                            }
                        </Typography>
                    </Stack>
                    
                    {/* Progress Stepper - Always show but highlight current step */}
                    <Paper 
                        elevation={2}
                        sx={{ 
                            p: 1, 
                            mb: 0,
                            borderRadius: 2,
                            bgcolor: "transparent"
                        }}
                    >
                        <Stepper activeStep={activeStep} alternativeLabel>
                            {bookingSteps.map((label, index) => (
                                <Step key={label}>
                                    <StepLabel 
                                        sx={{
                                            "& .MuiStepLabel-label": {
                                                fontSize: "0.875rem",
                                                fontWeight: activeStep === index ? 600 : 400,
                                                color: activeStep === index ? "primary.main" : "secondary.main",
                                            },
                                            "& .MuiStepIcon-root": {
                                                "&.Mui-active": {
                                                    color: "primary.main",
                                                },
                                                "&.Mui-completed": {
                                                    color: "success.main",
                                                },
                                            },
                                        }}
                                    >
                                        {label}
                                    </StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    </Paper>
                </Box>

                <Box sx={{ display: "flex", gap: 3, flexDirection: "row" }}>
                    {/* Main Content - Full width on confirmation step */}
                    <Box sx={{ 
                        flex: 1,
                        maxWidth: activeStep === 4 && flightBooking ? "100%" : undefined,
                        p: 0,
                        mt: 1
                    }}>
                        {renderStepContent()}
                        
                        {/* Show policy components only on the first step */}
                        {activeStep === 0 && (
                            <>
                                <CancellationPolicy flight={selectedFlight} />
                                <ImportantNotice flight={selectedFlight} />
                                <BaggagePolicy flight={selectedFlight} />
                            </>
                        )}
                    </Box>

                    {/* Flight Summary Sidebar - Only show on first 3 steps */}
                    {showFlightSummary && (
                        <Box sx={{ mt: 1, width: { xs: "100%", lg: 350 } }}>                            
                            <FlightSummary />
                        <Box sx={{ width: { xs: "100%", lg: 350 } }}>
                            <Paper 
                                elevation={8}
                                sx={{ 
                                    p: 3, 
                                    borderRadius: 2, 
                                    bgcolor: "background",
                                    boxShadow: 8,
                                    position: { lg: "sticky" }, 
                                    top: 90,
                                    width: "100%"
                                }}
                            >
                                {
                                    selectedFlight && selectedFlight?.trips > 0 &&
                                    selectedFlight.trips.map((trip: any, _: number) => {
                                        // const trip = selectedFlight.trips[0];
                                        const firstLeg = trip.legs[0];
                                        const lastLeg = trip.legs[trip.legs.length - 1];

                                        return (
                                            <>
                                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                                    {t("bookingPage.flightSummary")}
                                                </Typography>
                                                
                                                <Box sx={{ mb: 2 }}>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {firstLeg.departureAirport} → {lastLeg.arrivalAirport}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {formatDate(firstLeg.departureDateTime)} • {trip.totalFlightDuration}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {trip.stops === 0 ? t("flightCard.nonStop") : `${trip.stops} ${trip.stops === 1 ? t("flightCard.stop") : t("flightCard.stops")}`}
                                                    </Typography>
                                                </Box>

                                                <Box sx={{ borderTop: 1, borderColor: "divider", pt: 2 }}>
                                                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                                                        <Typography variant="body2">
                                                            {t("bookingPage.passenger", { count: passengersCount })}
                                                        </Typography>
                                                        <Typography variant="body2">
                                                            {selectedFlight.currencyCode} {selectedFlight.totalPrice}
                                                        </Typography>
                                                    </Box>
                                                    
                                                    <Box sx={{ display: "flex", justifyContent: "space-between", fontWeight: 600 }}>
                                                        <Typography variant="h6">{t("bookingPage.total")}</Typography>
                                                        <Typography variant="h6" sx={{ color: "primary.main" }}>
                                                            {selectedFlight.currencyCode} {selectedFlight.totalPrice}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </>
                                        )
                                    })
                                }
                                
                            </Paper>
                        </Box>
                    </Box>
                    )}
                </Box>
            </Container>
        </Box>
    );
};

export default Booking;
