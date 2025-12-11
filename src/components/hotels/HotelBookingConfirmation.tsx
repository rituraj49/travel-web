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

function HotelBookingConfirmation({ booking }: { booking: any }) {
    if (!booking) return null;

    const hotelBooking = booking.hotelBookings[0];
    const offer = hotelBooking.hotelOffer;
    const guest = booking.guests[0];
    const provider = hotelBooking.hotelProviderInformation && hotelBooking.hotelProviderInformation[0];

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
                            <Typography fontWeight={600}>{hotelBooking.id}</Typography>
                        </Grid>

                        <Grid sx={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">
                                Confirmation Number:
                            </Typography>
                            <Typography fontWeight={600}>
                                {provider && provider.confirmationNumber}
                            </Typography>
                        </Grid>

                        <Grid sx={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">
                                Check-in Date:
                            </Typography>
                            <Typography fontWeight={600}>
                                {offer.checkInDate}
                            </Typography>
                        </Grid>

                        <Grid sx={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">
                                Check-out Date:
                            </Typography>
                            <Typography fontWeight={600}>
                                {offer.checkOutDate}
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
                        {hotelBooking.hotel.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Chain Code: {hotelBooking.hotel.chainCode}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="body1" fontWeight={600}>
                        Room Type
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {offer.room?.type}
                    </Typography>

                    <Typography variant="body2" sx={{ whiteSpace: "pre-line", mt: 1 }}>
                        {offer.room?.description?.text}
                    </Typography>

                    <Box sx={{ mt: 2 }}>
                        <Chip
                            label={`Guests: ${offer.guests.adults} Adult(s)`}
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
                    {guest.title} {guest.firstName} {guest.lastName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Email: {guest.email}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Phone: {guest.phone}
                </Typography>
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
                            {offer.price.currency} {offer.price.base}
                        </Typography>
                    </Grid>

                    {offer.price.taxes?.map((tax, index) => (
                        <React.Fragment key={index}>
                            <Grid sx={{ xs: 6 }}>
                                <Typography variant="body2">Tax: {tax.code}</Typography>
                            </Grid>
                            <Grid sx={{ xs: 6 }} textAlign="right">
                                <Typography variant="body2">
                                    {tax.currency} {tax.amount}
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
                            {offer.price.currency} {offer.price.total}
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

                {offer.policies?.cancellations?.map((cancel, idx) => (
                    <Box key={idx} sx={{ mb: 1 }}>
                        <Typography variant="body2">
                            Cancellation Fee: {cancel.amount} {offer.price.currency}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Deadline: {cancel.deadline}
                        </Typography>
                    </Box>
                ))}

                <Typography variant="body2" sx={{ mt: 1 }}>
                    Payment Type: {offer.policies.paymentType}
                </Typography>
            </Card>

            {/* PAYMENT DETAILS */}
            <Card sx={{ mb: 3, borderRadius: 3, p: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                    Payment Details
                </Typography>
                <Divider sx={{ my: 2 }} />

                <Typography variant="body2">
                    Method: {hotelBooking.payment.method}
                </Typography>

                <Typography variant="body2" sx={{ mt: 1 }}>
                    Card: {hotelBooking.payment.paymentCard.paymentCardInfo.vendorCode}
                    {` **** **** ${hotelBooking.payment.paymentCard.paymentCardInfo.cardNumber.slice(-4)}`}
                </Typography>

                <Typography variant="body2">
                    Holder: {hotelBooking.payment.paymentCard.paymentCardInfo.holderName}
                </Typography>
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