import { useAppSelector } from "../redux/store/hooks";
import BookingConfirmationPage from "../components/booking/BookingConfirmationPage";
import { Box, Button, Typography } from "@mui/material";
import BookingSummary from "../components/booking/BookingSummary";

function Confirmation() {
    const { flightBooking } = useAppSelector((state) => state.booking);

    // If no booking data, show a message
    if (!flightBooking) {
        return (
            <Box sx={{ maxWidth: 900, mx: "auto", p: 3, textAlign: "center" }}>
                <Typography variant="h6" color="error" gutterBottom>
                    No booking data found
                </Typography>
                <Button variant="contained" onClick={() => window.location.href = "/"}>
                    Back to Home
                </Button>
            </Box>
        );
    }

    return (
        // <BookingConfirmationPage bookingData={flightBooking} />
        <Box sx={{ maxWidth: 900, mx: "auto", p: 3 }}>
            <BookingSummary bookingData={flightBooking} />
        </Box>
    );
}

export default Confirmation;