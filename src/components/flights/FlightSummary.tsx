import { legsPerTrip } from '../../utils/bookingUtils';
import Grid from '@mui/material/Grid';
import { Box, Card, CardContent, Chip, Divider, Stack, Typography } from '@mui/material';
import { formatDateWithWeekday } from '../../utils/dateFormatter';
import { useAppSelector } from '../../redux/store/hooks';
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import FlightLandIcon from "@mui/icons-material/FlightLand";
import AirplaneTicketIcon from "@mui/icons-material/AirplaneTicket";
import { getAirlineLogo } from '../../utils/airlineLogos';

function FareSummary({ flightDetails }: any) {
    return (
        <>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Fare Summary
            </Typography>

            <Stack spacing={0.5}>
                <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2">Base Fare:</Typography>
                    <Typography variant="body2">
                        {/* ₹{Number(selectedFlight.totalBaseFareAmount).toLocaleString()} */}
                        {flightDetails.currency} {flightDetails && flightDetails.totalBaseFareAmount}
                    </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2">Taxes:</Typography>
                    <Typography variant="body2">
                        {/* ₹{Number(flightDetails.totalTaxAmount).toLocaleString()} */}
                        {flightDetails.currency} {flightDetails.totalTaxAmount}
                    </Typography>
                </Box>
                <Divider />
                <Box display="flex" justifyContent="space-between" mt={0.5}>
                    <Typography variant="subtitle1" fontWeight={600}>
                        Total:
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={600} color="primary">
                        {/* ₹{Number(flightDetails.publishedFare).toLocaleString()} */}
                        {flightDetails.currency} {flightDetails.publishedFare}
                    </Typography>
                </Box>
            </Stack>

            <Box mt={2}>
                <Chip
                    label={flightDetails.refundable ? "Refundable" : "Non-refundable"}
                    color={flightDetails.refundable ? "success" : "error"}
                    size="small"
                />
            </Box>
        </>
    )
}
function FlightSummary() {
    const { selectedFlight } = useAppSelector((state) => state.booking);
    const groupedTrips = legsPerTrip(selectedFlight.outbound);

    let groupedTripsInbound = null;
    if (selectedFlight.return) {
        groupedTripsInbound = legsPerTrip(selectedFlight.return);
    }
    // const tripsMapInbound = selectedFlight.return ? legsPerTrip(selectedFlight.return) : {};

    const formatDateTime = (dateStr: string) =>
        new Date(dateStr).toLocaleString("en-IN", {
            weekday: "short",
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
        });
    return (
        <Card variant="outlined" sx={{ borderRadius: 3, boxShadow: 2, bgcolor: "#FFF" }}>
            <CardContent>
                <Typography variant="h6" gutterBottom color='secondary.main'>
                    <AirplaneTicketIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                    Flight Summary
                </Typography>

                {/* Flight segments by trip */}
                {Object.keys(groupedTrips).map((tripNo, idx: number) => (
                    <Box key={tripNo} sx={{ mb: 2 }}>
                        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
                            {
                                (selectedFlight.outbound.tripType === "RETURN" || idx === 0) ?
                                    "Outbound Flight" :
                                    selectedFlight.outbound.tripType === "MULTICITY" ?
                                        `Trip ${tripNo}` :
                                        ""
                            }
                        </Typography>
                        {groupedTrips[tripNo].map((leg: any, index: number) => (
                            <Box
                                key={index}
                                sx={{
                                    border: "1px solid #e0e0e0",
                                    borderRadius: 2,
                                    p: 2,
                                    mb: 1.5,
                                    backgroundColor: "#fafafa",
                                }}
                            >
                                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                                    <img
                                        src={getAirlineLogo(leg.carrierCode)}
                                        alt={leg.carrierName}
                                        style={{ width: 30, height: 30 }}
                                    />
                                    <Typography variant="subtitle2">
                                        {leg.carrierName} • {leg.flightNumber}
                                    </Typography>
                                    <Chip
                                        size="small"
                                        label={leg.cabinClass.replace("_", " ")}
                                        color="secondary"
                                        variant="outlined"
                                    />
                                </Stack>

                                <Grid container spacing={1}>
                                    {/* <Grid item xs={6}> */}
                                    <Grid size={{ xs: 6 }}>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <FlightTakeoffIcon fontSize="small" />
                                            <Box>
                                                <Typography variant="body2" fontWeight={600}>
                                                    {leg.departureCityName} ({leg.departureAirport})
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {formatDateWithWeekday(leg.departureDateTime)}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Grid>

                                    {/* <Grid item xs={6}> */}
                                    <Grid size={{ xs: 6 }}>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <FlightLandIcon fontSize="small" />
                                            <Box>
                                                <Typography variant="body2" fontWeight={600}>
                                                    {leg.arrivalCityName} ({leg.arrivalAirport})
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {formatDateWithWeekday(leg.arrivalDateTime)}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Grid>
                                </Grid>

                                <Typography variant="caption" color="text.secondary" mt={1}>
                                    Duration: {leg.duration} • Baggage: {leg.baggage}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                ))}

                <Divider sx={{ my: 2 }} />

                <FareSummary flightDetails={selectedFlight.outbound} />

                {groupedTripsInbound !== null && Object.keys(groupedTripsInbound).length > 0 &&
                    Object.keys(groupedTripsInbound).map((tripNo) => (
                        <Box key={tripNo} sx={{ mb: 2 }}>
                            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
                                Return Flight
                            </Typography>

                            {groupedTripsInbound[tripNo].map((leg: any, index: number) => (
                                <Box
                                    key={index}
                                    sx={{
                                        border: "1px solid #e0e0e0",
                                        borderRadius: 2,
                                        p: 2,
                                        mb: 1.5,
                                        backgroundColor: "#fafafa",
                                    }}
                                >
                                    <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                                        <img
                                            src={getAirlineLogo(leg.carrierCode)}
                                            alt={leg.carrierName}
                                            style={{ width: 30, height: 30 }}
                                        />
                                        <Typography variant="subtitle2">
                                            {leg.carrierName} • {leg.flightNumber}
                                        </Typography>
                                        <Chip
                                            size="small"
                                            label={leg.cabinClass.replace("_", " ")}
                                            color="secondary"
                                            variant="outlined"
                                        />
                                    </Stack>

                                    <Grid container spacing={1}>
                                        {/* <Grid item xs={6}> */}
                                        <Grid size={{ xs: 6 }}>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <FlightTakeoffIcon fontSize="small" />
                                                <Box>
                                                    <Typography variant="body2" fontWeight={600}>
                                                        {leg.departureCityName} ({leg.departureAirport})
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {formatDateWithWeekday(leg.departureDateTime)}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                        </Grid>

                                        {/* <Grid item xs={6}> */}
                                        <Grid size={{ xs: 6 }}>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <FlightLandIcon fontSize="small" />
                                                <Box>
                                                    <Typography variant="body2" fontWeight={600}>
                                                        {leg.arrivalCityName} ({leg.arrivalAirport})
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {formatDateWithWeekday(leg.arrivalDateTime)}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                        </Grid>
                                    </Grid>

                                    <Typography variant="caption" color="text.secondary" mt={1}>
                                        Duration: {leg.duration} • Baggage: {leg.baggage}
                                    </Typography>
                                </Box>
                            ))}
                            <FareSummary flightDetails={selectedFlight.return} />
                        </Box>
                    ))}
            </CardContent>
        </Card>
    )
}

export default FlightSummary