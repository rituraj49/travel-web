import { useState } from "react";
import { Box, Typography, Container, Paper, Button, Stepper, Step, StepLabel } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../redux/store/hooks";
import PassengerForm from "../components/booking/PassengerForm";
// import PaymentForm from "../components/booking/PaymentForm";
import SeatSelection from "../components/booking/SeatSelection";
import AddOns from "../components/booking/AddOns";
import BookingConfirmation from "../components/booking/BookingConfirmation";
import CancellationPolicy from "../components/booking/CancellationPolicy";
import ImportantNotice from "../components/booking/ImportantNotice";
import BaggagePolicy from "../components/booking/BaggagePolicy";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { formatDate } from "../utils/dateFormatter";
import { useTranslation } from "react-i18next";

const Booking: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { selectedFlight, passengersCount } = useAppSelector((state) => state.booking);
    const [activeStep, setActiveStep] = useState(0);

    // Define the steps in the booking process (inside component to access t())
    const bookingSteps = [
        t("bookingPage.passengerDetails"),
        // t("bookingPage.payment"),
        t("bookingPage.seatSelection"),
        t("bookingPage.addOns"),
        t("bookingPage.confirmation")
    ];

    const handleBack = () => {
        if (activeStep === 0) {
            navigate("/results");
        } else {
            setActiveStep(activeStep - 1);
        }
    };

    const handleNext = () => {
        setActiveStep(activeStep + 1);
    };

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

    const trip = selectedFlight.trips[0];
    const firstLeg = trip.legs[0];
    const lastLeg = trip.legs[trip.legs.length - 1];

    // Render the appropriate component based on the current step
    const renderStepContent = () => {
        switch (activeStep) {
            case 0:
                return <PassengerForm onNext={handleNext} />;
            // case 1:
            //     return <PaymentForm onNext={handleNext} onBack={handleBack} />;
            case 1:
                return <SeatSelection onNext={handleNext} onBack={handleBack} />;
            case 2:
                return <AddOns onNext={handleNext} onBack={handleBack} />;
            case 3:
                return <BookingConfirmation onBack={handleBack} />;
            default:
                return <PassengerForm onNext={handleNext} />;
        }
    };

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5", pb: 10 }}>
            <Container maxWidth="lg" sx={{ py: 2 }}>
                {/* Header */}
                <Box sx={{ mb: 2 }}>
                    <Button
                        startIcon={<ArrowBackIcon />}
                        onClick={handleBack}
                        sx={{ mb: 1, textTransform: "none", color: "#64748b" }}
                    >
                        {activeStep === 0 ? t("bookingPage.backToResults") : t("bookingPage.back")}
                    </Button>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: "#0f172a", mb: 2 }}>
                        {t("bookingPage.completeBooking")}
                    </Typography>

                    {/* Progress Stepper */}
                    <Paper
                        elevation={0}
                        sx={{
                            p: 2,
                            px: { xs: 2, md: 4 },
                            mb: 2,
                            borderRadius: "12px",
                            bgcolor: "#ffffff",
                            border: "1px solid #e2e8f0"
                        }}
                    >
                        <Stepper activeStep={activeStep} alternativeLabel>
                            {bookingSteps.map((label, index) => {
                                const isActive = activeStep === index;
                                const isCompleted = activeStep > index;
                                return (
                                    <Step key={label}>
                                        <StepLabel
                                            sx={{
                                                "& .MuiStepLabel-label": {
                                                    fontSize: { xs: "0.7rem", md: "0.8rem" },
                                                    fontWeight: isActive ? 700 : 500,
                                                    color: isActive ? "#0f172a" : "#64748b",
                                                    mt: 0.5
                                                },
                                                "& .MuiStepIcon-root": {
                                                    width: 24,
                                                    height: 24,
                                                    "&.Mui-active": {
                                                        color: "#EF7722",
                                                    },
                                                    "&.Mui-completed": {
                                                        //color: "#10b981", // modern green
                                                        color: "#4caf50",
                                                    },
                                                },
                                            }}
                                        >
                                            {label}
                                        </StepLabel>
                                    </Step>
                                )
                            })}
                        </Stepper>
                    </Paper>
                </Box>

                <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", lg: "row" } }}>
                    {/* Main Content */}
                    <Box sx={{ flex: 1 }}>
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
                    {activeStep < 3 && (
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
                                    {t("bookingPage.flightSummary")}
                                </Typography>

                                <Box sx={{ mb: 2 }}>
                                    {trip.legs.map((leg: any, idx: number) => (
                                        <Box key={idx}>
                                            <Typography variant="body2" color="text.secondary">
                                                {leg.departureAirport} → {leg.arrivalAirport}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {formatDate(leg.departureDateTime)}{leg.duration ? ` • ${leg.duration}` : ''}
                                            </Typography>
                                            {leg.layoverAfter && idx < trip.legs.length - 1 && (
                                                <Typography variant="caption" sx={{ color: '#E65100', fontWeight: 600, display: 'block', my: 0.5 }}>
                                                    Layover: {leg.layoverAfter} in {leg.arrivalAirport}
                                                </Typography>
                                            )}
                                        </Box>
                                    ))}
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontWeight: 600 }}>
                                        Total: {trip.totalFlightDuration} • {trip.stops === 0 ? t("flightCard.nonStop") : `${trip.stops} ${trip.stops === 1 ? t("flightCard.stop") : t("flightCard.stops")}`}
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
                                        <Typography variant="h6" sx={{ color: "#EF7722" }}>
                                            {selectedFlight.currencyCode} {selectedFlight.totalPrice}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Paper>
                        </Box>
                    )}
                </Box>
            </Container>
        </Box>
    );
};

export default Booking;
