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
                maxWidth: 820,
                margin: "1.5rem auto",
                bgcolor: "background.paper",
                borderRadius: "14px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                overflow: "hidden",
                border: "1px solid #f1f5f9"
            }}
        >
            <CardHeader
                title={
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                        <CheckCircleIcon sx={{ color: "#4caf50", fontSize: 22 }} />
                        <Typography sx={{ fontWeight: 800, color: "#0f172a", fontSize: "1.1rem" }}>
                            Flight Booking Confirmation
                        </Typography>
                    </Box>
                }
                subheader={
                    <Typography sx={{ color: "#64748b", mt: 0.25, fontWeight: 600, ml: 4, fontSize: "0.75rem" }}>
                        Order ID: {flightData.orderId}
                    </Typography>
                }
                sx={{ p: 2.5, pb: 1.5 }}
            />

            <Divider sx={{ mx: 2.5, borderColor: "#f1f5f9" }} />

            <CardContent sx={{ p: 2.5 }}>
                {/* Price Section */}
                <Box
                    sx={{
                        textAlign: "center",
                        mb: 2.5,
                        p: 2,
                        bgcolor: "rgba(239, 119, 34, 0.03)",
                        borderRadius: "10px",
                        border: "1px solid rgba(239, 119, 34, 0.08)",
                    }}
                >
                    <Typography sx={{ color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, fontSize: "0.65rem" }}>
                        Total Amount Paid
                    </Typography>
                    <Typography sx={{ fontWeight: 900, color: "#0f172a", mt: 0.5, mb: 0.25, fontSize: "1.85rem", lineHeight: 1 }}>
                        {flightData.flightOffer.totalPrice}{" "}
                        <Typography component="span" sx={{ color: "#64748b", fontWeight: 700, fontSize: "1rem" }}>
                            {flightData.flightOffer.currencyCode}
                        </Typography>
                    </Typography>
                    <Typography sx={{ color: "#64748b", fontWeight: 600, fontSize: "0.75rem" }}>
                        Base Price: {flightData.flightOffer.basePrice} {flightData.flightOffer.currencyCode}
                    </Typography>
                </Box>

                {/* Traveler Details */}
                <Typography sx={{ fontWeight: 800, color: "#0f172a", mb: 1, fontSize: "0.9rem" }}>
                    Traveler Details
                </Typography>

                <Stack spacing={1.25} sx={{ mb: 2.5 }}>
                    {flightData.travelers.map((traveler: any) => (
                        <Card
                            key={traveler.id}
                            elevation={0}
                            sx={{
                                p: 1.5,
                                bgcolor: "#ffffff",
                                borderRadius: "10px",
                                border: "1px solid #f1f5f9",
                                boxShadow: "0 1px 4px rgba(0,0,0,0.01)",
                                transition: "all 0.2s ease",
                                "&:hover": {
                                    transform: "translateY(-1px)",
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
                                    borderColor: "#e2e8f0"
                                }
                            }}
                        >
                            <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                                <Avatar sx={{ bgcolor: "#f8fafc", color: "#64748b", width: 32, height: 32 }}>
                                    <PersonIcon sx={{ fontSize: 18 }} />
                                </Avatar>
                                <Box sx={{ flex: 1 }}>
                                    <Typography sx={{ fontWeight: 700, color: "#1e293b", fontSize: "0.85rem", lineHeight: 1.2 }}>
                                        {traveler.firstName} {traveler.lastName} <Typography component="span" sx={{ color: "#64748b", fontWeight: 600, fontSize: "0.75rem" }}>({traveler.gender})</Typography>
                                    </Typography>

                                    <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 0.5, sm: 2 }} sx={{ mt: 0.25 }}>
                                        <Typography sx={{ color: "#475569", fontSize: "0.75rem" }}>
                                            <span style={{ color: "#94a3b8" }}>DOB:</span> {traveler.dateOfBirth}
                                        </Typography>
                                        <Typography sx={{ color: "#475569", fontSize: "0.75rem" }}>
                                            <span style={{ color: "#94a3b8" }}>Phone:</span> +{traveler.phones?.[0]?.countryCallingCode} {traveler.phones?.[0]?.number}
                                        </Typography>
                                        {traveler.documents?.length > 0 && (
                                            <Typography sx={{ color: "#475569", fontSize: "0.75rem" }}>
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
                <Typography sx={{ fontWeight: 800, color: "#0f172a", mb: 1, fontSize: "0.9rem" }}>
                    Flight Details
                </Typography>

                <Stack spacing={1.25}>
                    {flightData.flightOffer.trips.map((trip: any) => (
                        <Accordion
                            key={trip.tripNo}
                            elevation={0}
                            sx={{
                                borderRadius: "10px",
                                border: "1px solid #f1f5f9",
                                "&:before": { display: "none" },
                                overflow: "hidden",
                            }}
                        >
                            <AccordionSummary
                                expandIcon={<ExpandMoreIcon sx={{ fontSize: 18 }} />}
                                sx={{
                                    bgcolor: "#f8fafc",
                                    p: { xs: 1.25, sm: 1.75 },
                                    minHeight: 40,
                                    "&.Mui-expanded": { minHeight: 40, borderBottom: "1px solid #f1f5f9" },
                                    "& .MuiAccordionSummary-content": { m: 0, alignItems: "center" }
                                }}
                            >
                                <Box sx={{ flexGrow: 1, display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "flex-start", sm: "center" }, gap: { xs: 1, sm: 2 } }}>
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                        <Chip
                                            label={trip.tripType}
                                            size="small"
                                            sx={{
                                                bgcolor: "rgba(239, 119, 34, 0.08)",
                                                color: "#EF7722",
                                                fontWeight: 800,
                                                borderRadius: "4px",
                                                fontSize: "0.65rem",
                                                height: 20
                                            }}
                                        />
                                        <Typography sx={{ fontWeight: 800, color: "#0f172a", fontSize: "0.9rem" }}>
                                            {trip.from} → {trip.to}
                                        </Typography>
                                    </Box>

                                    <Box sx={{ display: "flex", gap: 1.5, color: "#64748b" }}>
                                        <Typography sx={{ fontWeight: 600, fontSize: "0.75rem" }}>
                                            Stops: <span style={{ color: "#0f172a" }}>{trip.stops}</span>
                                        </Typography>
                                        <Typography sx={{ fontWeight: 600, fontSize: "0.75rem" }}>
                                            Duration: <span style={{ color: "#0f172a" }}>{trip.totalFlightDuration}</span>
                                        </Typography>
                                    </Box>
                                </Box>
                            </AccordionSummary>

                            <AccordionDetails sx={{ p: 0 }}>
                                <List disablePadding>
                                    {trip.legs.map((leg: any, index: number) => (
                                        <Box key={leg.legNo}>
                                            <ListItem alignItems="flex-start" sx={{ p: 1.75, px: 2.25 }}>
                                                <ListItemIcon sx={{ minWidth: 32, mt: 0.5 }}>
                                                    <FlightTakeoffIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={
                                                        <Typography sx={{ fontWeight: 800, color: "#1e293b", mb: 0.25, fontSize: "0.85rem" }}>
                                                            {leg.departureAirport} → {leg.arrivalAirport}
                                                        </Typography>
                                                    }
                                                    secondary={
                                                        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                                                            <Typography component="div" sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem" }}>
                                                                {formatDateTime(leg.departureDateTime)} — {formatDateTime(leg.arrivalDateTime)}
                                                            </Typography>
                                                            <Typography component="div" sx={{ color: "#64748b", fontSize: "0.7rem", fontWeight: 500 }}>
                                                                Duration: {leg.duration}
                                                            </Typography>
                                                            <Stack direction="row" spacing={0.75} mt={0.25}>
                                                                <Chip
                                                                    label={`${leg.carrierCode} ${leg.flightNumber}`}
                                                                    size="small"
                                                                    sx={{ bgcolor: "#f1f5f9", color: "#475569", fontWeight: 700, borderRadius: "4px", fontSize: "0.65rem", height: 18 }}
                                                                />
                                                                {leg.layoverAfter && (
                                                                    <Chip
                                                                        label={`Layover: ${leg.layoverAfter}`}
                                                                        size="small"
                                                                        sx={{ bgcolor: "#fff3ec", color: "#EF7722", fontWeight: 700, borderRadius: "4px", border: "1px dashed rgba(239, 119, 34, 0.3)", fontSize: "0.65rem", height: 18 }}
                                                                    />
                                                                )}
                                                            </Stack>
                                                        </Box>
                                                    }
                                                />
                                            </ListItem>
                                            {index < trip.legs.length - 1 && <Divider sx={{ mx: 2.25, borderStyle: "dashed", borderColor: "#f1f5f9" }} />}
                                        </Box>
                                    ))}
                                </List>
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </Stack>
            </CardContent>

            <Box sx={{ bgcolor: "#f8fafc", px: 2.5, py: 2, borderTop: "1px solid #f1f5f9" }}>
                <CardActions sx={{ justifyContent: "flex-end", p: 0, gap: 1.5 }}>
                    <Button
                        variant="outlined"
                        sx={{
                            borderRadius: "8px",
                            px: 2.5,
                            py: 0.75,
                            fontWeight: 700,
                            fontSize: "0.8rem",
                            borderColor: "#e2e8f0",
                            color: "#475569",
                            textTransform: "none",
                            transition: "all 0.2s ease",
                            "&:hover": {
                                bgcolor: "#f8fafc",
                                borderColor: "#cbd5e1",
                                transform: "translateY(-1px)"
                            }
                        }}
                    >
                        Email Itinerary
                    </Button>
                    <Button
                        variant="contained"
                        sx={{
                            borderRadius: "8px",
                            px: 3.5,
                            py: 0.75,
                            fontWeight: 800,
                            fontSize: "0.8rem",
                            bgcolor: "#EF7722",
                            textTransform: "none",
                            boxShadow: "0 4px 12px rgba(239, 119, 34, 0.2)",
                            transition: "all 0.2s ease",
                            "&:hover": {
                                bgcolor: "#D65A0A",
                                boxShadow: "0 6px 16px rgba(239, 119, 34, 0.3)",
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