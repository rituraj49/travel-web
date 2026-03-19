import HotelBookingConfirmation from '../../components/hotels/HotelBookingConfirmation'
import { Box, Typography } from '@mui/material'
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useAppSelector } from '../../redux/store/hooks';

const bookingDataOffline = {
    "id": 152,
    "kcUserId": "fc619474-0ccd-47e6-ad2a-def7370d6f42",
    "supplierBookingId": "OTlXVkEyLzIwMjYtMDMtMTg=",
    "bookingStatus": "CONFIRMED",
    "hotelId": "HNPARNUJ",
    "hotelName": "HN TEST PROPERTY2 FOR E2E TESTING",
    "checkInDate": "2026-04-16",
    "checkOutDate": "2026-04-18",
    "roomCount": 1,
    "email": "test@gmail.com",
    "phone": "+1989878989",
    "totalPrice": null,
    "currency": "EUR",
    "supplier": "AMADEUS",
    "guests": [
        {
            "id": 52,
            "tid": 1,
            "title": "MR",
            "firstName": "TEST",
            "lastName": "USER",
            "childAge": null
        }
    ],
    "createdAt": "2026-03-18T18:33:13.505017",
    "updatedAt": "2026-03-18T18:33:13.505049"
}

function HotelBookingPage() {
    const { bookingData } = useAppSelector((state) => state.hotelBooking);
    const hotelBooking = bookingData || bookingDataOffline;
    return (
        <>
            {/* SUCCESS HEADER */}
            <Box
                sx={{
                    textAlign: "center",
                    mb: 4,
                }}
            >
                <CheckCircleIcon color="success" sx={{ fontSize: 60 }} />
                <Typography variant="h4" fontWeight={700} sx={{ mt: 2 }}>
                    Booking Confirmed!
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Your hotel reservation has been successfully booked.
                </Typography>
            </Box>
            <HotelBookingConfirmation
                booking={hotelBooking}
            />
        </>
    )
}

export default HotelBookingPage