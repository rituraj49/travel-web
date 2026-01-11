import React from 'react';
import { Box } from '@mui/material';
import HotelBookingForm from '../../components/hotels/HotelBookingForm';
import type { HotelBookingRequest } from '../../types/hotelBookingTypes';
import { useAppDispatch, useAppSelector } from '../../redux/store/hooks';
import { bookHotel } from '../../redux/slices/hotelBookingSlice';
import { useNavigate } from 'react-router-dom';
import { initiatePayment } from '../../redux/slices/bookingSlice';

const HotelBooking: React.FC = () => {
    const dispatch = useAppDispatch();
    const { selectedHotel } = useAppSelector((state) => state.hotelBooking);
    const navigate = useNavigate();

    const handleBookingSubmit = async (bookingData: HotelBookingRequest) => {
        console.log('Booking submitted:', bookingData);
        const paymentRequest = {
            amount: selectedHotel?.offers?.[0]?.price.total.toString(),
            firstName: bookingData.data.guests[0].firstName,
            email: bookingData.data.guests[0].email,
            phone: bookingData.data.guests[0].phone,
            bookingType: "HOTEL",
            bookingRequest: bookingData
        }

        console.log("payment req: ", paymentRequest)

        const response = await dispatch(initiatePayment(paymentRequest)).unwrap();
        console.log("response: ", response)
        navigate("/payment/redirect");
        // dispatch(bookHotel(bookingData)).unwrap()
        //     .then(response => {
        //         console.log('Booking successful:', response.data);
        //     })
        //     .catch(error => {
        //         console.error('Booking failed:', error);
        //     })
        //     .finally(() => {
        //         console.log('Booking process completed.');
        //         navigate('/hotels/confirmation');
        //     })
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
                hotelOfferId={selectedHotel?.offers?.[0].id}
                onSubmit={handleBookingSubmit}
            />
        </Box>
    );
};

export default HotelBooking;
