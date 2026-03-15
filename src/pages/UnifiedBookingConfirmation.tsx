import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    CardHeader,
    Chip,
    Divider,
    Grid,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import React from "react";
import { useAppSelector } from "../redux/store/hooks";
import { formatDateTime } from "../utils/dateFormatter";

const hotelBookingResponse = {
    self: "http://test.api.amadeus.com/v2/booking/hotel-orders/OFFSMkFKLzIwMjYtMDMtMTU=",
    type: "hotel-order",
    id: "OFFSMkFKLzIwMjYtMDMtMTU=",
    hotelBookings: [
        {
            type: "hotel-booking",
            id: "MS85MTA0MDk5Mi85MTA0MDk5Mg==",
            bookingStatus: "CONFIRMED",
            roomAssociations: [
                {
                    hotelOfferId: "******",
                    guestReferences: [{ guestReference: "1" }],
                },
            ],
            hotelOffer: {
                type: "hotel-offer",
                id: "******",
                checkInDate: "2026-04-04",
                checkOutDate: "2026-04-07",
                roomQuantity: 1,
                rateCode: "JCJ",
                room: {
                    type: "A**",
                    description: {
                        lang: "EN",
                        text: "This is the best leisure rate plan suitable for families looking to spend some quality time",
                    },
                },
                guests: { adults: 1 },
                price: {
                    currency: "EUR",
                    sellingTotal: "270.00",
                    base: "270.00",
                    variations: {
                        changes: [
                            {
                                startDate: "2026-04-04",
                                endDate: "2026-04-07",
                                currency: "EUR",
                                base: "90.00",
                            },
                        ],
                    },
                },
                policies: {
                    paymentType: "GUARANTEE",
                    guarantee: {
                        acceptedPayments: {
                            creditCards: [
                                "AU",
                                "AX",
                                "CA",
                                "CB",
                                "CG",
                                "CX",
                                "DC",
                                "DS",
                                "GK",
                                "JC",
                                "TC",
                                "TP",
                                "VI",
                            ],
                        },
                    },
                },
            },
            hotel: {
                hotelId: "HNPARNUJ",
                chainCode: "HN",
                name: "HN TEST PROPERTY2 FOR E2E TESTING",
                self: "http://test.api.amadeus.com/v1/reference-data/locations/by-hotel?hotelID=HNPARNUJ",
            },
        },
    ],
    associatedRecords: [{ reference: "8QR2AJ", originSystemCode: "GDS" }],
    guests: [
        {
            tid: 1,
            id: 1,
            phone: "9988998898",
            email: "rthakur.0211@gmail.com",
            title: "MR",
            firstName: "JOHNNY",
            lastName: "DOE",
        },
    ],
};

const flightBookingResponse = {
    orderId: "eJzTd9e38PcN944AAAszAnQ",
    travelers: [
        {
            id: "1",
            dateOfBirth: "1999-10-09",
            gender: "MALE",
            firstName: "Johnny",
            lastName: "Doe",
            email: null,
            phones: [
                {
                    deviceType: "MOBILE",
                    countryCallingCode: "1",
                    number: "9988998898",
                },
            ],
            documents: [
                {
                    number: "PN998878",
                    expiryDate: "2032-08-09",
                    issuanceCountry: "IN",
                    nationality: "IN",
                    documentType: "PASSPORT",
                    holder: true,
                },
            ],
        },
    ],
    flightOffer: {
        oneWay: false,
        seatsAvailable: 0,
        currencyCode: "INR",
        basePrice: "20325.00",
        totalPrice: "30785.00",
        fees: null,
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
                        carrierName: null,
                        operatingCarrierCode: null,
                        operatingCarrierName: null,
                        aircraftCode: "773",
                        aircraft: null,
                        departureAirport: "DEL",
                        departureTerminal: "3",
                        departureDateTime: "2026-04-04T20:05:00",
                        arrivalAirport: "JED",
                        arrivalTerminal: "1",
                        arrivalDateTime: "2026-04-04T23:05:00",
                        duration: "5h 30m",
                        layoverAfter: "2h 15m",
                    },
                    {
                        legNo: "10",
                        flightNumber: "131",
                        carrierCode: "SV",
                        carrierName: null,
                        operatingCarrierCode: null,
                        operatingCarrierName: null,
                        aircraftCode: "789",
                        aircraft: null,
                        departureAirport: "JED",
                        departureTerminal: "1",
                        departureDateTime: "2026-04-05T01:20:00",
                        arrivalAirport: "CDG",
                        arrivalTerminal: "1",
                        arrivalDateTime: "2026-04-05T06:25:00",
                        duration: "6h 5m",
                        layoverAfter: null,
                    },
                ],
            },
        ],
        pricingAdditionalInfo: null,
    },
};

