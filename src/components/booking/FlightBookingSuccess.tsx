import {
    Box,
    Card,
    CardHeader,
    CardContent,
    CardActions,
    Typography,
    Divider,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Chip,
    Button,
    Stack,
} from "@mui/material";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useAppSelector } from "../../redux/store/hooks";
import type { TravelerDetails } from "../../types/flightTypes";
import { formatDateTime } from "../../utils/dateFormatter";


const flightBookingData = {
    "orderId": "eJzTd9e3jLR0dvQEAAq8Aj4",
    "travelers": [
        {
            "id": "1",
            "dateOfBirth": "2000-10-31",
            "gender": "MALE",
            "firstName": "john",
            "lastName": "sowe",
            "email": "tes@test.com",
            "phones": [
                {
                    "deviceType": "MOBILE",
                    "countryCallingCode": "1",
                    "number": "9999999999"
                }
            ],
            "documents": [
                {
                    "number": "MVN9876",
                    "expiryDate": "2032-02-20",
                    "issuanceCountry": "IN",
                    "nationality": "IN",
                    "documentType": "PASSPORT",
                    "holder": true
                }
            ]
        }
    ],
    "flightOffer": {
        "oneWay": false,
        "seatsAvailable": 0,
        "currencyCode": "INR",
        "basePrice": "7550.00",
        "totalPrice": "31103.00",
        "fees": [
            {
                "amount": "0.00",
                "type": "TICKETING"
            },
            {
                "amount": "0.00",
                "type": "SUPPLIER"
            },
            {
                "amount": "0.00",
                "type": "FORM_OF_PAYMENT"
            }
        ],
        "totalTravelers": 1,
        "trips": [
            {
                "tripNo": 1,
                "tripType": "ONEWAY",
                "from": "JFK",
                "to": "DEL",
                "stops": 1,
                "totalFlightDuration": "18h 20m",
                "totalLayoverDuration": "2h 10m",
                "legs": [
                    {
                        "legNo": "5",
                        "flightNumber": "2",
                        "carrierCode": "EY",
                        "carrierName": null,
                        "operatingCarrierCode": null,
                        "operatingCarrierName": null,
                        "aircraftCode": "388",
                        "aircraft": null,
                        "departureAirport": "JFK",
                        "departureTerminal": "4",
                        "departureDateTime": "2025-11-12T14:25:00",
                        "arrivalAirport": "AUH",
                        "arrivalTerminal": "A",
                        "arrivalDateTime": "2025-11-13T12:10:00",
                        "duration": "12h 45m",
                        "layoverAfter": "2h 10m"
                    },
                    {
                        "legNo": "6",
                        "flightNumber": "216",
                        "carrierCode": "EY",
                        "carrierName": null,
                        "operatingCarrierCode": null,
                        "operatingCarrierName": null,
                        "aircraftCode": "351",
                        "aircraft": null,
                        "departureAirport": "AUH",
                        "departureTerminal": "A",
                        "departureDateTime": "2025-11-13T14:20:00",
                        "arrivalAirport": "DEL",
                        "arrivalTerminal": "3",
                        "arrivalDateTime": "2025-11-13T19:15:00",
                        "duration": "3h 25m",
                        "layoverAfter": null
                    }
                ]
            }
        ],
        "pricingAdditionalInfo": null
    }
}

