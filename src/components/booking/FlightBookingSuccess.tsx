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
    Avatar,
} from "@mui/material";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PersonIcon from "@mui/icons-material/Person";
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
                maxWidth: 960,
                margin: "2rem auto",
                bgcolor: "background.paper",
                borderRadius: "16px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.06)",
                overflow: "hidden",
            }}
        >
            <CardHeader
                title={
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <CheckCircleIcon sx={{ color: "#4caf50", fontSize: 28 }} />
                        <Typography variant="h5" sx={{ fontWeight: 800, color: "#0f172a" }}>
                            Flight Booking Confirmation
                        </Typography>
                    </Box>
                }
                subheader={
                    <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5, fontWeight: 500, ml: 5 }}>
                        Order ID: {flightData.orderId}
                    </Typography>
                }
                sx={{ p: 4, pb: 2 }}
            />

            <Divider sx={{ mx: 4, borderColor: "#e2e8f0" }} />

            <CardContent sx={{ p: 4 }}>
                {/* Price Section */}
                <Box
                    sx={{
                        textAlign: "center",
                        mb: 4,
                        p: 3,
                        bgcolor: "rgba(239, 119, 34, 0.04)",
                        borderRadius: "12px",
                        border: "1px solid rgba(239, 119, 34, 0.1)",
                    }}
                >
                    <Typography variant="caption" sx={{ color: "#64748b", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
                        Total Amount Paid
                    </Typography>
                    <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mt: 1, mb: 0.5 }}>
                        {flightData.flightOffer.totalPrice}{" "}
                        <Typography component="span" variant="h5" sx={{ color: "#64748b", fontWeight: 600 }}>
                            {flightData.flightOffer.currencyCode}
                        </Typography>
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#64748b", fontWeight: 500 }}>
                        Base Price: {flightData.flightOffer.basePrice} {flightData.flightOffer.currencyCode}
                    </Typography>
                </Box>

                {/* Traveler Details */}
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 2 }}>
                    Traveler Details
                </Typography>

                <Stack spacing={2} sx={{ mb: 4 }}>
                    {flightData.travelers.map((traveler: any) => (
                        <Card
                            key={traveler.id}
                            elevation={0}
                            sx={{
                                p: 2.5,
                                bgcolor: "#ffffff",
                                borderRadius: "12px",
                                border: "1px solid #e2e8f0",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                                transition: "all 0.2s ease",
                                "&:hover": {
                                    transform: "translateY(-2px)",
                                    boxShadow: "0 8px 16px rgba(0,0,0,0.06)",
                                    borderColor: "#cbd5e1"
                                }
                            }}
                        >
                            <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                                <Avatar sx={{ bgcolor: "#f1f5f9", color: "#64748b", width: 40, height: 40 }}>
                                    <PersonIcon />
                                </Avatar>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#1e293b" }}>
                                        {traveler.firstName} {traveler.lastName} <Typography component="span" variant="body2" sx={{ color: "#64748b", fontWeight: 500 }}>({traveler.gender})</Typography>
                                    </Typography>

                                    <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 0.5, sm: 3 }} sx={{ mt: 1 }}>
                                        <Typography variant="body2" sx={{ color: "#475569" }}>
                                            <span style={{ color: "#94a3b8" }}>DOB:</span> {traveler.dateOfBirth}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: "#475569" }}>
                                            <span style={{ color: "#94a3b8" }}>Phone:</span> +{traveler.phones?.[0]?.countryCallingCode} {traveler.phones?.[0]?.number}
                                        </Typography>
                                        {traveler.documents?.length > 0 && (
                                            <Typography variant="body2" sx={{ color: "#475569" }}>
                                                <span style={{ color: "#94a3b8" }}>Passport:</span> {traveler.documents[0].number}
                                            </Typography>
                                        )}
                                    </Stack>
                                </Box>
                            </Box>
                        </Card>
                    ))}
                </Stack>

                {/* Flight Details */}
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 2 }}>
                    Flight Details
                </Typography>

                <Stack spacing={2}>
                    {flightData.flightOffer.trips.map((trip: any) => (
                        <Accordion
                            key={trip.tripNo}
                            elevation={0}
                            sx={{
                                borderRadius: "12px",
                                border: "1px solid #e2e8f0",
                                "&:before": { display: "none" },
                                overflow: "hidden",
                            }}
                        >
                            <AccordionSummary
                                expandIcon={<ExpandMoreIcon />}
                                sx={{
                                    bgcolor: "#f8fafc",
                                    p: { xs: 2, sm: 3 },
                                    "&.Mui-expanded": { minHeight: 48, borderBottom: "1px solid #e2e8f0" },
                                    "& .MuiAccordionSummary-content": { m: 0, alignItems: "center" }
                                }}
                            >
                                <Box sx={{ flexGrow: 1, display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "flex-start", sm: "center" }, gap: { xs: 1, sm: 3 } }}>
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                        <Chip
                                            label={trip.tripType}
                                            size="small"
                                            sx={{
                                                bgcolor: "rgba(239, 119, 34, 0.1)",
                                                color: "#EF7722",
                                                fontWeight: 700,
                                                borderRadius: "6px",
                                                px: 0.5
                                            }}
                                        />
                                        <Typography sx={{ fontWeight: 700, color: "#0f172a", fontSize: "1.05rem" }}>
                                            {trip.from} → {trip.to}
                                        </Typography>
                                    </Box>

                                    <Box sx={{ display: "flex", gap: 2, color: "#64748b" }}>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            Stops: <span style={{ color: "#0f172a" }}>{trip.stops}</span>
                                        </Typography>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            Duration: <span style={{ color: "#0f172a" }}>{trip.totalFlightDuration}</span>
                                        </Typography>
                                    </Box>
                                </Box>
                            </AccordionSummary>

                            <AccordionDetails sx={{ p: 0 }}>
                                <List disablePadding>
                                    {trip.legs.map((leg: any, index: number) => (
                                        <Box key={leg.legNo}>
                                            <ListItem alignItems="flex-start" sx={{ p: 3 }}>
                                                <ListItemIcon sx={{ minWidth: 40, mt: 1 }}>
                                                    <FlightTakeoffIcon sx={{ color: "#94a3b8" }} />
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#1e293b", mb: 0.5 }}>
                                                            {leg.departureAirport} → {leg.arrivalAirport}
                                                        </Typography>
                                                    }
                                                    secondary={
                                                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                                                            <Typography component="div" variant="body2" sx={{ color: "#475569", fontWeight: 500 }}>
                                                                {formatDateTime(leg.departureDateTime)} — {formatDateTime(leg.arrivalDateTime)}
                                                            </Typography>
                                                            <Typography component="div" variant="body2" sx={{ color: "#64748b" }}>
                                                                Duration: {leg.duration}
                                                            </Typography>
                                                            <Stack direction="row" spacing={1} mt={0.5}>
                                                                <Chip
                                                                    label={`${leg.carrierCode} ${leg.flightNumber}`}
                                                                    size="small"
                                                                    sx={{ bgcolor: "#f1f5f9", color: "#475569", fontWeight: 600, borderRadius: "6px" }}
                                                                />
                                                                {leg.layoverAfter && (
                                                                    <Chip
                                                                        label={`Layover: ${leg.layoverAfter}`}
                                                                        size="small"
                                                                        sx={{ bgcolor: "#fff3ec", color: "#EF7722", fontWeight: 600, borderRadius: "6px", border: "1px dashed rgba(239, 119, 34, 0.4)" }}
                                                                    />
                                                                )}
                                                            </Stack>
                                                        </Box>
                                                    }
                                                />
                                            </ListItem>
                                            {index < trip.legs.length - 1 && <Divider sx={{ mx: 3, borderStyle: "dashed", borderColor: "#e2e8f0" }} />}
                                        </Box>
                                    ))}
                                </List>
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </Stack>
            </CardContent>

            <Box sx={{ bgcolor: "#f8fafc", px: 4, py: 3, borderTop: "1px solid #e2e8f0" }}>
                <CardActions sx={{ justifyContent: "flex-end", p: 0, gap: 2 }}>
                    <Button
                        variant="outlined"
                        sx={{
                            borderRadius: "10px",
                            px: 3,
                            py: 1.25,
                            fontWeight: 600,
                            borderColor: "#cbd5e1",
                            color: "#475569",
                            textTransform: "none",
                            transition: "all 0.2s ease",
                            "&:hover": {
                                bgcolor: "#f1f5f9",
                                borderColor: "#94a3b8",
                                transform: "translateY(-1px)"
                            }
                        }}
                    >
                        Email Itinerary
                    </Button>
                    <Button
                        variant="contained"
                        sx={{
                            borderRadius: "10px",
                            px: 4,
                            py: 1.25,
                            fontWeight: 700,
                            bgcolor: "#EF7722",
                            textTransform: "none",
                            boxShadow: "0 4px 14px rgba(239, 119, 34, 0.25)",
                            transition: "all 0.2s ease",
                            "&:hover": {
                                bgcolor: "#D65A0A",
                                boxShadow: "0 6px 20px rgba(239, 119, 34, 0.35)",
                                transform: "translateY(-1px)"
                            }
                        }}
                    >
                        Download Ticket
                    </Button>
                </CardActions>
            </Box>
        </Card>
    );
}

export default FlightBookingSuccess;