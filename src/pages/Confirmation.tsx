import { useAppSelector } from "../redux/store/hooks";
import BookingConfirmationPage from "../components/booking/BookingConfirmationPage";
import { Box, Button, Typography } from "@mui/material";
import BookingSummary from "../components/booking/BookingSummary";

const demoData = [
    {
        "traceId": "some-trace-id",
        "ticketBookingDetails": {
            "pnr": "ABC123",
            "bookingId": "BOOKING123",
            "ticketStatus": "Successful",
            "flightDetails": {
                "LCC": false,
                "nonRefundable": true,
                "tripType": "ROUND_TRIP",
                "domestic": true,
                "validatingAirline": "AI",
                "origin": "DEL",
                "destination": "BOM",
                "lastTicketDate": "2025-12-30",
                "airlineTollFreeNo": "+1800-123-456",
                "ticketFare": {
                    "currency": "INR",
                    "totalBaseFareAmount": "10000",
                    "totalTaxAmount": "1500",
                    "taxBreakup": [
                        {
                            "key": "GST",
                            "value": "200"
                        },
                        {
                            "key": "Airport Tax",
                            "value": "1300"
                        }
                    ],
                    "yqTax": "300",
                    "pgCharge": "50",
                    "otherCharges": "100",
                    "chargesBreakup": [
                        {
                            "key": "Baggage Fee",
                            "value": "500"
                        }
                    ],
                    "publishedFare": "12000",
                    "serviceFee": "200",
                    "baggageCharges": "500",
                    "mealCharges": "200",
                    "seatCharges": "300",
                    "specialServiceCharges": "150"
                },
                "travelers": [
                    {
                        "travelerId": "TRAV001",
                        "title": "Mr.",
                        "firstName": "Rahul",
                        "lastName": "Sharma",
                        "dateOfBirth": "1992-02-09",
                        "email": "rahul@test.com",
                        "gender": "MALE",
                        "travelerType": "ADULT",
                        "lead": true,
                        "phoneCountryCode": "+91",
                        "phone": "9876543210",
                        "documentDetails": {
                            "number": "AB1234567",
                            "expiryDate": "2026-03-01",
                            "documentType": "PASSPORT",
                            "travelerId": "TRAV001"
                        },
                        "address": {
                            "line1": "123 Street Name",
                            "line2": "City",
                            "city": "New Delhi",
                            "state": "Delhi",
                            "country": "India",
                            "postalCode": "110001"
                        },
                        "farePerTraveler": {
                            "currency": "INR",
                            "totalBaseFareAmount": "10000",
                            "totalTaxAmount": "1500",
                            "taxBreakup": [
                                {
                                    "key": "GST",
                                    "value": "200"
                                },
                                {
                                    "key": "Airport Tax",
                                    "value": "1300"
                                }
                            ],
                            "yqTax": "300",
                            "pgCharge": "50",
                            "otherCharges": "100",
                            "chargesBreakup": [
                                {
                                    "key": "Baggage Fee",
                                    "value": "500"
                                }
                            ],
                            "publishedFare": "12000",
                            "serviceFee": "200",
                            "baggageCharges": "500",
                            "mealCharges": "200",
                            "seatCharges": "300",
                            "specialServiceCharges": "150"
                        },
                        "barcodeDetails": {
                            "format": "PDF417",
                            "content": "barcode-content",
                            "inBase64": "base64-encoded-barcode-content"
                        }
                    }
                ],
                "flightLegs": [
                    {
                        "legNo": 1,
                        "tripType": "ROUND_TRIP",
                        "tripNo": 1,
                        "seatsAvailable": 10,
                        "baggage": "20kg",
                        "cabinBaggage": "7kg",
                        "cabinClass": "ECONOMY",
                        "carrierCode": "AI",
                        "carrierName": "Air India",
                        "operatingCarrier": "AI",
                        "flightNumber": "AI202",
                        "aircraftCode": "B737",
                        "departureAirport": "DEL",
                        "departureAirportName": "Indira Gandhi International Airport",
                        "departureTerminal": "3",
                        "departureCityName": "New Delhi",
                        "departureCountryName": "India",
                        "departureDateTime": "2025-12-15T08:00:00",
                        "arrivalAirport": "BOM",
                        "arrivalAirportName": "Chhatrapati Shivaji Maharaj International Airport",
                        "arrivalTerminal": "2",
                        "arrivalCityName": "Mumbai",
                        "arrivalCountryName": "India",
                        "arrivalDateTime": "2025-12-15T10:30:00",
                        "duration": "2h 30m",
                        "layoverDuration": "1h",
                        "fareBasisCode": "Y123",
                        "flightStatus": "ON_TIME",
                        "airlinePnr": "PNR12345"
                    }
                ],
                "totalLayover": "1h",
                "totalDuration": "5h 30m",
                "webCheckInEligible": true
            }
        }
    }
]

function Confirmation() {
    const { flightBooking } = useAppSelector((state) => state.booking);

    // // If no booking data, show a message
    // if (!flightBooking) {
    //     return (
    //         <Box sx={{ maxWidth: 900, mx: "auto", p: 3, textAlign: "center" }}>
    //             <Typography variant="h6" color="error" gutterBottom>
    //                 No booking data found
    //             </Typography>
    //             <Button variant="contained" onClick={() => window.location.href = "/"}>
    //                 Back to Home
    //             </Button>
    //         </Box>
    //     );
    // }

    return (
        // <BookingConfirmationPage bookingData={flightBooking} />
        <Box sx={{ maxWidth: 900, mx: "auto", p: 3 }}>
            <BookingSummary bookingData={demoData} />
        </Box>
    );
}

export default Confirmation;