const formatPrice = (value?: string | number | null) => {
    if (value === undefined || value === null || value === "") return "0.00";
    const parsed = typeof value === "string" ? parseFloat(value) : Number(value);
    return Number.isNaN(parsed) ? "0.00" : parsed.toFixed(2);
};

const calculateNights = (checkIn?: string, checkOut?: string) => {
    if (!checkIn || !checkOut) return null;
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    if (Number.isNaN(inDate.getTime()) || Number.isNaN(outDate.getTime())) return null;
    const diff = outDate.getTime() - inDate.getTime();
    if (diff <= 0) return null;
    return Math.round(diff / (1000 * 60 * 60 * 24));
};

function UnifiedBookingConfirmation() {
    const { flightBooking, hotelBooking } = useAppSelector((state) => state.package);
    const flightData = flightBooking ?? flightBookingResponse;
    const hotelData = hotelBooking ?? hotelBookingResponse;

    const flightOffer = flightData?.flightOffer;
    const travelers = flightData?.travelers ?? [];
    const hotelOrder = hotelData?.hotelBookings?.[0];
    const hotelOffer = hotelOrder?.hotelOffer;
    const hotelGuests = hotelData?.guests ?? [];
    const nights = calculateNights(hotelOffer?.checkInDate, hotelOffer?.checkOutDate);

    const showFlight = Boolean(flightData?.orderId);
    const showHotel = Boolean(hotelOrder?.id);

    return (
        <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 3, md: 5 } }}>
            <Typography variant="h4" fontWeight={600} gutterBottom>
                Travel package confirmed
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Below is the latest booking confirmation for the flight and hotel that were selected through the chatbot.
            </Typography>

            <Grid container spacing={3}>
                <Grid sx={{ xs: 12, md: 8 }}>
                    <Stack spacing={3}>
                        {showFlight ? (
                            <Card sx={{ borderRadius: 3, boxShadow: 6 }}>
                                <CardHeader
                                    title="Flight Booking Confirmation"
                                    subheader={`Order ID: ${flightData.orderId ?? "Pending"}`}
                                />
                                <Divider />
                                <CardContent>
                                    <Box textAlign="center" mb={2}>
                                        <Typography variant="h5" fontWeight={700}>
                                            Total Price: {flightOffer?.totalPrice ?? "0.00"} {flightOffer?.currencyCode ?? ""}
                                        </Typography>
                                        <Typography color="text.secondary">
                                            Base Price: {flightOffer?.basePrice ?? "0.00"}
                                        </Typography>
                                    </Box>
                                    <Divider sx={{ mb: 2 }} />

                                    <Typography variant="h6" gutterBottom>
                                        Traveler Details
                                    </Typography>
                                    {travelers.length > 0 ? (
                                        travelers.map((traveler) => (
                                            <Card
                                                key={traveler.id}
                                                sx={{ mb: 2, p: 2, bgcolor: "background.paper", borderRadius: 2 }}
                                            >
                                                <Typography variant="subtitle1" fontWeight={600}>
                                                    {traveler.firstName} {traveler.lastName} ({traveler.gender})
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    DOB: {traveler.dateOfBirth}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    Phone: +{traveler.phones?.[0]?.countryCallingCode ?? ""} {traveler.phones?.[0]?.number ?? ""}
                                                </Typography>
                                                {traveler.documents?.[0]?.number && (
                                                    <Typography variant="body2" color="text.secondary">
                                                        Passport: {traveler.documents[0].number}
                                                    </Typography>
                                                )}
                                            </Card>
                                        ))
                                    ) : (
                                        <Typography variant="body2" color="text.secondary">
                                            Traveler details will be available once the flight booking is completed.
                                        </Typography>
                                    )}

                                    <Divider sx={{ mb: 2 }} />

                                    <Typography variant="h6" gutterBottom>
                                        Flight Details
                                    </Typography>
                                    {flightOffer?.trips?.map((trip) => (
                                        <Accordion key={trip.tripNo} sx={{ mb: 1, borderRadius: 2 }}>
                                            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                                <Typography sx={{ flexGrow: 1 }} fontWeight={600}>
                                                    {trip.from} → {trip.to} • Stops: {trip.stops} • Duration: {trip.totalFlightDuration}
                                                </Typography>
                                                <Chip label={trip.tripType} color="primary" size="small" variant="outlined" />
                                            </AccordionSummary>
                                            <AccordionDetails>
                                                <List>
                                                    {trip.legs?.map((leg) => (
                                                        <ListItem key={leg.legNo} alignItems="flex-start" sx={{ mb: 1 }}>
                                                            <ListItemIcon>
                                                                <FlightTakeoffIcon color="primary" />
                                                            </ListItemIcon>
                                                            <ListItemText
                                                                primary={
                                                                    <Typography component="div" fontWeight={600}>
                                                                        {leg.departureAirport} → {leg.arrivalAirport}
                                                                    </Typography>
                                                                }
                                                                secondary={
                                                                    <>
                                                                        <Typography component="div" variant="body2">
                                                                            {formatDateTime(leg.departureDateTime)} → {formatDateTime(leg.arrivalDateTime)}
                                                                        </Typography>
                                                                        <Typography component="div" variant="body2">
                                                                            Duration: {leg.duration}
                                                                        </Typography>
                                                                        <Stack direction="row" spacing={1} mt={1}>
                                                                            <Chip label={`${leg.carrierCode} ${leg.flightNumber}`} color="primary" size="small" />
                                                                            {leg.layoverAfter && (
                                                                                <Chip
                                                                                    label={`Layover: ${leg.layoverAfter}`}
                                                                                    size="small"
                                                                                    color="secondary"
                                                                                    variant="outlined"
                                                                                />
                                                                            )}
                                                                        </Stack>
                                                                    </>
                                                                }
                                                            />
                                                        </ListItem>
                                                    ))}
                                                </List>
                                            </AccordionDetails>
                                        </Accordion>
                                    ))}
                                </CardContent>
                                <Divider />
                                <CardActions sx={{ justifyContent: "flex-end", p: 2 }}>
                                    <Button variant="contained" color="primary">
                                        Download Ticket
                                    </Button>
                                    <Button variant="outlined" color="secondary">
                                        Email Itinerary
                                    </Button>
                                </CardActions>
                            </Card>
                        ) : (
                            <Paper elevation={1} sx={{ p: 3, borderRadius: 3 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Flight booking is not available yet.
                                </Typography>
                            </Paper>
                        )}

                        {showHotel ? (
                            <Stack spacing={2}>
                                <Card sx={{ borderRadius: 3 }}>
                                    <CardContent>
                                        <Typography variant="h6" fontWeight={600} gutterBottom>
                                            Booking Summary
                                        </Typography>
                                        <Divider sx={{ mb: 2 }} />
                                        <Grid container spacing={2}>
                                            <Grid sx={{ xs: 12, sm: 6 }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Booking ID
                                                </Typography>
                                                <Typography fontWeight={600}>{hotelOrder?.id ?? "-"}</Typography>
                                            </Grid>
                                            <Grid sx={{ xs: 12, sm: 6 }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Status
                                                </Typography>
                                                <Chip label={hotelOrder?.bookingStatus ?? "Pending"} size="small" color="primary" />
                                            </Grid>
                                            <Grid sx={{ xs: 12, sm: 6 }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Check-in
                                                </Typography>
                                                <Typography fontWeight={600}>{hotelOffer?.checkInDate ?? "-"}</Typography>
                                            </Grid>
                                            <Grid sx={{ xs: 12, sm: 6 }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Check-out
                                                </Typography>
                                                <Typography fontWeight={600}>{hotelOffer?.checkOutDate ?? "-"}</Typography>
                                            </Grid>
                                            {nights !== null && (
                                                <Grid sx={{ xs: 12 }}>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Duration
                                                    </Typography>
                                                    <Typography fontWeight={600}>{nights} night{nights === 1 ? "" : "s"}</Typography>
                                                </Grid>
                                            )}
                                        </Grid>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <Box
                                        sx={{
                                            height: 200,
                                            backgroundSize: "cover",
                                            backgroundPosition: "center",
                                            backgroundImage:
                                                "url(https://images.unsplash.com/photo-1501117716987-c8e0c3f4a5b8?auto=format&fit=crop&w=1200&q=80)",
                                            borderRadius: 3,
                                        }}
                                    />
                                    <CardContent>
                                        <Typography variant="h6" fontWeight={600}>
                                            {hotelOrder?.hotel?.name ?? "Hotel"}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Chain: {hotelOrder?.hotel?.chainCode ?? "N/A"}
                                        </Typography>
                                        <Divider sx={{ my: 2 }} />
                                        <Typography variant="subtitle2" fontWeight={600}>
                                            Room Details
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {hotelOffer?.room?.type ?? "Room information not available"}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1, whiteSpace: "pre-line" }}>
                                            {hotelOffer?.room?.description?.text ?? "Enjoy a relaxing stay."}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                            Guests: {hotelOffer?.guests?.adults ?? 0} adult(s)
                                        </Typography>
                                    </CardContent>
                                </Card>

                                <Card sx={{ borderRadius: 3 }}>
                                    <CardContent>
                                        <Typography variant="h6" fontWeight={600} gutterBottom>
                                            Guest Details
                                        </Typography>
                                        <Divider sx={{ mb: 2 }} />
                                        {hotelGuests.length > 0 ? (
                                            hotelGuests.map((guest) => (
                                                <Box key={guest.id} sx={{ mb: 1.5 }}>
                                                    <Typography variant="body1" fontWeight={600}>
                                                        {guest.title} {guest.firstName} {guest.lastName}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Email: {guest.email ?? "-"}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Phone: {guest.phone ?? "-"}
                                                    </Typography>
                                                </Box>
                                            ))
                                        ) : (
                                            <Typography variant="body2" color="text.secondary">
                                                Guest information will appear once the hotel booking is confirmed.
                                            </Typography>
                                        )}
                                    </CardContent>
                                </Card>

                                <Card sx={{ borderRadius: 3 }}>
                                    <CardContent>
                                        <Typography variant="h6" fontWeight={600} gutterBottom>
                                            Payment Details
                                        </Typography>
                                        <Divider sx={{ mb: 2 }} />
                                        {hotelData?.payment ? (
                                            <>
                                                <Typography variant="body2">
                                                    Method: {hotelData.payment.method}
                                                </Typography>
                                                <Typography variant="body2" sx={{ mt: 1 }}>
                                                    Card: {hotelData.payment.paymentCard.paymentCardInfo.vendorCode}
                                                    {` **** **** ${hotelData.payment.paymentCard.paymentCardInfo.cardNumber.slice(-4)}`}
                                                </Typography>
                                                <Typography variant="body2">Holder: {hotelData.payment.paymentCard.paymentCardInfo.holderName}</Typography>
                                            </>
                                        ) : (
                                            <Typography variant="body2" color="text.secondary">
                                                Payment information will be shown once the hotel booking details are persisted.
                                            </Typography>
                                        )}
                                    </CardContent>
                                </Card>

                                <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
                                    <Button variant="outlined">Download PDF</Button>
                                    <Button variant="contained" color="primary">
                                        Back to Home
                                    </Button>
                                </Box>
                            </Stack>
                        ) : (
                            <Paper elevation={1} sx={{ p: 3, borderRadius: 3 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Hotel booking is not available yet.
                                </Typography>
                            </Paper>
                        )}
                    </Stack>
                </Grid>

                <Grid sx={{ xs: 12, md: 4 }}>
                    <Paper elevation={2} sx={{ p: 3, borderRadius: 3, height: "100%" }}>
                        <Typography variant="h6" fontWeight={600} gutterBottom>
                            Package summary
                        </Typography>
                        <Stack spacing={1.25}>
                            <Typography variant="body2" color="text.secondary">
                                Travelers registered
                            </Typography>
                            <Typography variant="h5" fontWeight={600}>
                                {Math.max(travelers.length, hotelGuests.length, 1)}
                            </Typography>
                            {showFlight && (
                                <Typography variant="body1">
                                    Flight total: {flightOffer?.currencyCode ?? ""} {formatPrice(flightOffer?.totalPrice)}
                                </Typography>
                            )}
                            {showHotel && (
                                <Typography variant="body1">
                                    Hotel total: {hotelOffer?.price?.currency ?? ""} {formatPrice(hotelOffer?.price?.sellingTotal)}
                                </Typography>
                            )}
                            {hotelOrder?.associatedRecords?.[0]?.reference && (
                                <Typography variant="body2" color="text.secondary">
                                    Package reference: {hotelOrder.associatedRecords[0].reference}
                                </Typography>
                            )}
                        </Stack>
                        <Divider sx={{ my: 2 }} />
                        <Typography variant="body2" color="text.secondary">
                            Review the travel components above and proceed with any follow-up actions from here.
                        </Typography>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}

export default UnifiedBookingConfirmation;
