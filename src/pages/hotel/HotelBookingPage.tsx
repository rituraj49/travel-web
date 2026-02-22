import HotelBookingConfirmation from '../../components/hotels/HotelBookingConfirmation'
import { Box, Typography } from '@mui/material'
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useAppSelector } from '../../redux/store/hooks';

const bookingDataOffline = {
    "type": "hotel-order",
    "id": "V0g2VFJaLzIwMjQtMDYtMDc=",
    "hotelBookings": [
        {
            "type": "hotel-booking",
            "id": "MS84OTkyMjcxMC85MDIyNDU0OQ==",
            "bookingStatus": "CONFIRMED",
            "hotelProviderInformation": [
                {
                    "hotelProviderCode": "AR",
                    "confirmationNumber": "89922710"
                }
            ],
            "roomAssociations": [
                {
                    "hotelOfferId": "******",
                    "guestReferences": [
                        {
                            "guestReference": "1"
                        }
                    ]
                }
            ],
            "hotelOffer": {
                "id": "******",
                "type": "hotel-offer",
                "category": "TYPE_CONDITIONAL",
                "checkInDate": "2025-12-28",
                "checkOutDate": "2025-12-30",
                "guests": {
                    "adults": 1
                },
                "policies": {
                    "cancellations": [
                        {
                            "amount": "215.05",
                            "deadline": "2025-12-26T23:59:00+02:00"
                        }
                    ],
                    "paymentType": "GUARANTEE"
                },
                "price": {
                    "base": "195.50",
                    "currency": "EUR",
                    "sellingTotal": "215.05",
                    "taxes": [
                        {
                            "amount": "19.55",
                            "code": "VALUE_ADDED_TAX",
                            "currency": "EUR",
                            "included": false,
                            "pricingFrequency": "PER_STAY",
                            "pricingMode": "PER_PRODUCT"
                        }
                    ],
                    "total": "215.05",
                    "variations": {
                        "changes": [
                            {
                                "endDate": "2025-12-28",
                                "startDate": "2025-12-30",
                                "base": "195.50",
                                "currency": "EUR"
                            }
                        ]
                    }
                },
                "rateCode": "S9R",
                "room": {
                    "description": {
                        "lang": "EN",
                        "text": "Marriott Senior Discount, includes"
                    },
                    "type": "XMI"
                },
                "roomQuantity": 1
            },
            "hotel": {
                "hotelId": "ARMADAIT",
                "chainCode": "AR",
                "name": "AC BY MARRIOTT HOTEL AITANA",
                "self": "https://test.travel.api.amadeus.com/v1/reference-data/locations/by-hotel/ARMADAIT"
            },
            "payment": {
                "method": "CREDIT_CARD",
                "paymentCard": {
                    "paymentCardInfo": {
                        "vendorCode": "VI",
                        "cardNumber": "4111111111111111",
                        "expiryDate": "0826",
                        "holderName": "BOB SMITH"
                    }
                }
            },
            "travelAgentId": "00000000"
        }
    ],
    "guests": [
        {
            "tid": 1,
            "id": 1,
            "title": "MR",
            "firstName": "BOB",
            "lastName": "SMITH",
            "phone": "+33679278416",
            "email": "bob.smith@email.com"
        }
    ],
    "associatedRecords": [
        {
            "reference": "WH6TRZ",
            "originSystemCode": "GDS"
        }
    ],
    "self": "http://test.api.amadeus.com/v2/booking/hotel-orders/V0g2VFJaLzIwMjQtMDYtMDc="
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