function FlightBookingSuccess() {
    const { flightBooking } = useAppSelector((state) => state.booking);
    const flightData = flightBooking || flightBookingData;
    return (
        <Card
            sx={{
                maxWidth: 900,
                margin: "2rem auto",
                bgcolor: "background.paper",
                borderRadius: 3,
                boxShadow: 4,
            }}
        >
            <CardHeader
                title="Flight Booking Confirmation"
                subheader={`Order ID: ${flightData.orderId}`}
            />
            <Divider />

            <CardContent>
                {/* Price Section */}
                <Box textAlign="center" mb={3}>
                    <Typography variant="h5" fontWeight="bold">
                        Total Price: {flightData.flightOffer.totalPrice}{" "}
                        {flightData.flightOffer.currencyCode}
                    </Typography>
                    <Typography color="text.secondary">
                        Base Price: {flightData.flightOffer.basePrice}
                    </Typography>
                </Box>

                <Divider sx={{ mb: 2 }} />

                {/* Traveler Details */}
                <Typography variant="h6" gutterBottom>
                    Traveler Details
                </Typography>

                {flightData.travelers.map((traveler: any) => (
                    <Card
                        key={traveler.id}
                        sx={{
                            mb: 2,
                            p: 2,
                            bgcolor: "background.paper",
                            borderRadius: 2,
                        }}
                    >
                        <Typography variant="subtitle1" fontWeight="bold">
                            {traveler.firstName} {traveler.lastName} ({traveler.gender})
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            DOB: {traveler.dateOfBirth}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Phone: +{traveler.phones?.[0]?.countryCallingCode}{" "}
                            {traveler.phones?.[0]?.number}
                        </Typography>
                        {traveler.documents?.length > 0 && (
                            <Typography variant="body2" color="text.secondary">
                                Passport: {traveler.documents[0].number}
                            </Typography>
                        )}
                    </Card>
                ))}

                <Divider sx={{ mb: 2 }} />

                {/* Flight Details */}
                <Typography variant="h6" gutterBottom>
                    Flight Details
                </Typography>

                {flightData.flightOffer.trips.map((trip: any) => (
                    <Accordion key={trip.tripNo} sx={{ mb: 1, borderRadius: 2 }}>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                            <Typography component="div" sx={{ flexGrow: 1 }}>
                                {trip.from} → {trip.to} | Stops: {trip.stops} | Duration:{" "}
                                {trip.totalFlightDuration}
                            </Typography>
                            <Chip
                                label={trip.tripType}
                                color="primary"
                                size="small"
                                variant="outlined"
                            />
                        </AccordionSummary>
                        <AccordionDetails>
                            <List>
                                {trip.legs.map((leg: any) => (
                                    <ListItem
                                        key={leg.legNo}
                                        alignItems="flex-start"
                                        sx={{ mb: 1 }}
                                    >
                                        <ListItemIcon>
                                            <FlightTakeoffIcon color="primary" />
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={
                                                <Typography component="div" fontWeight="bold">
                                                    {leg.departureAirport} → {leg.arrivalAirport}
                                                </Typography>
                                            }
                                            secondary={
                                                <>
                                                    <Typography component="div" variant="body2">
                                                        {formatDateTime(leg.departureDateTime)} →{" "}
                                                        {formatDateTime(leg.arrivalDateTime)}
                                                    </Typography>
                                                    <Typography component="div" variant="body2">
                                                        Duration: {leg.duration}
                                                    </Typography>
                                                    <Stack direction="row" spacing={1} mt={1}>
                                                        <Chip
                                                            label={`${leg.carrierCode} ${leg.flightNumber}`}
                                                            color="primary"
                                                            size="small"
                                                        />
                                                        {leg.layoverAfter && (
                                                            <Chip
                                                                label={`Layover: ${leg.layoverAfter}`}
                                                                size="small"
                                                                color="secondary"
                                                                variant="outlined"
                                                            />
                                                        )}
                                                    </Stack>
                                                </>
                                            }
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </AccordionDetails>
                    </Accordion>
                ))}
            </CardContent>

            <Divider />

            <CardActions sx={{ justifyContent: "flex-end", p: 2 }}>
                <Button variant="contained" color="primary">
                    Download Ticket
                </Button>
                <Button variant="outlined" color="secondary" sx={{ ml: 1 }}>
                    Email Itinerary
                </Button>
            </CardActions>
        </Card>
    );
}

export default FlightBookingSuccess;