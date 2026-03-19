import { Box, Card, CardContent, Chip, Divider, Grid, Stack, Typography } from "@mui/material";
import { useAppSelector } from "../../redux/store/hooks";
import { getAirlineLogo } from "../../utils/airlineLogos";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import FlightLandIcon from "@mui/icons-material/FlightLand";
import AirplaneTicketIcon from "@mui/icons-material/AirplaneTicket";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function BookingSummary() {
    const { flightBooking } = useAppSelector(state => state.booking);

    if (!flightBooking) {
        return (
            <Card variant="outlined" sx={{ borderRadius: 3, boxShadow: 3 }}>
                <CardContent>
                    <Typography color="text.secondary">No booking data available</Typography>
                </CardContent>
            </Card>
        );
    }

    const { orderId, travelers, flightOffer } = flightBooking;

    const formatDateTime = (dateStr: string) =>
        dateStr
            ? new Date(dateStr).toLocaleString("en-IN", {
                weekday: "short",
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
            })
            : "—";

    return (
        <Card variant="outlined" sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
                {/* Header */}
                <Stack direction="row" justifyContent="space-between" mb={1.5}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <AirplaneTicketIcon color="secondary" />
                        <Typography variant="h6" fontWeight={600}>
                            Booking Summary
                        </Typography>
                    </Stack>

                    <Chip
                        icon={<CheckCircleIcon />}
                        label="Confirmed"
                        color="success"
                        size="small"
                        sx={{ fontWeight: 600 }}
                    />
                </Stack>

                {/* Booking details */}
                <Stack spacing={0.5} mb={2}>
                    <Typography variant="body2">
                        <strong>Order ID:</strong> {orderId}
                    </Typography>
                    <Typography variant="body2">
                        <strong>Trip:</strong>{" "}
                        {flightOffer.trips.map((trip: any) => `${trip.from} → ${trip.to}`).join(' | ')}
                    </Typography>
                </Stack>

                <Divider sx={{ mb: 2 }} />

                {/* Flight details */}
                {flightOffer.trips.map((trip) => (
                    <Box key={trip.tripNo} mb={2}>
                        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                            Trip {trip.tripNo}
                        </Typography>

                        {trip.legs.map((leg, idx) => (
                            <Box
                                key={idx}
                                sx={{
                                    border: "1px solid #e0e0e0",
                                    borderRadius: 2,
                                    p: 1.5,
                                    mb: 1.5,
                                    backgroundColor: "#fafafa",
                                }}
                            >
                                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                                    <img
                                        src={getAirlineLogo(leg.carrierCode)}
                                        alt={leg.carrierName ?? leg.carrierCode}
                                        style={{ width: 28, height: 28 }}
                                    />
                                    <Typography variant="body2" fontWeight={600}>
                                        {leg.carrierName ?? leg.carrierCode} • {leg.flightNumber}
                                    </Typography>
                                </Stack>

                                <Grid container spacing={1}>
                                    <Grid sx={{ xs: 6 }}>
                                        <Stack direction="row" spacing={1}>
                                            <FlightTakeoffIcon fontSize="small" />
                                            <Box>
                                                <Typography variant="body2" fontWeight={500}>
                                                    {leg.departureAirport}
                                                </Typography>
                                                <Typography variant="caption">
                                                    {formatDateTime(leg.departureDateTime)}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Grid>

                                    <Grid sx={{ xs: 6 }}>
                                        <Stack direction="row" spacing={1}>
                                            <FlightLandIcon fontSize="small" />
                                            <Box>
                                                <Typography variant="body2" fontWeight={500}>
                                                    {leg.arrivalAirport}
                                                </Typography>
                                                <Typography variant="caption">
                                                    {formatDateTime(leg.arrivalDateTime)}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Grid>
                                </Grid>

                                <Typography variant="caption" color="text.secondary">
                                    Duration: {leg.duration}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                ))}

                <Divider sx={{ mb: 2 }} />

                {/* Traveler */}
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                    Traveler
                </Typography>

                {travelers.map((t, idx) => (
                    <Typography key={idx} variant="body2">
                        {t.firstName} {t.lastName}
                    </Typography>
                ))}

                <Divider sx={{ mb: 2 }} />

                {/* Fare */}
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                    Fare Summary
                </Typography>

                <Stack spacing={0.5}>
                    <Box display="flex" justifyContent="space-between">
                        <Typography>Base Fare</Typography>
                        <Typography>
                            {flightOffer.currencyCode} {flightOffer.basePrice}
                        </Typography>
                    </Box>

                    <Box display="flex" justifyContent="space-between">
                        <Typography>Total</Typography>
                        <Typography fontWeight={600} color="primary">
                            {flightOffer.currencyCode} {flightOffer.totalPrice}
                        </Typography>
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    )
}

export default BookingSummary