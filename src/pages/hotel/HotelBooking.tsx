import React from 'react';
import { Box } from '@mui/material';
import HotelBookingForm from '../../components/hotels/HotelBookingForm';
import type { HotelBookingRequest } from '../../types/hotelBookingTypes';

const HotelBooking: React.FC = () => {
    const handleBookingSubmit = (bookingData: HotelBookingRequest) => {
        console.log('Booking submitted:', bookingData);

        // Here you would typically make an API call to submit the booking
        // Example:
        // axios.post('/api/hotel-booking', bookingData)
        //   .then(response => {
        //     console.log('Booking successful:', response.data);
        //     // Navigate to confirmation page or show success message
        //   })
        //   .catch(error => {
        //     console.error('Booking failed:', error);
        //     // Show error message to user
        //   });
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                py: 4,
            }}
        >
            <HotelBookingForm
                hotelOfferId="4L8PRJPEN7"
                onSubmit={handleBookingSubmit}
            />
        </Box>
    );
};

export default HotelBooking;
