import React, { useMemo } from "react";
import {
    Box,
    Button,
    Chip,
    Container,
    Divider,
    Grid,
    Paper,
    Stack,
    Typography,
    Card,
    CardContent,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import FlightLandIcon from "@mui/icons-material/FlightLand";
import HotelIcon from "@mui/icons-material/Hotel";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AirlineSeatReclineExtraIcon from "@mui/icons-material/AirlineSeatReclineExtra";
import PackageSummaryCard from "../components/chatbot/PackageSummaryCard";
import UnifiedBookingForm from "../components/booking/UnifiedBookingForm";
import { useAppSelector } from "../redux/store/hooks";
import { formatDate } from "../utils/dateFormatter";
import type { TravelPackage } from "../types/chatbotTypes";

const parseNumber = (value?: string | number | null): number => {
    if (typeof value === "number") return value;
    if (typeof value === "string") {
        const parsed = Number(value);
        return Number.isNaN(parsed) ? 0 : parsed;
    }
    return 0;
};

const formatDateValue = (value?: string | Date | null): string => {
    if (!value) return "-";
    try {
        return formatDate(value);
    } catch {
        return String(value);
    }
};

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

const calculateLayoverTime = (
    arrivalTime: string,
    nextDepartureTime: string
): string => {
    const arrival = new Date(arrivalTime);
    const departure = new Date(nextDepartureTime);
    const diffMs = departure.getTime() - arrival.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
};

interface FlightLeg {
    legNo: string;
    flightNumber: string;
    carrierCode: string;
    carrierName: string;
    aircraft: string;
    departureAirport: string;
    departureTerminal?: string;
    departureDateTime: string;
    arrivalAirport: string;
    arrivalTerminal?: string;
    arrivalDateTime: string;
    duration: string;
    layoverAfter?: string;
}

interface FlightTrip {
    tripNo: number;
    tripType: string;
    from: string;
    to: string;
    stops: number;
    totalFlightDuration: string;
    totalLayoverDuration: string;
    legs: FlightLeg[];
}

interface FlightObject {
    oneWay?: boolean;
    seatsAvailable?: number;
    currencyCode?: string;
    basePrice?: string;
    totalPrice?: string;
    totalTravelers?: number;
    trips?: FlightTrip[];
}

interface HotelOffer {
    id: string;
    checkInDate: string;
    checkOutDate: string;
    rateCode: string;
    boardType: string;
    room: {
        type: string;
        description: {
            text: string;
            lang: string;
        };
    };
    guests: {
        adults: number;
    };
    price: {
        currency: string;
        base: string;
        total: string;
    };
}

interface HotelData {
    type?: string;
    hotel?: {
        hotelId?: string;
        name?: string;
        cityCode?: string;
        latitude?: number;
        longitude?: number;
    };
    available?: boolean;
    offers?: HotelOffer[];
}

function UnifiedBooking() {
    const navigate = useNavigate();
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
            name: "Test Property for API Activate/De-activate",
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
                        text: "This is the best leisure rate plan suitable for families looking to spend some quality time\nRoom with lake view",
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

    const travelPackage = useMemo<TravelPackage>(
        () => ({
            selected_flight: selectedFlight,
            selected_hotel: selectedHotel,
            selected_activities: selectedActivities,
            params: {
                flights: flightSearchParams,
                hotels: hotelSearchParams,
            },
        }),
        [selectedFlight, selectedHotel, selectedActivities, flightSearchParams, hotelSearchParams]
    );

    const hasPackage = Boolean(mockFlightData && mockHotelData);

    // Extract flight data
    const outboundTrip = mockFlightData?.trips?.[0];
    const returnTrip = mockFlightData?.trips?.[1];
    const firstLeg = outboundTrip?.legs?.[0];
    const lastLeg = outboundTrip?.legs?.[outboundTrip.legs.length - 1];

    // Extract hotel data
    const hotel = mockHotelData?.hotel;
    const hotelOffer = mockHotelData?.offers?.[0];

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    Unified package booking
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Review your selected flight, hotel, and activities before finalizing the booking.
                </Typography>
            </Box>

            {!hasPackage ? (
                <Paper
                    elevation={3}
                    sx={{
                        p: 4,
                        borderRadius: 3,
                        textAlign: "center",
                        bgcolor: "rgba(244, 247, 255, 0.8)",
                    }}
                >
                    <Typography variant="h6" sx={{ mb: 1 }}>
                        No package data saved yet
                    </Typography>
                    <Typography color="text.secondary">
                        Head back to the travel assistant and select a flight and hotel so we can build the unified booking
                        flow for you.
                    </Typography>
                    <Button variant="contained" sx={{ mt: 2, textTransform: "none" }} onClick={() => navigate("/")}>
                        Go back to home
                    </Button>
                </Paper>
            ) : (
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "2fr 1fr" }, gap: 3 }} >
                    {/* Left: Booking Form */}
                    <Box>
                        <Stack spacing={3}>
                            <UnifiedBookingForm onSubmit={(payload) => console.log("Unified package payload", payload)} />

                            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, flexWrap: "wrap" }}>
                                <Button variant="outlined" onClick={() => navigate("/results")} sx={{ textTransform: "none" }}>
                                    Return to results
                                </Button>
                                {/* <Button variant="contained" onClick={() => navigate("/booking")} sx={{ textTransform: "none" }}>
                                    Proceed to booking
                                </Button> */}
                            </Box>
                        </Stack>
                    </Box>

                    {/* Right: Flight, Hotel & Summary */}
                    <Box>
                        <Stack spacing={3}>
                            {/* Flight Summary */}
                            {outboundTrip && firstLeg && lastLeg && (
                                <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
                                    <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 2 }}>
                                        <FlightTakeoffIcon color="primary" />
                                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                            Flight Details
                                        </Typography>
                                    </Stack>
                                    <Divider sx={{ mb: 2 }} />

                                    {/* Route and Basic Info */}
                                    <Box sx={{ mb: 3 }}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                                            <Box>
                                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                                    {outboundTrip.from} → {outboundTrip.to}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {outboundTrip.stops === 0 ? "Non-stop" : `${outboundTrip.stops} stop${outboundTrip.stops > 1 ? "s" : ""}`}
                                                </Typography>
                                            </Box>
                                            <Box sx={{ textAlign: "right" }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Total duration
                                                </Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                                    {outboundTrip.totalFlightDuration}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Box>

                                    {/* Flight Legs */}
                                    <Box sx={{ mb: 2 }}>
                                        {outboundTrip.legs.map((leg, index) => {
                                            const departureInfo = formatDateTime(leg.departureDateTime);
                                            const arrivalInfo = formatDateTime(leg.arrivalDateTime);

                                            return (
                                                <Box key={`leg-${index}`} sx={{ mb: 2 }}>
                                                    {/* Leg Header */}
                                                    <Stack
                                                        direction="row"
                                                        justifyContent="space-between"
                                                        sx={{
                                                            p: 1.5,
                                                            bgcolor: "background.default",
                                                            borderRadius: 1,
                                                            mb: 1,
                                                        }}
                                                    >
                                                        <Box>
                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                {leg.carrierName}
                                                            </Typography>
                                                            <Typography variant="caption" color="text.secondary">
                                                                Flight {leg.flightNumber} • {leg.aircraft}
                                                            </Typography>
                                                        </Box>
                                                        <Box sx={{ textAlign: "right" }}>
                                                            <Typography variant="caption" color="text.secondary">
                                                                {leg.duration}
                                                            </Typography>
                                                        </Box>
                                                    </Stack>

                                                    {/* Timeline */}
                                                    <Stack direction="row" gap={2}>
                                                        {/* Departure */}
                                                        <Box sx={{ minWidth: 120 }}>
                                                            <Stack direction="row" alignItems="flex-start" gap={1}>
                                                                <FlightTakeoffIcon
                                                                    sx={{ fontSize: 20, mt: 0.5, color: "primary.main" }}
                                                                />
                                                                <Box>
                                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                        {departureInfo.time}
                                                                    </Typography>
                                                                    <Typography variant="caption" color="text.secondary">
                                                                        {leg.departureAirport}
                                                                        {leg.departureTerminal && ` (T${leg.departureTerminal})`}
                                                                    </Typography>
                                                                    <Typography variant="caption" color="text.secondary" display="block">
                                                                        {departureInfo.date}
                                                                    </Typography>
                                                                </Box>
                                                            </Stack>
                                                        </Box>

                                                        {/* Arrow and Duration */}
                                                        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", pt: 1 }}>
                                                            <Box sx={{ width: "100%", height: 2, bgcolor: "divider" }} />
                                                            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                                                                {leg.duration}
                                                            </Typography>
                                                        </Box>

                                                        {/* Arrival */}
                                                        <Box sx={{ minWidth: 120 }}>
                                                            <Stack direction="row" alignItems="flex-start" gap={1}>
                                                                <FlightLandIcon
                                                                    sx={{ fontSize: 20, mt: 0.5, color: "primary.main" }}
                                                                />
                                                                <Box>
                                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                        {arrivalInfo.time}
                                                                    </Typography>
                                                                    <Typography variant="caption" color="text.secondary">
                                                                        {leg.arrivalAirport}
                                                                        {leg.arrivalTerminal && ` (T${leg.arrivalTerminal})`}
                                                                    </Typography>
                                                                    <Typography variant="caption" color="text.secondary" display="block">
                                                                        {arrivalInfo.date}
                                                                    </Typography>
                                                                </Box>
                                                            </Stack>
                                                        </Box>
                                                    </Stack>

                                                    {/* Layover */}
                                                    {leg.layoverAfter && index < outboundTrip.legs.length - 1 && (
                                                        <Box
                                                            sx={{
                                                                mt: 1.5,
                                                                p: 1,
                                                                bgcolor: "warning.lighter",
                                                                borderRadius: 1,
                                                                borderLeft: "3px solid",
                                                                borderColor: "warning.main",
                                                            }}
                                                        >
                                                            <Stack direction="row" alignItems="center" gap={1}>
                                                                <AccessTimeIcon sx={{ fontSize: 16, color: "warning.main" }} />
                                                                <Typography variant="caption" sx={{ fontWeight: 500 }}>
                                                                    Layover in {leg.arrivalAirport}: {leg.layoverAfter}
                                                                </Typography>
                                                            </Stack>
                                                        </Box>
                                                    )}
                                                </Box>
                                            );
                                        })}
                                    </Box>

                                    {/* Flight Info Badges */}
                                    <Stack direction="row" gap={1} sx={{ flexWrap: "wrap", mt: 2, pt: 2, borderTop: "1px solid", borderColor: "divider" }}>
                                        <Chip
                                            icon={<AirlineSeatReclineExtraIcon />}
                                            label={`${mockFlightData.totalTravelers} Traveler${mockFlightData.totalTravelers > 1 ? "s" : ""}`}
                                            size="small"
                                            variant="outlined"
                                        />
                                        <Chip label={`${mockFlightData.seatsAvailable} Seats available`} size="small" variant="outlined" />
                                    </Stack>
                                </Paper>
                            )}

                            {/* Hotel Summary */}
                            {hotel && hotelOffer && (
                                <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
                                    <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 2 }}>
                                        <HotelIcon color="primary" />
                                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                            Hotel Details
                                        </Typography>
                                    </Stack>
                                    <Divider sx={{ mb: 2 }} />

                                    {/* Hotel Header */}
                                    <Box sx={{ mb: 3 }}>
                                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                                            {hotel.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {hotel.cityCode} • ({hotel.latitude.toFixed(4)}°N, {hotel.longitude.toFixed(4)}°E)
                                        </Typography>
                                    </Box>

                                    {/* Check-in/out and Duration */}
                                    <Box sx={{ mb: 3, p: 2, bgcolor: "background.default", borderRadius: 1 }}>
                                        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                                            <Box>
                                                <Typography variant="caption" color="text.secondary">
                                                    Check-in
                                                </Typography>
                                                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                    {new Date(hotelOffer.checkInDate).toLocaleDateString("en-US", {
                                                        month: "short",
                                                        day: "numeric",
                                                    })}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography variant="caption" color="text.secondary">
                                                    Check-out
                                                </Typography>
                                                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                    {new Date(hotelOffer.checkOutDate).toLocaleDateString("en-US", {
                                                        month: "short",
                                                        day: "numeric",
                                                    })}
                                                </Typography>
                                            </Box>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                            {Math.ceil(
                                                (new Date(hotelOffer.checkOutDate).getTime() -
                                                    new Date(hotelOffer.checkInDate).getTime()) /
                                                (1000 * 60 * 60 * 24)
                                            )}{" "}
                                            nights
                                        </Typography>
                                    </Box>

                                    {/* Room Details */}
                                    <Box sx={{ mb: 3 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                                            Room Type
                                        </Typography>
                                        <Typography variant="body2">{hotelOffer.room.type}</Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                            {hotelOffer.room.description.text}
                                        </Typography>
                                    </Box>

                                    {/* Guests and Board Type */}
                                    <Stack direction="row" gap={2} sx={{ p: 1.5, bgcolor: "background.default", borderRadius: 1, mb: 2 }}>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary">
                                                Guests
                                            </Typography>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                {hotelOffer.guests.adults} Adult{hotelOffer.guests.adults > 1 ? "s" : ""}
                                            </Typography>
                                        </Box>
                                        <Divider orientation="vertical" flexItem />
                                        <Box>
                                            <Typography variant="caption" color="text.secondary">
                                                Board Type
                                            </Typography>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                {hotelOffer.boardType.replace(/_/g, " ")}
                                            </Typography>
                                        </Box>
                                    </Stack>

                                    {/* Rate Info */}
                                    <Box sx={{ p: 1.5, bgcolor: "info.lighter", borderRadius: 1 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Rate Code
                                        </Typography>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                            {hotelOffer.rateCode}
                                        </Typography>
                                    </Box>
                                </Paper>
                            )}

                            {/* Price Summary Card */}
                            <Card sx={{ borderRadius: 2 }}>
                                <CardContent>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                                        Price Summary
                                    </Typography>

                                    {/* Flight Price */}
                                    {mockFlightData && (
                                        <Box sx={{ mb: 2 }}>
                                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                                                <Typography variant="body2">Flight</Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {mockFlightData.currencyCode} {parseFloat(mockFlightData.basePrice).toLocaleString("en-IN")}
                                                </Typography>
                                            </Stack>
                                        </Box>
                                    )}

                                    {/* Hotel Price */}
                                    {hotelOffer && (
                                        <Box sx={{ mb: 2 }}>
                                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                                                <Typography variant="body2">Hotel</Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {hotelOffer.price.currency} {parseFloat(hotelOffer.price.total).toLocaleString("en-IN")}
                                                </Typography>
                                            </Stack>
                                        </Box>
                                    )}

                                    <Divider sx={{ my: 2 }} />

                                    {/* Total Price */}
                                    {/* {mockFlightData && hotelOffer && (
                                        <Stack direction="row" justifyContent="space-between">
                                            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                                                Total
                                            </Typography>
                                            <Typography
                                                variant="subtitle2"
                                                sx={{
                                                    fontWeight: 700,
                                                    color: "primary.main",
                                                    fontSize: "1.2rem",
                                                }}
                                            >
                                                {mockFlightData.currencyCode}{" "}
                                                {(
                                                    parseFloat(mockFlightData.basePrice) +
                                                    parseFloat(hotelOffer.price.total)
                                                ).toLocaleString("en-IN")}
                                            </Typography>
                                        </Stack>
                                    )} */}
                                </CardContent>
                            </Card>

                            {/* Package Summary */}
                            {travelPackage && (
                                <PackageSummaryCard
                                    travelPackage={travelPackage}
                                    onContinueToBooking={() => { }}
                                    canContinueToBooking={false}
                                    hideContinueButton
                                />
                            )}

                            {/* Selected Activities */}
                            {selectedActivities.length > 0 && (
                                <Paper elevation={2} sx={{ p: 2, borderRadius: 2 }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                                        Selected activities ({selectedActivities.length})
                                    </Typography>
                                    <Stack spacing={1}>
                                        {selectedActivities.map((activity) => (
                                            <Chip
                                                variant="outlined"
                                                size="small"
                                                key={activity.id}
                                                label={`${activity.name} · ${activity.price?.currencyCode ?? ""} ${activity.price?.amount ?? ""}`}
                                            />
                                        ))}
                                    </Stack>
                                </Paper>
                            )}
                        </Stack>
                    </Box>
                </Box>
            )}
        </Container>
    );
}


export default UnifiedBooking;
