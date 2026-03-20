import React, { useState } from "react";
import { Box, Typography, Container, Paper, Button, Stack, Divider, Avatar, useTheme } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../redux/store/hooks";
import PassengerForm from "../components/booking/PassengerForm";
import SeatSelection from "../components/booking/SeatSelection";
import AddOns from "../components/booking/AddOns";
import BookingConfirmation from "../components/booking/BookingConfirmation";
import CancellationPolicy from "../components/booking/CancellationPolicy";
import ImportantNotice from "../components/booking/ImportantNotice";
import BaggagePolicy from "../components/booking/BaggagePolicy";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckIcon from "@mui/icons-material/Check";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import PersonIcon from "@mui/icons-material/Person";
import { formatDate } from "../utils/dateFormatter";
import { useTranslation } from "react-i18next";

const Booking: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const theme = useTheme();
    const { selectedFlight, passengersCount } = useAppSelector((state) => state.booking);
    const [activeStep, setActiveStep] = useState(0);

    const bookingSteps = [
        t("bookingPage.passengerDetails"),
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
            <Container maxWidth="md" sx={{ py: 15, textAlign: "center" }}>
                <Box sx={{ p: 6, border: '2px solid', borderColor: 'primary.main', borderRadius: '24px', bgcolor: 'background.paper', boxShadow: `8px 8px 0px ${theme.palette.primary.main}` }}>
                    <Typography variant="h4" sx={{ mb: 3, fontWeight: 800, color: 'text.primary' }}>
                        {t("bookingPage.noFlightSelected")}
                    </Typography>
                    <Button 
                        variant="contained" 
                        onClick={() => navigate("/results")}
                        color="primary"
                        sx={{ 
                            px: 5, py: 2, borderRadius: '50px',
                            fontWeight: 700, fontSize: '1.1rem', textTransform: 'none',
                            boxShadow: 'none'
                        }}
                    >
                        {t("bookingPage.goBackToResults")}
                    </Button>
                </Box>
            </Container>
        );
    }

    const trip = selectedFlight.trips[0];

    const renderStepContent = () => {
        switch (activeStep) {
            case 0:
                return <PassengerForm onNext={handleNext} />;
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

    const gridSvgColor = encodeURIComponent(theme.palette.divider);

    return (
        <Box sx={{ 
            minHeight: "100vh", 
            bgcolor: "background.default",
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v1H0zm0 0h1v40H0z' fill='${gridSvgColor}' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            py: { xs: 6, md: 8 },
            fontFamily: "'Inter', sans-serif"
        }}>
            <Container maxWidth="xl">
                
                {/* Header Section */}
                <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Button 
                        onClick={handleBack}
                        sx={{ 
                            minWidth: 'auto', p: 1.5, borderRadius: '50%', border: '2px solid', borderColor: 'primary.main',
                            color: 'primary.main', bgcolor: 'background.paper', '&:hover': { bgcolor: 'action.hover' },
                            boxShadow: `3px 3px 0px ${theme.palette.primary.main}`
                        }}
                    >
                        <ArrowBackIcon sx={{ fontSize: 20 }} />
                    </Button>
                    <Box>
                        <Typography variant="h2" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.04em', fontSize: { xs: '1.8rem', md: '2.5rem' }, lineHeight: 1 }}>
                            {t("bookingPage.completeBooking")}
                        </Typography>
                    </Box>
                </Box>

                {/* Custom Brutalist Stepper */}
                <Box sx={{ display: 'flex', gap: 1.5, mb: 4, overflowX: 'auto', pb: 1, '&::-webkit-scrollbar': { height: 6 }, '&::-webkit-scrollbar-thumb': { bgcolor: 'primary.main', borderRadius: 10 } }}>
                    {bookingSteps.map((label, index) => {
                        const isActive = activeStep === index;
                        const isCompleted = activeStep > index;
                        return (
                            <Box key={label} sx={{ 
                                flex: 1, minWidth: '150px', p: 1.75, px: 2,
                                border: '2px solid',
                                borderColor: 'primary.main', 
                                bgcolor: isActive ? 'primary.main' : isCompleted ? 'action.hover' : 'background.paper',
                                color: isActive ? 'primary.contrastText' : 'text.primary',
                                borderRadius: '14px',
                                display: 'flex', alignItems: 'center', gap: 1.5,
                                boxShadow: isActive ? 'none' : `3px 3px 0px ${theme.palette.primary.main}`,
                                transition: 'all 0.2s ease',
                                opacity: (!isActive && !isCompleted) ? 0.7 : 1
                            }}>
                                <Box sx={{ 
                                    width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                                    bgcolor: isActive ? 'background.paper' : isCompleted ? 'secondary.main' : 'divider',
                                    color: isActive ? 'primary.main' : isCompleted ? 'secondary.contrastText' : 'text.primary',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 800, fontSize: '0.85rem'
                                }}>
                                    {isCompleted ? <CheckIcon sx={{ fontSize: 16, strokeWidth: 3 }} /> : (index + 1)}
                                </Box>
                                <Typography sx={{ fontWeight: 800, fontSize: '0.9rem', letterSpacing: '-0.01em', lineHeight: 1.1 }}>
                                    {label}
                                </Typography>
                            </Box>
                        )
                    })}
                </Box>

                <Box sx={{ display: "flex", gap: { xs: 4, lg: 6 }, flexDirection: { xs: "column", lg: "row" }, alignItems: 'flex-start' }}>
                    
                    {/* Main Content Area */}
                    <Box sx={{ flex: 1, width: '100%' }}>
                        <Paper elevation={0} sx={{ 
                            p: { xs: 2.5, md: 3.5 }, 
                            borderRadius: '20px', 
                            bgcolor: 'background.paper', 
                            border: '2px solid',
                            borderColor: 'primary.main'
                        }}>
                            {renderStepContent()}
                        </Paper>

                        {/* Policies Area */}
                        {activeStep === 0 && (
                            <Stack spacing={3} sx={{ mt: 4 }}>
                                <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '2px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                                    <CancellationPolicy flight={selectedFlight} />
                                </Paper>
                                <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '2px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                                    <ImportantNotice flight={selectedFlight} />
                                </Paper>
                                <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '2px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                                    <BaggagePolicy flight={selectedFlight} />
                                </Paper>
                            </Stack>
                        )}
                    </Box>

                    {/* Flight Summary Sidebar */}
                    {activeStep < 3 && (
                        <Box sx={{ 
                            width: { xs: '100%', lg: '420px' }, 
                            position: { lg: 'sticky' }, 
                            top: 90,
                            flexShrink: 0,
                       
                        }}>
                            <Paper elevation={0} sx={{ 
                                p: { xs: 3, md: 4 }, 
                                borderRadius: '24px', 
                                bgcolor: 'background.paper', 
                                border: '2px solid',
                                borderColor: 'primary.main',
                                boxShadow: `8px 8px 0px ${theme.palette.primary.main}`
                            }}>
                                <Typography variant="h5" sx={{ fontWeight: 800, mb: 4, color: 'text.primary', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
                                    {t("bookingPage.flightSummary")}
                                </Typography>

                                <Stack spacing={4} sx={{ mb: 4 }}>
                                    {trip.legs.map((leg: any, idx: number) => (
                                        <Box key={idx}>
                                            <Stack direction="row" alignItems="center" gap={2} sx={{ mb: 1.5 }}>
                                                <Avatar sx={{ bgcolor: 'secondary.light', width: 44, height: 44, border: '1px solid', borderColor: 'secondary.main', opacity: 0.9 }}>
                                                    <FlightTakeoffIcon sx={{ color: 'secondary.contrastText' }} />
                                                </Avatar>
                                                <Box>
                                                    <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
                                                        {leg.departureAirport} → {leg.arrivalAirport}
                                                    </Typography>
                                                    <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', fontWeight: 600 }}>
                                                        {formatDate(leg.departureDateTime)}{leg.duration ? ` • ${leg.duration}` : ''}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                            
                                            {leg.layoverAfter && idx < trip.legs.length - 1 && (
                                                <Box sx={{ ml: 3, pl: 3.5, borderLeft: '2px dashed', borderColor: 'secondary.main', py: 1.5 }}>
                                                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: 'secondary.main', bgcolor: 'action.hover', display: 'inline-block', px: 1.5, py: 0.5, borderRadius: '8px', border: '1px solid', borderColor: 'secondary.light' }}>
                                                        Layover: {leg.layoverAfter} in {leg.arrivalAirport}
                                                    </Typography>
                                                </Box>
                                            )}
                                        </Box>
                                    ))}
                                </Stack>

                                <Box sx={{ p: 2, bgcolor: 'action.hover', borderRadius: '12px', mb: 4 }}>
                                    <Typography sx={{ fontSize: '0.9rem', color: 'text.primary', fontWeight: 700 }}>
                                        Total Duration: {trip.totalFlightDuration}
                                    </Typography>
                                    <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', fontWeight: 600, mt: 0.5 }}>
                                        {trip.stops === 0 ? t("flightCard.nonStop") : `${trip.stops} ${trip.stops === 1 ? t("flightCard.stop") : t("flightCard.stops")}`}
                                    </Typography>
                                </Box>

                                <Divider sx={{ my: 3, borderColor: 'primary.main', borderBottomWidth: 2 }} />

                                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <PersonIcon sx={{ color: 'text.secondary', fontSize: 18 }} />
                                        <Typography sx={{ color: 'text.secondary', fontWeight: 700, fontSize: '0.95rem' }}>
                                            {t("bookingPage.passenger", { count: passengersCount })}
                                        </Typography>
                                    </Box>
                                    <Typography sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.05rem' }}>
                                        {selectedFlight.currencyCode} {selectedFlight.totalPrice}
                                    </Typography>
                                </Stack>

                                <Box sx={{ 
                                    p: 2.5, 
                                    bgcolor: 'primary.main', 
                                    borderRadius: '16px',
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                    mt: 2
                                }}>
                                    <Typography sx={{ fontSize: '1.1rem', fontWeight: 700, color: 'primary.contrastText' }}>
                                        {t("bookingPage.total")}
                                    </Typography>
                                    <Typography sx={{ fontSize: '1.8rem', fontWeight: 800, color: 'primary.contrastText', letterSpacing: '-0.02em' }}>
                                        {selectedFlight.currencyCode} {selectedFlight.totalPrice}
                                    </Typography>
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
