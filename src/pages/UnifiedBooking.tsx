import React, { useMemo } from "react";
import {
    Box,
    Button,
    Container,
    Divider,
    Paper,
    Stack,
    Typography,
    Avatar,
    useTheme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import HotelIcon from "@mui/icons-material/Hotel";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import UnifiedBookingForm from "../components/booking/UnifiedBookingForm";
import { useAppSelector } from "../redux/store/hooks";
import { formatDate } from "../utils/dateFormatter";
import type { TravelPackage } from "../types/chatbotTypes";

const formatDateTime = (dateString: string): { date: string; time: string } => {
    const date = new Date(dateString);
    const dateOnly = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
    const time = date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
    return { date: dateOnly, time };
};

function UnifiedBooking() {
    const navigate = useNavigate();
    const theme = useTheme();
    const {
        selectedFlight,
        selectedHotel,
        selectedActivities,
        flightSearchParams,
        hotelSearchParams,
    } = useAppSelector((state) => state.package);

    const mockFlightData = (selectedFlight || {
        oneWay: false,
        seatsAvailable: 9,
        currencyCode: "INR",
        basePrice: "20325.00",
        totalPrice: "30785.00",
        totalTravelers: 1,
        trips: [
            {
                tripNo: 1,
                tripType: "OUTBOUND",
                from: "DEL",
                to: "CDG",
                stops: 1,
                totalFlightDuration: "13h 50m",
                totalLayoverDuration: "2h 15m",
                legs: [
                    {
                        legNo: "9",
                        flightNumber: "759",
                        carrierCode: "SV",
                        carrierName: "SAUDI ARABIAN AIRLINES",
                        aircraft: "BOEING 777-300",
                        departureAirport: "DEL",
                        departureTerminal: "3",
                        departureDateTime: "2026-03-30T20:05:00",
                        arrivalAirport: "JED",
                        arrivalTerminal: "1",
                        arrivalDateTime: "2026-03-30T23:05:00",
                        duration: "5h 30m",
                        layoverAfter: "2h 15m",
                    },
                    {
                        legNo: "10",
                        flightNumber: "131",
                        carrierCode: "SV",
                        carrierName: "SAUDI ARABIAN AIRLINES",
                        aircraft: "BOEING 787-9",
                        departureAirport: "JED",
                        departureTerminal: "1",
                        departureDateTime: "2026-03-31T01:20:00",
                        arrivalAirport: "CDG",
                        arrivalTerminal: "1",
                        arrivalDateTime: "2026-03-31T06:25:00",
                        duration: "6h 5m",
                        layoverAfter: null,
                    },
                ],
            },
        ],
    }) as any;

    const mockHotelData = (selectedHotel || {
        type: "hotel-offers",
        hotel: {
            hotelId: "HNPARNUJ",
            name: "Grand Horizon Resort",
            cityCode: "PAR",
            latitude: 48.85315,
            longitude: 2.34513,
        },
        available: true,
        offers: [
            {
                id: "69OL0JS1YM",
                checkInDate: "2026-03-30",
                checkOutDate: "2026-04-02",
                rateCode: "JCJ",
                boardType: "ROOM_ONLY",
                room: {
                    type: "A**",
                    description: {
                        text: "Premium Leisure Room with Skyline View",
                        lang: "EN",
                    },
                },
                guests: {
                    adults: 1,
                },
                price: {
                    currency: "INR",
                    base: "270.00",
                    total: "24300.00",
                },
            },
        ],
    }) as any;

    const hasPackage = Boolean(mockFlightData && mockHotelData);

    const outboundTrip = mockFlightData?.trips?.[0];
    const firstLeg = outboundTrip?.legs?.[0];
    const hotel = mockHotelData?.hotel;
    const hotelOffer = mockHotelData?.offers?.[0];

    const flightPrice = parseFloat(mockFlightData?.basePrice || 0);
    const hotelPrice = parseFloat(hotelOffer?.price.total || 0);
    const totalPrice = flightPrice + hotelPrice;

    const gridSvgColor = encodeURIComponent(theme.palette.divider);

    return (
        <Box sx={{ 
            minHeight: "100vh", 
            bgcolor: "background.default", 
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v1H0zm0 0h1v40H0z' fill='${gridSvgColor}' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            py: { xs: 6, md: 10 }, 
            fontFamily: "'Inter', sans-serif" 
        }}>
            <Container maxWidth="xl">
                {!hasPackage ? (
                    <Box sx={{ textAlign: 'center', py: 15, bgcolor: 'background.paper', borderRadius: '40px', border: '2px solid', borderColor: 'primary.main', boxShadow: `8px 8px 0px ${theme.palette.primary.main}` }}>
                        <Typography variant="h3" sx={{ fontWeight: 800, mb: 3, color: 'text.primary', letterSpacing: '-0.03em' }}>
                            Your cart is empty.
                        </Typography>
                        <Typography sx={{ color: 'text.secondary', mb: 5, fontSize: '1.2rem' }}>
                            Go back and select a flight and hotel to begin checkout.
                        </Typography>
                        <Button
                            variant="contained"
                            onClick={() => navigate("/")}
                            color="primary"
                            sx={{
                                px: 6, py: 2, borderRadius: '50px',
                                textTransform: 'none', fontSize: '1.1rem', fontWeight: 600,
                                boxShadow: 'none'
                            }}
                        >
                            Return Home
                        </Button>
                    </Box>
                ) : (
                    <Box sx={{ maxWidth: '1400px', mx: 'auto' }}>
                        {/* Header Area */}
                        <Box sx={{ mb: 8, display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Button 
                                onClick={() => navigate("/results")}
                                sx={{ 
                                    minWidth: 'auto', p: 2, borderRadius: '50%', border: '2px solid', borderColor: 'primary.main',
                                    color: 'primary.main', bgcolor: 'background.paper', '&:hover': { bgcolor: 'action.hover' },
                                    boxShadow: `4px 4px 0px ${theme.palette.primary.main}`
                                }}
                            >
                                <ArrowBackIcon />
                            </Button>
                            <Box>
                                <Typography variant="h2" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.04em', fontSize: { xs: '2.5rem', md: '4rem' }, lineHeight: 1 }}>
                                    Checkout.
                                </Typography>
                                <Typography sx={{ color: 'text.secondary', fontSize: '1.1rem', mt: 1, fontWeight: 500 }}>
                                    Review your itinerary and complete your booking seamlessly.
                                </Typography>
                            </Box>
                        </Box>

                        <Stack direction={{ xs: 'column', lg: 'row' }} spacing={{ xs: 6, lg: 8 }} alignItems="flex-start">
                            
                            {/* Left Column: Form Section */}
                            <Box sx={{ flex: '1 1 auto', width: '100%' }}>
                                <Paper elevation={0} sx={{ 
                                    p: { xs: 4, md: 6 }, 
                                    borderRadius: '32px', 
                                    bgcolor: 'background.paper', 
                                    border: '2px solid',
                                    borderColor: 'primary.main'
                                }}>
                                    <Box sx={{ mb: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <Avatar sx={{ bgcolor: 'secondary.main', color: 'secondary.contrastText', width: 48, height: 48 }}>
                                            <Typography sx={{ fontWeight: 700, fontSize: '1.2rem' }}>/</Typography>
                                        </Avatar>
                                        <Box>
                                            <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.02em' }}>
                                                Traveler Information
                                            </Typography>
                                            <Typography sx={{ color: 'text.secondary', fontSize: '0.95rem' }}>
                                                Enter details exactly as they appear on your passport.
                                            </Typography>
                                        </Box>
                                    </Box>
                                    
                                    <UnifiedBookingForm onSubmit={(payload) => console.log("Payload", payload)} />
                                </Paper>
                            </Box>

                            {/* Right Column: Order Summary (Editorial Style) */}
                            <Box sx={{ 
                                width: { xs: '100%', lg: '480px' }, 
                                flexShrink: 0, 
                                position: 'sticky', 
                                top: 100
                            }}>
                                <Paper elevation={0} sx={{ 
                                    p: { xs: 4, md: 5 }, 
                                    borderRadius: '32px', 
                                    bgcolor: 'background.paper', 
                                    border: '2px solid',
                                    borderColor: 'primary.main',
                                    boxShadow: `8px 8px 0px ${theme.palette.primary.main}` // Brutalist touch
                                }}>
                                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 4, color: 'text.primary', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
                                        Itinerary Summary
                                    </Typography>

                                    {/* FLIGHT */}
                                    {outboundTrip && firstLeg && (
                                        <Box sx={{ mb: 5 }}>
                                            <Stack direction="row" alignItems="center" gap={2} sx={{ mb: 2 }}>
                                                <Box sx={{ bgcolor: 'secondary.light', p: 1.5, borderRadius: '12px', opacity: 0.9 }}>
                                                    <FlightTakeoffIcon sx={{ color: 'secondary.contrastText', display: 'block' }} />
                                                </Box>
                                                <Box>
                                                    <Typography sx={{ fontWeight: 800, color: 'text.primary', fontSize: '1.1rem', letterSpacing: '-0.01em' }}>Outbound Flight</Typography>
                                                    <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', fontWeight: 600 }}>{outboundTrip.from} → {outboundTrip.to}</Typography>
                                                </Box>
                                            </Stack>
                                            <Box sx={{ pl: 7 }}>
                                                <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: 'text.primary' }}>
                                                    {formatDateTime(firstLeg.departureDateTime).date} at {formatDateTime(firstLeg.departureDateTime).time}
                                                </Typography>
                                                <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', mt: 0.5 }}>
                                                    {firstLeg.carrierName} • {firstLeg.flightNumber} • {outboundTrip.totalFlightDuration}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    )}

                                    {/* HOTEL */}
                                    {hotel && hotelOffer && (
                                        <Box sx={{ mb: 5 }}>
                                            <Stack direction="row" alignItems="center" gap={2} sx={{ mb: 2 }}>
                                                <Box sx={{ bgcolor: 'secondary.light', p: 1.5, borderRadius: '12px', opacity: 0.9 }}>
                                                    <HotelIcon sx={{ color: 'secondary.contrastText', display: 'block' }} />
                                                </Box>
                                                <Box>
                                                    <Typography sx={{ fontWeight: 800, color: 'text.primary', fontSize: '1.1rem', letterSpacing: '-0.01em' }}>Accommodation</Typography>
                                                    <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', fontWeight: 600 }}>
                                                        {Math.ceil(
                                                            (new Date(hotelOffer.checkOutDate).getTime() - new Date(hotelOffer.checkInDate).getTime()) /
                                                            (1000 * 60 * 60 * 24)
                                                        )} Nights Stay
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                            <Box sx={{ pl: 7 }}>
                                                <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: 'text.primary', lineHeight: 1.4 }}>
                                                    {hotel.name}
                                                </Typography>
                                                <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', mt: 0.5 }}>
                                                    Check-in: {new Date(hotelOffer.checkInDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    )}

                                    {/* ACTIVITIES */}
                                    {selectedActivities.length > 0 && (
                                        <Box sx={{ mb: 5 }}>
                                            <Stack direction="row" alignItems="center" gap={2} sx={{ mb: 2 }}>
                                                <Box sx={{ bgcolor: 'secondary.light', p: 1.5, borderRadius: '12px', opacity: 0.9 }}>
                                                    <LocalActivityIcon sx={{ color: 'secondary.contrastText', display: 'block' }} />
                                                </Box>
                                                <Box>
                                                    <Typography sx={{ fontWeight: 800, color: 'text.primary', fontSize: '1.1rem', letterSpacing: '-0.01em' }}>Experiences</Typography>
                                                    <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', fontWeight: 600 }}>{selectedActivities.length} Selected</Typography>
                                                </Box>
                                            </Stack>
                                            <Box sx={{ pl: 7 }}>
                                                <Stack spacing={1.5}>
                                                    {selectedActivities.map((activity) => (
                                                        <Box key={activity.id} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: 'text.primary' }}>{activity.name}</Typography>
                                                            <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: 'text.secondary' }}>{activity.price?.currencyCode} {activity.price?.amount}</Typography>
                                                        </Box>
                                                    ))}
                                                </Stack>
                                            </Box>
                                        </Box>
                                    )}

                                    <Divider sx={{ my: 4, borderColor: 'primary.main', borderBottomWidth: 2 }} />

                                    <Box sx={{ mb: 4 }}>
                                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                                            <Typography sx={{ color: 'text.secondary', fontWeight: 600 }}>Flights</Typography>
                                            <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>
                                                {mockFlightData?.currencyCode} {flightPrice.toLocaleString("en-IN")}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                                            <Typography sx={{ color: 'text.secondary', fontWeight: 600 }}>Hotels</Typography>
                                            <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>
                                                {hotelOffer?.price.currency} {hotelPrice.toLocaleString("en-IN")}
                                            </Typography>
                                        </Stack>
                                    </Box>

                                    <Box sx={{ 
                                        p: 3, 
                                        bgcolor: 'action.hover', 
                                        borderRadius: '20px',
                                        border: '1px solid',
                                        borderColor: 'divider'
                                    }}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                                            <Typography sx={{ fontSize: '1.1rem', fontWeight: 700, color: 'text.secondary' }}>Total</Typography>
                                            <Typography sx={{ fontSize: '2rem', fontWeight: 800, color: 'text.primary', letterSpacing: '-0.03em' }}>
                                                {mockFlightData?.currencyCode} {totalPrice.toLocaleString("en-IN")}
                                            </Typography>
                                        </Stack>
                                    </Box>

                                    <Box sx={{ mt: 3, display: 'flex', gap: 1.5, alignItems: 'center', justifyContent: 'center' }}>
                                        <CheckCircleIcon sx={{ color: 'success.main', fontSize: '1.2rem' }} />
                                        <Typography sx={{ fontSize: '0.85rem', fontWeight: 600, color: 'text.secondary' }}>
                                            Free cancellation within 24 hours.
                                        </Typography>
                                    </Box>

                                </Paper>
                            </Box>
                        </Stack>
                    </Box>
                )}
            </Container>
        </Box>
    );
}

export default UnifiedBooking;
