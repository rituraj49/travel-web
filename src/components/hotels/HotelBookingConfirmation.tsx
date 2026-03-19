import {
    Box,
    Typography,
    Card,
    CardContent,
    Divider,
    Grid,
    Button,
    Chip,
} from "@mui/material";
import React from "react";

const parseJSON = (value: any) => {
    if (!value) return null;
    if (typeof value === "object") return value;
    try {
        return JSON.parse(value);
    } catch (error) {
        return null;
    }
};

function HotelBookingConfirmation({ booking }: { booking: any }) {
    if (!booking) return null;

    const bookingResponse =
        booking.hotelBookings?.length
            ? booking
            : parseJSON(booking.bookingResponse);
    const bookingRequest = parseJSON(booking.bookingRequest);
    const hotelBooking = bookingResponse?.hotelBookings?.[0];
    const offer = hotelBooking?.hotelOffer;
    const guest =
        bookingResponse?.guests?.[0] ??
        booking?.guests?.[0] ??
        hotelBooking?.guests?.[0];
    const associatedRecord = bookingResponse?.associatedRecords?.[0];
    const paymentInfo =
        booking.payment ?? bookingRequest?.data?.payment ?? null;
    const cardInfo = paymentInfo?.paymentCard?.paymentCardInfo;
    const cancellations = offer?.policies?.cancellations ?? [];
    const acceptedCards =
        offer?.policies?.guarantee?.acceptedPayments?.creditCards ?? [];

    const bookingId =
        booking.supplierBookingId ??
        hotelBooking?.id ??
        bookingResponse?.id ??
        "N/A";
    const confirmationNumber =
        associatedRecord?.reference ?? hotelBooking?.id ?? "N/A";
    const basePrice = offer?.price?.base ?? offer?.price?.sellingTotal ?? 0;
    const totalPrice =
        offer?.price?.sellingTotal ??
        offer?.price?.total ??
        basePrice;
    const currency = offer?.price?.currency ?? booking.currency ?? "";

    return (
        <Box sx={{ maxWidth: 900, mx: "auto", p: 3 }}>
            {/* BOOKING SUMMARY */}
            <Card sx={{ mb: 3, borderRadius: 3, p: 2 }}>
                <CardContent>
                    <Typography variant="h6" fontWeight={600}>
                        Booking Summary
                    </Typography>
                    <Divider sx={{ my: 2 }} />

                    <Grid container spacing={2}>
                        <Grid sx={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">
                                Booking ID:
                            </Typography>
                            <Typography fontWeight={600}>{bookingId}</Typography>
                        </Grid>

                        <Grid sx={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">
                                Confirmation Number:
                            </Typography>
                            <Typography fontWeight={600}>{confirmationNumber}</Typography>
                        </Grid>

                        <Grid sx={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">
                                Check-in Date:
                            </Typography>
                            <Typography fontWeight={600}>
                                {offer?.checkInDate ?? "N/A"}
                            </Typography>
                        </Grid>

                        <Grid sx={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">
                                Check-out Date:
                            </Typography>
                            <Typography fontWeight={600}>
                                {offer?.checkOutDate ?? "N/A"}
                            </Typography>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* HOTEL DETAILS */}
            <Card sx={{ mb: 3, borderRadius: 3 }}>
                <Box
                    sx={{
                        height: 200,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundImage: `url(https://plus.unsplash.com/premium_photo-1661964071015-d97428970584?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0)`,
                        borderTopLeftRadius: 12,
                        borderTopRightRadius: 12,
                    }}
                />

                <CardContent>
                    <Typography variant="h6" fontWeight={600}>
                        {hotelBooking?.hotel?.name ?? booking.hotelName ?? "Hotel"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Chain Code: {hotelBooking?.hotel?.chainCode ?? "N/A"}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="body1" fontWeight={600}>
                        Room Type
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {offer?.room?.type ?? "N/A"}
                    </Typography>

                    <Typography variant="body2" sx={{ whiteSpace: "pre-line", mt: 1 }}>
                        {offer?.room?.description?.text ?? "Room details not available."}
                    </Typography>

                    <Box sx={{ mt: 2 }}>
                        <Chip
                            label={`Guests: ${offer?.guests?.adults ?? booking.roomCount ?? 1} Adult(s)`}
                            color="primary"
                            variant="outlined"
                        />
                    </Box>
                </CardContent>
            </Card>

            {/* GUEST DETAILS */}
            <Card sx={{ mb: 3, borderRadius: 3, p: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                    Guest Details
                </Typography>
                <Divider sx={{ my: 2 }} />

                <Typography>
                    {guest?.title ?? ""} {guest?.firstName ?? ""} {guest?.lastName ?? ""}
                </Typography>
                {guest?.email && (
                    <Typography variant="body2" color="text.secondary">
                        Email: {guest.email}
                    </Typography>
                )}
                {guest?.phone && (
                    <Typography variant="body2" color="text.secondary">
                        Phone: {guest.phone}
                    </Typography>
                )}
            </Card>

            {/* PRICE DETAILS */}
            <Card sx={{ mb: 3, borderRadius: 3, p: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                    Price Details
                </Typography>
                <Divider sx={{ my: 2 }} />

                <Grid container spacing={2}>
                    <Grid sx={{ xs: 6 }}>
                        <Typography variant="body2">Base Price</Typography>
                    </Grid>
                    <Grid sx={{ xs: 6 }} textAlign="right">
                        <Typography variant="body2">
                            {currency} {basePrice}
                        </Typography>
                    </Grid>

                    {offer?.price?.variations?.changes?.map((change: any, index: number) => (
                        <React.Fragment key={index}>
                            <Grid sx={{ xs: 6 }}>
                                <Typography variant="body2">
                                    {change.startDate} - {change.endDate}
                                </Typography>
                            </Grid>
                            <Grid sx={{ xs: 6 }} textAlign="right">
                                <Typography variant="body2">
                                    {change.currency ?? currency} {change.base}
                                </Typography>
                            </Grid>
                        </React.Fragment>
                    ))}

                    <Grid sx={{ xs: 12 }}>
                        <Divider sx={{ my: 1 }} />
                    </Grid>

                    <Grid sx={{ xs: 6 }}>
                        <Typography fontWeight={600}>Total</Typography>
                    </Grid>
                    <Grid sx={{ xs: 6 }} textAlign="right">
                        <Typography fontWeight={700} color="green">
                            {currency} {totalPrice}
                        </Typography>
                    </Grid>
                </Grid>
            </Card>

            {/* CANCELLATION POLICY */}
            <Card sx={{ mb: 3, borderRadius: 3, p: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                    Cancellation Policy
                </Typography>
                <Divider sx={{ my: 2 }} />

                {cancellations.length ? (
                    cancellations.map((cancel: any, idx: number) => (
                        <Box key={idx} sx={{ mb: 1 }}>
                            <Typography variant="body2">
                                Cancellation Fee: {cancel.amount} {currency}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Deadline: {cancel.deadline}
                            </Typography>
                        </Box>
                    ))
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        No cancellation details provided. {offer?.policies?.paymentType && `Payment Type: ${offer.policies.paymentType}`}
                    </Typography>
                )}

                {offer?.policies?.paymentType && (
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        Payment Type: {offer.policies.paymentType}
                    </Typography>
                )}
                {acceptedCards.length > 0 && (
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        Accepted Cards: {acceptedCards.join(", ")}
                    </Typography>
                )}
            </Card>

            {/* PAYMENT DETAILS */}
            <Card sx={{ mb: 3, borderRadius: 3, p: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                    Payment Details
                </Typography>
                <Divider sx={{ my: 2 }} />

                {paymentInfo ? (
                    <>
                        <Typography variant="body2">Method: {paymentInfo.method}</Typography>
                        {cardInfo && (
                            <Typography variant="body2" sx={{ mt: 1 }}>
                                Card: {cardInfo.vendorCode}
                                {cardInfo.cardNumber && ` **** **** ${cardInfo.cardNumber.slice(-4)}`}
                            </Typography>
                        )}
                        {cardInfo?.holderName && (
                            <Typography variant="body2">
                                Holder: {cardInfo.holderName}
                            </Typography>
                        )}
                    </>
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        Payment information is not available.
                    </Typography>
                )}
            </Card>

            {/* ACTION BUTTONS */}
            <Box sx={{ display: "flex", gap: 2, justifyContent: "center", mt: 4 }}>
                <Button variant="outlined">Download PDF</Button>
                <Button variant="outlined">View Reservation</Button>
                <Button variant="contained" color="primary">
                    Back to Home
                </Button>
            </Box>
        </Box>
    )
}

export default HotelBookingConfirmation
