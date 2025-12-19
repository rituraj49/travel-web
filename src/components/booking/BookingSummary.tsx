import {
    Card,
    CardContent,
    Typography,
    Box,
    Stack,
    Divider,
    Chip,
    Grid,
    Button,
} from "@mui/material";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import FlightLandIcon from "@mui/icons-material/FlightLand";
import AirplaneTicketIcon from "@mui/icons-material/AirplaneTicket";
import PersonIcon from "@mui/icons-material/Person";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

interface BookingSummaryProps {
    bookingData: any[]
}
function BookingSummary ({
    bookingData
}: BookingSummaryProps) {
    if (!bookingData || bookingData.length === 0) return null;

    //   const booking = bookingData[0].ticketBookingDetails;
    //   const flight = booking.flightDetails;
    //   const traveler = flight.travelers[0];
    //   const fare = flight.ticketFare;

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
                {
                    bookingData.map((ticketData: any, index: number) => {
                        const booking = ticketData.ticketBookingDetails;
                        const flight = booking?.flightDetails;
                        const traveler = flight?.travelers[0];
                        const fare = flight?.ticketFare;
                        return (
                            <>
                            <Button onClick={()=>console.log(bookingData)}>bnook</Button>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    mb={1.5}
                                >
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <AirplaneTicketIcon color="primary" />
                                        <Typography variant="h6" fontWeight={600}>
                                            Booking Summary
                                        </Typography>
                                    </Stack>

                                    <Chip
                                        icon={
                                            booking.ticketStatus === "Successful" ? (
                                                <CheckCircleIcon />
                                            ) : (
                                                <CancelIcon />
                                            )
                                        }
                                        label={booking.ticketStatus}
                                        color={booking.ticketStatus === "Successful" ? "success" : "error"}
                                        size="small"
                                        sx={{ fontWeight: 600 }}
                                    />
                                </Stack>

                                {/* Booking details */}
                                <Stack spacing={0.5} mb={2}>
                                    <Typography variant="body2">
                                        <strong>PNR:</strong> {booking.pnr}
                                    </Typography>
                                    <Typography variant="body2">
                                        <strong>Booking ID:</strong> {booking.bookingId}
                                    </Typography>
                                    <Typography variant="body2">
                                        <strong>Trip:</strong> {flight.origin} → {flight.destination}
                                    </Typography>
                                </Stack>

                                <Divider sx={{ mb: 2 }} />

                                {/* Flight segments */}
                                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                                    Flight Details
                                </Typography>

                                {flight.flightLegs.map((leg: any, idx: number) => (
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
                                                src={`https://content.airhex.com/content/logos/airlines_${leg.carrierCode}_50_50_r.png`}
                                                alt={leg.carrierName}
                                                style={{ width: 28, height: 28 }}
                                            />
                                            <Typography variant="body2" fontWeight={600}>
                                                {leg.carrierName} • {leg.flightNumber}
                                            </Typography>
                                            <Chip
                                                size="small"
                                                label={leg.cabinClass}
                                                color="primary"
                                                variant="outlined"
                                            />
                                        </Stack>

                                        <Grid container spacing={1}>
                                            <Grid item xs={6}>
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                    <FlightTakeoffIcon fontSize="small" />
                                                    <Box>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {leg.departureCityName} ({leg.departureAirport})
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {formatDateTime(leg.departureDateTime)}
                                                        </Typography>
                                                    </Box>
                                                </Stack>
                                            </Grid>

                                            <Grid item xs={6}>
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                    <FlightLandIcon fontSize="small" />
                                                    <Box>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {leg.arrivalCityName} ({leg.arrivalAirport})
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {formatDateTime(leg.arrivalDateTime)}
                                                        </Typography>
                                                    </Box>
                                                </Stack>
                                            </Grid>
                                        </Grid>

                                        <Typography variant="caption" color="text.secondary">
                                            Duration: {Math.floor(leg.duration / 60)}h {leg.duration % 60}m •
                                            Baggage: {leg.baggage}
                                        </Typography>
                                    </Box>
                                ))}

                                <Divider sx={{ mb: 2 }} />

                                {/* Traveler details */}
                                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                                    Traveler
                                </Typography>

                                <Stack spacing={0.5} mb={2}>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <PersonIcon fontSize="small" />
                                        <Typography variant="body2" fontWeight={500}>
                                            {traveler.title} {traveler.firstName} {traveler.lastName}
                                        </Typography>
                                    </Stack>
                                    <Typography variant="caption" color="text.secondary">
                                        {traveler.travelerType} • {traveler.gender}
                                    </Typography>
                                    <Typography variant="body2">{traveler.email}</Typography>
                                    <Typography variant="body2">{traveler.phone}</Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Passport: {traveler.documentDetails?.number} (exp:{" "}
                                        {traveler.documentDetails?.expiryDate
                                            ? new Date(traveler.documentDetails.expiryDate).toLocaleDateString(
                                                "en-IN"
                                            )
                                            : "—"}
                                        )
                                    </Typography>
                                </Stack>

                                <Divider sx={{ mb: 2 }} />

                                {/* Fare summary */}
                                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                                    Fare Summary
                                </Typography>

                                <Stack spacing={0.3}>
                                    <Box display="flex" justifyContent="space-between">
                                        <Typography variant="body2">Base Fare:</Typography>
                                        <Typography variant="body2">
                                            ₹{Number(fare.totalBaseFareAmount).toLocaleString()}
                                        </Typography>
                                    </Box>
                                    <Box display="flex" justifyContent="space-between">
                                        <Typography variant="body2">Taxes:</Typography>
                                        <Typography variant="body2">
                                            ₹{Number(fare.totalTaxAmount).toLocaleString()}
                                        </Typography>
                                    </Box>
                                    <Divider />
                                    <Box
                                        display="flex"
                                        justifyContent="space-between"
                                        mt={0.5}
                                        alignItems="center"
                                    >
                                        <Typography variant="subtitle1" fontWeight={600}>
                                            Total:
                                        </Typography>
                                        <Typography
                                            variant="subtitle1"
                                            fontWeight={600}
                                            color="primary"
                                        >
                                            ₹{Number(fare.publishedFare).toLocaleString()}
                                        </Typography>
                                    </Box>
                                </Stack>

                                <Box mt={2}>
                                    <Chip
                                        label={
                                            flight.nonRefundable ? "Non-refundable" : "Refundable"
                                        }
                                        color={flight.nonRefundable ? "error" : "success"}
                                        size="small"
                                    />
                                </Box>
                            </>
                        )
                    })
                }
            </CardContent>
        </Card>
    )
}

export default BookingSummary