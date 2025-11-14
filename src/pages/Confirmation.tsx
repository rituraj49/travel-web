import type { ReactNode } from "react";
import { Alert, Box, Button, Typography } from "@mui/material";
import BookingConfirmationPage from "../components/booking/BookingConfirmationPage.tsx";
import { useAppSelector } from "../redux/store/hooks";

interface ConfirmationProps {
    variant?: "page" | "embedded";
    onBack?: () => void;
    showActionBar?: boolean;
    actionSlot?: ReactNode;
}

function Confirmation({
    variant = "page",
    onBack,
    showActionBar = true,
    actionSlot,
}: ConfirmationProps) {
    const { flightBooking } = useAppSelector((state) => state.booking);

    if (!flightBooking) {
        if (variant === "embedded") {
            return (
                <Alert severity="info" sx={{ borderRadius: 2 }}>
                    No booking data found. Complete the earlier steps to review confirmation details.
                </Alert>
            );
        }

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
        <BookingConfirmationPage
            bookingData={flightBooking}
            onBack={onBack}
            showActionBar={showActionBar}
            variant={variant}
            actionSlot={actionSlot}
        />
    );
}

export default Confirmation;